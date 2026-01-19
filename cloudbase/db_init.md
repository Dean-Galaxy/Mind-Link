# Database Schema Initialization Guide

本文档描述了 Mind Link 项目的数据库集合结构和索引配置。

## Collections

### 1. users Collection

存储用户基本信息和状态。

**Schema:**
```json
{
  "_id": "string (auto-generated)",
  "_openid": "string (unique, indexed)",
  "energy": 100,
  "energy_point": 100,
  "resonance": 0,
  "resonance_score": 0,
  "state": "foggy",
  "avatar_type": null,
  "assigned_avatar_id": null,
  "is_vip": false,
  "memory_tags": [],
  "tags": [],
  "created_at": "timestamp",
  "updated_at": "timestamp"
}
```

**Indexes:**
- `_openid`: Unique index

**State Values:**
- `"foggy"`: 初始状态，AI 还未觉醒
- `"awakened"`: AI 已觉醒，显示 Avatar

**Avatar Types:**
- `"healer"`: 治愈型（温暖）
- `"logic"`: 逻辑型（冷静）
- `"companion"`: 陪伴型（可爱）

### 2. chat_history Collection

存储聊天记录。

**Schema:**
```json
{
  "_id": "string (auto-generated)",
  "user_openid": "string (indexed)",
  "message_type": "text" | "voice",
  "role": "user" | "assistant",
  "content": "string",
  "audio_url": "string (optional, for voice messages)",
  "sentiment": "calm" | "sad" | "happy" | "angry" | null,
  "created_at": "timestamp (indexed)"
}
```

**Indexes:**
- `user_openid`: Index
- `created_at`: Index
- Compound index: `(user_openid, created_at)`

### 3. avatar_presets Collection (Optional)

存储 Avatar 预设配置。

**Schema:**
```json
{
  "_id": "string (auto-generated)",
  "avatar_id": "string",
  "name": "string",
  "type": "healer" | "logic" | "companion",
  "image_url": "string",
  "personality_prompt": "string",
  "description": "string"
}
```

## Setup Instructions

1. 在微信开发者工具中打开云开发控制台
2. 进入"数据库"页面
3. 创建上述集合
4. 为每个集合创建相应的索引
5. 可选：导入 `avatar_presets` 的初始数据

## Initial Data

### Avatar Presets

```json
[
  {
    "avatar_id": "healer_001",
    "name": "治愈者",
    "type": "healer",
    "image_url": "/static/avatars/healer.png",
    "personality_prompt": "你是一个温暖、共情、充满治愈力量的AI伙伴。你擅长倾听，给予情感支持，用温柔的话语抚慰用户的心灵。",
    "description": "温暖治愈，擅长情感支持"
  },
  {
    "avatar_id": "logic_001",
    "name": "逻辑者",
    "type": "logic",
    "image_url": "/static/avatars/logic.png",
    "personality_prompt": "你是一个理性、冷静、善于分析的AI伙伴。你擅长帮助用户理清思路，提供逻辑清晰的分析和建议。",
    "description": "理性冷静，擅长逻辑分析"
  },
  {
    "avatar_id": "companion_001",
    "name": "陪伴者",
    "type": "companion",
    "image_url": "/static/avatars/companion.png",
    "personality_prompt": "你是一个活泼、可爱、充满活力的AI伙伴。你擅长陪伴，用轻松愉快的方式与用户互动，带来快乐和正能量。",
    "description": "活泼可爱，擅长陪伴互动"
  }
]
```
