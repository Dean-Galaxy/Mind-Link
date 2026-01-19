// 云函数：分析师代理
// 异步分析用户消息，更新标签和共鸣值

const cloud = require('wx-server-sdk')
const axios = require('axios')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

// Moonshot AI API 配置
const MOONSHOT_API_KEY = 'your-moonshot-api-key' // 需要在云函数配置中设置
const MOONSHOT_API_URL = 'https://api.moonshot.cn/v1/chat/completions'

/**
 * 分析用户特征和标签
 */
async function analyzeUserTraits(userOpenid) {
  try {
    // 获取最近的聊天记录
    const historyResult = await db.collection('chat_history')
      .where({
        user_openid: userOpenid,
        role: 'user'
      })
      .orderBy('created_at', 'desc')
      .limit(20)
      .get()

    if (historyResult.data.length === 0) {
      return {
        tags: [],
        traits: {}
      }
    }

    // 构建分析提示
    const messages = historyResult.data.reverse()
    const conversationText = messages.map(msg => msg.content).join('\n')

    const analysisPrompt = `请分析以下对话，识别用户的性格特征和需求类型。请用简洁的标签描述，例如：
- 情感需求：needs_warmth, needs_comfort, needs_understanding
- 性格特征：rational, emotional, independent, dependent
- 兴趣偏好：likes_animals, likes_music, likes_reading

对话内容：
${conversationText}

请返回JSON格式：
{
  "tags": ["标签1", "标签2"],
  "traits": {
    "rationality": 0.7,
    "emotionality": 0.8,
    "independence": 0.6
  }
}`

    // 调用 Moonshot AI 进行分析
    const response = await axios.post(
      MOONSHOT_API_URL,
      {
        model: 'moonshot-v1-8k',
        messages: [
          {
            role: 'system',
            content: '你是一个专业的心理分析师，擅长从对话中识别用户的性格特征和需求。'
          },
          {
            role: 'user',
            content: analysisPrompt
          }
        ],
        temperature: 0.3,
        max_tokens: 500
      },
      {
        headers: {
          'Authorization': `Bearer ${MOONSHOT_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    )

    const analysisText = response.data.choices[0].message.content
    
    // 尝试解析 JSON
    try {
      const jsonMatch = analysisText.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
    } catch (e) {
      console.error('解析分析结果失败:', e)
    }

    // 如果解析失败，使用简单的关键词匹配
    return extractTagsSimple(conversationText)
  } catch (error) {
    console.error('分析用户特征失败:', error)
    return {
      tags: [],
      traits: {}
    }
  }
}

/**
 * 简单的标签提取（备用方案）
 */
function extractTagsSimple(text) {
  const tags = []
  const lowerText = text.toLowerCase()

  // 情感需求
  if (lowerText.includes('孤独') || lowerText.includes('寂寞') || lowerText.includes('陪伴')) {
    tags.push('needs_warmth')
  }
  if (lowerText.includes('理解') || lowerText.includes('懂我')) {
    tags.push('needs_understanding')
  }

  // 性格特征
  if (lowerText.includes('理性') || lowerText.includes('逻辑') || lowerText.includes('分析')) {
    tags.push('rational')
  }
  if (lowerText.includes('感性') || lowerText.includes('情感') || lowerText.includes('感觉')) {
    tags.push('emotional')
  }
  if (lowerText.includes('独立') || lowerText.includes('自己')) {
    tags.push('independent')
  }

  // 兴趣偏好
  if (lowerText.includes('猫') || lowerText.includes('狗') || lowerText.includes('宠物')) {
    tags.push('likes_animals')
  }
  if (lowerText.includes('音乐') || lowerText.includes('歌')) {
    tags.push('likes_music')
  }
  if (lowerText.includes('书') || lowerText.includes('阅读')) {
    tags.push('likes_reading')
  }

  return {
    tags: tags.length > 0 ? tags : ['needs_warmth'],
    traits: {}
  }
}

/**
 * 计算最佳匹配的 Avatar
 */
function calculateBestAvatar(tags, traits) {
  // 计算各类型得分
  let healerScore = 0
  let logicScore = 0
  let companionScore = 0

  // 基于标签计算
  tags.forEach(tag => {
    if (tag.includes('warmth') || tag.includes('comfort') || tag.includes('understanding')) {
      healerScore += 2
    }
    if (tag.includes('rational') || tag.includes('logic') || tag.includes('analysis')) {
      logicScore += 2
    }
    if (tag.includes('animals') || tag.includes('music') || tag.includes('cute')) {
      companionScore += 2
    }
    if (tag.includes('emotional')) {
      healerScore += 1
      companionScore += 1
    }
    if (tag.includes('independent')) {
      logicScore += 1
    }
  })

  // 基于特征计算
  if (traits.emotionality > 0.6) {
    healerScore += 1
  }
  if (traits.rationality > 0.6) {
    logicScore += 1
  }

  // 返回得分最高的类型
  if (healerScore >= logicScore && healerScore >= companionScore) {
    return {
      avatar_id: 'healer_001',
      avatar_type: 'healer',
      name: '治愈者'
    }
  } else if (logicScore >= companionScore) {
    return {
      avatar_id: 'logic_001',
      avatar_type: 'logic',
      name: '逻辑者'
    }
  } else {
    return {
      avatar_id: 'companion_001',
      avatar_type: 'companion',
      name: '陪伴者'
    }
  }
}

exports.main = async (event, context) => {
  const { user_openid } = event

  if (!user_openid) {
    return {
      success: false,
      error: 'Missing user_openid'
    }
  }

  try {
    // 获取用户信息
    const userResult = await db.collection('users')
      .where({
        _openid: user_openid
      })
      .get()

    if (userResult.data.length === 0) {
      return {
        success: false,
        error: 'User not found'
      }
    }

    const user = userResult.data[0]
    const currentScore = user.resonance_score || 0

    // 如果已经觉醒，跳过
    if (user.state === 'awakened') {
      return {
        success: true,
        message: 'User already awakened',
        resonance_score: currentScore
      }
    }

    // 分析用户特征
    const analysis = await analyzeUserTraits(user_openid)
    const newTags = [...new Set([...(user.tags || []), ...analysis.tags])]

    // 增加共鸣值（每次分析增加 1-3 点）
    const increment = Math.floor(Math.random() * 3) + 1
    const newScore = Math.min(100, currentScore + increment)

    // 更新用户信息
    const updateData = {
      resonance_score: newScore,
      resonance: newScore,
      tags: newTags,
      updated_at: new Date()
    }

    // 如果达到 100%，触发觉醒
    if (newScore >= 100 && user.state !== 'awakened') {
      const avatarMatch = calculateBestAvatar(newTags, analysis.traits)
      
      updateData.state = 'awakened'
      updateData.assigned_avatar_id = avatarMatch.avatar_id
      updateData.avatar_type = avatarMatch.avatar_type

      // 发送觉醒通知（可以通过云函数触发器实现）
      console.log(`User ${user_openid} awakened with avatar: ${avatarMatch.avatar_type}`)
    }

    await db.collection('users')
      .doc(user._id)
      .update({
        data: updateData
      }
      )

    return {
      success: true,
      resonance_score: newScore,
      tags: newTags,
      awakened: newScore >= 100 && user.state !== 'awakened'
    }
  } catch (error) {
    console.error('分析师代理执行失败:', error)
    return {
      success: false,
      error: error.message
    }
  }
}
