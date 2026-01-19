// Database utility functions for CloudBase

const db = wx.cloud.database()

/**
 * Get user document by openid
 */
export const getUser = async (openid: string) => {
  try {
    const result = await db.collection('users').where({
      _openid: openid
    }).get()
    
    if (result.data.length > 0) {
      return result.data[0]
    }
    return null
  } catch (error) {
    console.error('获取用户信息失败:', error)
    throw error
  }
}

/**
 * Create or update user
 */
export const createOrUpdateUser = async (openid: string, userData: Partial<any>) => {
  try {
    const existingUser = await getUser(openid)
    
    if (existingUser) {
      // Update existing user
      await db.collection('users').doc(existingUser._id).update({
        data: {
          ...userData,
          updated_at: new Date()
        }
      })
      return existingUser._id
    } else {
      // Create new user
      const result = await db.collection('users').add({
        data: {
          _openid: openid,
          energy: 100,
          energy_point: 100,
          resonance: 0,
          resonance_score: 0,
          state: 'foggy',
          avatar_type: null,
          assigned_avatar_id: null,
          is_vip: false,
          memory_tags: [],
          tags: [],
          created_at: new Date(),
          updated_at: new Date(),
          ...userData
        }
      })
      return result._id
    }
  } catch (error) {
    console.error('创建/更新用户失败:', error)
    throw error
  }
}

/**
 * Add chat message to history
 */
export const addChatMessage = async (
  userOpenid: string,
  messageType: 'text' | 'voice',
  role: 'user' | 'assistant',
  content: string,
  audioUrl?: string,
  sentiment?: string
) => {
  try {
    const result = await db.collection('chat_history').add({
      data: {
        user_openid: userOpenid,
        message_type: messageType,
        role,
        content,
        audio_url: audioUrl || null,
        sentiment: sentiment || null,
        created_at: new Date()
      }
    })
    return result._id
  } catch (error) {
    console.error('添加聊天记录失败:', error)
    throw error
  }
}

/**
 * Get chat history for user
 */
export const getChatHistory = async (
  userOpenid: string,
  limit: number = 50
) => {
  try {
    const result = await db.collection('chat_history')
      .where({
        user_openid: userOpenid
      })
      .orderBy('created_at', 'desc')
      .limit(limit)
      .get()
    
    return result.data.reverse() // Reverse to get chronological order
  } catch (error) {
    console.error('获取聊天记录失败:', error)
    throw error
  }
}

/**
 * Update user resonance score
 */
export const updateResonance = async (
  userOpenid: string,
  increment: number
) => {
  try {
    const user = await getUser(userOpenid)
    if (!user) {
      throw new Error('User not found')
    }

    const newScore = Math.min(100, (user.resonance_score || 0) + increment)
    
    await db.collection('users').doc(user._id).update({
      data: {
        resonance_score: newScore,
        resonance: newScore,
        updated_at: new Date()
      }
    })

    return newScore
  } catch (error) {
    console.error('更新共鸣值失败:', error)
    throw error
  }
}

/**
 * Update user tags
 */
export const updateUserTags = async (
  userOpenid: string,
  tags: string[]
) => {
  try {
    const user = await getUser(userOpenid)
    if (!user) {
      throw new Error('User not found')
    }

    await db.collection('users').doc(user._id).update({
      data: {
        tags,
        updated_at: new Date()
      }
    })
  } catch (error) {
    console.error('更新用户标签失败:', error)
    throw error
  }
}

/**
 * Update user state to awakened
 */
export const awakenUser = async (
  userOpenid: string,
  avatarId: string,
  avatarType: string
) => {
  try {
    const user = await getUser(userOpenid)
    if (!user) {
      throw new Error('User not found')
    }

    await db.collection('users').doc(user._id).update({
      data: {
        state: 'awakened',
        assigned_avatar_id: avatarId,
        avatar_type: avatarType,
        updated_at: new Date()
      }
    })
  } catch (error) {
    console.error('觉醒用户失败:', error)
    throw error
  }
}
