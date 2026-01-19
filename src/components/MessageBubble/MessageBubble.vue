<template>
  <view class="message-bubble" :class="bubbleClass">
    <view v-if="role === 'assistant'" class="message-avatar">
      <text class="avatar-icon">💭</text>
    </view>
    <view class="message-content">
      <view v-if="type === 'text'" class="message-text">{{ content }}</view>
      <view v-else-if="type === 'audio'" class="message-audio" @tap="handlePlayAudio">
        <text class="audio-icon">🔊</text>
        <text class="audio-text">点击播放</text>
      </view>
      <view v-if="isThinking" class="thinking-indicator">
        <text class="thinking-dot">.</text>
        <text class="thinking-dot">.</text>
        <text class="thinking-dot">.</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  role: 'user' | 'assistant'
  content: string
  type?: 'text' | 'audio'
  audioUrl?: string
  isThinking?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  isThinking: false
})

const bubbleClass = computed(() => {
  return `role-${props.role}`
})

let audioContext: any = null

const handlePlayAudio = () => {
  if (props.audioUrl) {
    if (!audioContext) {
      audioContext = uni.createInnerAudioContext()
      audioContext.src = props.audioUrl
      audioContext.onPlay(() => {
        console.log('开始播放')
      })
      audioContext.onEnded(() => {
        console.log('播放结束')
      })
      audioContext.onError((err: any) => {
        console.error('播放错误:', err)
      })
    }
    audioContext.play()
  }
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.message-bubble {
  display: flex;
  gap: $spacing-sm;
  margin-bottom: $spacing-md;
  padding: 0 $spacing-md;
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.message-avatar {
  width: 32px;
  height: 32px;
  border-radius: $border-radius-round;
  background-color: rgba($sage-green, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  .avatar-icon {
    font-size: 18px;
  }
}

.message-content {
  flex: 1;
  max-width: 70%;
}

.role-user {
  flex-direction: row-reverse;

  .message-content {
    display: flex;
    justify-content: flex-end;
  }

  .message-text {
    background-color: $sage-green;
    color: #fff;
    border-radius: $border-radius-lg $border-radius-lg $border-radius-sm $border-radius-lg;
  }
}

.role-assistant {
  .message-text {
    background-color: #fff;
    color: $dark-taupe;
    border-radius: $border-radius-lg $border-radius-lg $border-radius-lg $border-radius-sm;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }
}

.message-text {
  padding: $spacing-md;
  font-size: $font-size-base;
  line-height: 1.6;
  word-wrap: break-word;
}

.message-audio {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  padding: $spacing-md;
  background-color: #fff;
  border-radius: $border-radius-lg;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

  .audio-icon {
    font-size: 20px;
  }

  .audio-text {
    font-size: $font-size-sm;
    color: $dark-taupe;
  }
}

.thinking-indicator {
  display: flex;
  gap: 4px;
  padding: $spacing-md;
  background-color: #fff;
  border-radius: $border-radius-lg;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

  .thinking-dot {
    font-size: 24px;
    color: $dark-taupe;
    animation: thinking 1.4s infinite;

    &:nth-child(2) {
      animation-delay: 0.2s;
    }

    &:nth-child(3) {
      animation-delay: 0.4s;
    }
  }
}

@keyframes thinking {
  0%, 60%, 100% {
    opacity: 0.3;
  }
  30% {
    opacity: 1;
  }
}
</style>
