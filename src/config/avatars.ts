// Avatar Presets Configuration

export interface AvatarPreset {
  avatar_id: string
  name: string
  type: 'healer' | 'logic' | 'companion'
  image_url: string
  personality_prompt: string
  description: string
}

export const AVATAR_PRESETS: AvatarPreset[] = [
  {
    avatar_id: 'healer_001',
    name: '治愈者',
    type: 'healer',
    image_url: '/static/avatars/healer.png',
    personality_prompt: '你是一个温暖、共情、充满治愈力量的AI伙伴。你擅长倾听，给予情感支持，用温柔的话语抚慰用户的心灵。',
    description: '温暖治愈，擅长情感支持'
  },
  {
    avatar_id: 'logic_001',
    name: '逻辑者',
    type: 'logic',
    image_url: '/static/avatars/logic.png',
    personality_prompt: '你是一个理性、冷静、善于分析的AI伙伴。你擅长帮助用户理清思路，提供逻辑清晰的分析和建议。',
    description: '理性冷静，擅长逻辑分析'
  },
  {
    avatar_id: 'companion_001',
    name: '陪伴者',
    type: 'companion',
    image_url: '/static/avatars/companion.png',
    personality_prompt: '你是一个活泼、可爱、充满活力的AI伙伴。你擅长陪伴，用轻松愉快的方式与用户互动，带来快乐和正能量。',
    description: '活泼可爱，擅长陪伴互动'
  }
]

/**
 * Get avatar preset by ID
 */
export function getAvatarById(avatarId: string): AvatarPreset | undefined {
  return AVATAR_PRESETS.find(avatar => avatar.avatar_id === avatarId)
}

/**
 * Get avatar preset by type
 */
export function getAvatarByType(type: string): AvatarPreset | undefined {
  return AVATAR_PRESETS.find(avatar => avatar.type === type)
}
