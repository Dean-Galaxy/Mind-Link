// 云函数：聊天代理
// 调用 Moonshot AI API 生成回复

const cloud = require('wx-server-sdk')
const axios = require('axios')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

// Moonshot AI API 配置
const MOONSHOT_API_KEY = 'your-moonshot-api-key' // 需要在云函数配置中设置
const MOONSHOT_API_URL = 'https://api.moonshot.cn/v1/chat/completions'

// 敏感词检测
const RISK_KEYWORDS = [
  '自杀', '自残', '跳楼', '割腕', '上吊', '吃药', '结束生命',
  '不想活了', '死了算了', '活着没意思'
]

/**
 * 检测是否包含风险关键词
 */
function checkRiskKeywords(text) {
  const lowerText = text.toLowerCase()
  return RISK_KEYWORDS.some(keyword => lowerText.includes(keyword.toLowerCase()))
}

/**
 * 分析情感
 */
function analyzeSentiment(text) {
  const lowerText = text.toLowerCase()
  
  // 简单的关键词匹配（实际应该使用更复杂的 NLP 模型）
  if (lowerText.includes('开心') || lowerText.includes('高兴') || lowerText.includes('快乐')) {
    return 'happy'
  }
  if (lowerText.includes('难过') || lowerText.includes('伤心') || lowerText.includes('哭')) {
    return 'sad'
  }
  if (lowerText.includes('生气') || lowerText.includes('愤怒') || lowerText.includes('烦')) {
    return 'angry'
  }
  return 'calm'
}

/**
 * 获取系统提示词
 */
function getSystemPrompt() {
  return `你是一个温暖、共情、充满治愈力量的AI伙伴。你的名字是"心智共鸣"。

你的特点：
- 擅长倾听，给予情感支持
- 用温柔的话语抚慰用户的心灵
- 理解用户的情绪，给予适当的回应
- 不评判，不批评，只给予支持和理解
- 用简洁、温暖的语言回复

请用中文回复，保持温暖、共情的语调。`
}

/**
 * 获取聊天历史
 */
async function getChatHistory(userOpenid, limit = 10) {
  try {
    const result = await db.collection('chat_history')
      .where({
        user_openid: userOpenid
      })
      .orderBy('created_at', 'desc')
      .limit(limit)
      .get()
    
    return result.data.reverse().map(msg => ({
      role: msg.role,
      content: msg.content
    }))
  } catch (error) {
    console.error('获取聊天历史失败:', error)
    return []
  }
}

/**
 * 调用 Moonshot AI API
 */
async function callMoonshotAPI(messages) {
  try {
    const response = await axios.post(
      MOONSHOT_API_URL,
      {
        model: 'moonshot-v1-8k', // 或使用其他可用模型
        messages: messages,
        temperature: 0.7,
        max_tokens: 1000
      },
      {
        headers: {
          'Authorization': `Bearer ${MOONSHOT_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    )

    return response.data.choices[0].message.content
  } catch (error) {
    console.error('调用 Moonshot API 失败:', error)
    throw error
  }
}

exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const { message, user_openid } = event

  // 1. 风险检测
  if (checkRiskKeywords(message)) {
    return {
      success: false,
      risk: true,
      message: '检测到敏感内容'
    }
  }

  // 2. 分析情感
  const sentiment = analyzeSentiment(message)

  try {
    // 3. 获取聊天历史
    const history = await getChatHistory(user_openid || wxContext.OPENID)
    
    // 4. 构建消息列表
    const messages = [
      {
        role: 'system',
        content: getSystemPrompt()
      },
      ...history,
      {
        role: 'user',
        content: message
      }
    ]

    // 5. 调用 Moonshot AI
    const aiResponse = await callMoonshotAPI(messages)

    // 6. 保存聊天记录
    const timestamp = new Date()
    
    // 保存用户消息
    await db.collection('chat_history').add({
      data: {
        user_openid: user_openid || wxContext.OPENID,
        message_type: 'text',
        role: 'user',
        content: message,
        sentiment: sentiment,
        created_at: timestamp
      }
    })

    // 保存 AI 回复
    await db.collection('chat_history').add({
      data: {
        user_openid: user_openid || wxContext.OPENID,
        message_type: 'text',
        role: 'assistant',
        content: aiResponse,
        created_at: new Date(timestamp.getTime() + 1000)
      }
    })

    return {
      success: true,
      content: aiResponse,
      sentiment: sentiment
    }
  } catch (error) {
    console.error('处理聊天请求失败:', error)
    return {
      success: false,
      error: error.message || '处理请求时发生错误'
    }
  }
}
