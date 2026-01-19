<template>
  <view class="input-bar">
    <view class="input-container">
      <textarea
        v-model="inputText"
        class="input-textarea"
        :placeholder="placeholder"
        :auto-height="true"
        :maxlength="500"
        @input="handleInput"
        @confirm="handleSend"
      />
      <view class="action-buttons">
        <view
          v-if="showVoice"
          class="voice-button"
          :class="{ disabled: !voiceEnabled }"
          @tap="handleVoiceTap"
        >
          <text class="icon">🎤</text>
        </view>
        <view class="send-button" :class="{ disabled: !canSend }" @tap="handleSend">
          <text class="send-text">发送</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  placeholder?: string
  showVoice?: boolean
  voiceEnabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '输入你的想法...',
  showVoice: false,
  voiceEnabled: false
})

const emit = defineEmits<{
  send: [text: string]
  voice: []
}>()

const inputText = ref('')

const canSend = computed(() => {
  return inputText.value.trim().length > 0
})

const handleInput = (e: any) => {
  inputText.value = e.detail.value
}

const handleSend = () => {
  if (canSend.value) {
    const text = inputText.value.trim()
    emit('send', text)
    inputText.value = ''
  }
}

const handleVoiceTap = () => {
  if (props.voiceEnabled) {
    emit('voice')
  }
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.input-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: $warm-beige;
  padding: $spacing-md;
  padding-bottom: calc($spacing-md + env(safe-area-inset-bottom));
  border-top: 1px solid rgba($dark-taupe, 0.1);
  z-index: 100;
}

.input-container {
  display: flex;
  align-items: flex-end;
  gap: $spacing-sm;
  background-color: #fff;
  border-radius: $border-radius-lg;
  padding: $spacing-sm $spacing-md;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
}

.input-textarea {
  flex: 1;
  min-height: 40px;
  max-height: 120px;
  font-size: $font-size-base;
  line-height: 1.5;
  color: $dark-taupe;
  padding: $spacing-sm 0;
}

.action-buttons {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
}

.voice-button {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: $border-radius-round;
  background-color: rgba($sage-green, 0.1);
  transition: all 0.3s ease;

  .icon {
    font-size: 20px;
  }

  &.disabled {
    opacity: 0.3;
    background-color: rgba($dark-taupe, 0.1);
  }

  &:not(.disabled):active {
    background-color: rgba($sage-green, 0.2);
    transform: scale(0.95);
  }
}

.send-button {
  padding: $spacing-sm $spacing-md;
  background-color: $sage-green;
  border-radius: $border-radius-md;
  transition: all 0.3s ease;

  .send-text {
    color: #fff;
    font-size: $font-size-base;
    font-weight: 500;
  }

  &.disabled {
    opacity: 0.5;
    background-color: rgba($dark-taupe, 0.2);

    .send-text {
      color: rgba($dark-taupe, 0.5);
    }
  }

  &:not(.disabled):active {
    background-color: darken($sage-green, 10%);
    transform: scale(0.98);
  }
}
</style>
