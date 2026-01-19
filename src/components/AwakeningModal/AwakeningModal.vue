<template>
  <view class="awakening-modal-overlay" v-if="visible">
    <view class="awakening-modal">
      <!-- Fog Swirl Animation -->
      <view class="fog-swirl" :class="{ active: showSwirl }"></view>
      
      <!-- Flash Effect -->
      <view class="flash" :class="{ active: showFlash }"></view>
      
      <!-- Avatar Reveal -->
      <view class="avatar-reveal" :class="{ visible: showAvatar }">
        <image v-if="avatarImage" :src="avatarImage" class="avatar-image" mode="aspectFit" />
        <text class="avatar-name">{{ avatarName }}</text>
        <text class="awakening-text">我因你的心而有了形态</text>
      </view>
      
      <!-- Close Button -->
      <view class="close-button" @tap="handleClose" v-if="showAvatar">
        <text class="close-text">开始对话</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { getAvatarById } from '@/config/avatars'

interface Props {
  visible: boolean
  avatarId?: string
}

const props = withDefaults(defineProps<Props>(), {
  visible: false,
  avatarId: ''
})

const emit = defineEmits<{
  close: []
}>()

const showSwirl = ref(false)
const showFlash = ref(false)
const showAvatar = ref(false)
const avatarImage = ref('')
const avatarName = ref('')

watch(() => props.visible, (newVal) => {
  if (newVal) {
    startAnimation()
  }
})

onMounted(() => {
  if (props.visible) {
    startAnimation()
  }
})

const startAnimation = () => {
  // Reset states
  showSwirl.value = false
  showFlash.value = false
  showAvatar.value = false

  // Load avatar info
  if (props.avatarId) {
    const avatar = getAvatarById(props.avatarId)
    if (avatar) {
      avatarImage.value = avatar.image_url
      avatarName.value = avatar.name
    }
  }

  // Animation sequence
  // 1. Fog swirls violently
  setTimeout(() => {
    showSwirl.value = true
  }, 100)

  // 2. Flash white
  setTimeout(() => {
    showFlash.value = true
    showSwirl.value = false
  }, 2000)

  // 3. Fade out flash, fade in avatar
  setTimeout(() => {
    showFlash.value = false
    showAvatar.value = true
  }, 2500)
}

const handleClose = () => {
  emit('close')
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.awakening-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.awakening-modal {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fog-swirl {
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: radial-gradient(circle at center, rgba(176, 196, 222, 0.8), rgba(176, 196, 222, 0.4));
  filter: blur(60px);
  opacity: 0;
  transform: scale(0.5);
  transition: all 2s ease;

  &.active {
    opacity: 1;
    transform: scale(2) rotate(360deg);
    animation: swirl 2s ease-in-out infinite;
  }
}

@keyframes swirl {
  0%, 100% {
    transform: scale(2) rotate(0deg);
  }
  50% {
    transform: scale(2.5) rotate(180deg);
  }
}

.flash {
  position: absolute;
  width: 100%;
  height: 100%;
  background-color: #fff;
  opacity: 0;
  transition: opacity 0.3s ease;

  &.active {
    opacity: 1;
    animation: flash 0.5s ease;
  }
}

@keyframes flash {
  0% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}

.avatar-reveal {
  display: flex;
  flex-direction: column;
  align-items: center;
  opacity: 0;
  transform: scale(0.8);
  transition: all 0.8s ease;

  &.visible {
    opacity: 1;
    transform: scale(1);
  }
}

.avatar-image {
  width: 200px;
  height: 200px;
  border-radius: $border-radius-xl;
  margin-bottom: $spacing-lg;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.avatar-name {
  font-size: $font-size-xxl;
  font-weight: 600;
  color: #fff;
  margin-bottom: $spacing-md;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.awakening-text {
  font-size: $font-size-lg;
  color: rgba(255, 255, 255, 0.9);
  text-align: center;
  margin-bottom: $spacing-xl;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.close-button {
  position: absolute;
  bottom: 80px;
  padding: $spacing-md $spacing-xl;
  background-color: $sage-green;
  border-radius: $border-radius-lg;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;

  &:active {
    transform: scale(0.98);
    background-color: darken($sage-green, 10%);
  }

  .close-text {
    color: #fff;
    font-size: $font-size-lg;
    font-weight: 500;
  }
}
</style>
