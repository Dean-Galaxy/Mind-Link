<template>
  <view class="fog-container" :class="moodClass">
    <view class="fog-orb" :class="moodClass"></view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  mood?: 'calm' | 'sad' | 'happy' | 'angry' | 'neutral'
}

const props = withDefaults(defineProps<Props>(), {
  mood: 'neutral'
})

const moodClass = computed(() => `mood-${props.mood}`)
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.fog-container {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 300px;
  height: 300px;
  z-index: 1;
  pointer-events: none;
}

.fog-orb {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  position: relative;
  animation: breathe 4s ease-in-out infinite;
  filter: blur(40px);
  opacity: 0.8;
}

// Breathing animation
@keyframes breathe {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2);
  }
}

// Mood-based color variations
.mood-neutral .fog-orb {
  background: radial-gradient(circle at 30% 30%, rgba(176, 196, 222, 0.6), rgba(176, 196, 222, 0.3));
}

.mood-calm .fog-orb {
  background: radial-gradient(circle at 30% 30%, rgba(176, 196, 222, 0.7), rgba(176, 196, 222, 0.4));
  animation-duration: 5s;
}

.mood-sad .fog-orb {
  background: radial-gradient(circle at 30% 30%, rgba(135, 206, 235, 0.7), rgba(135, 206, 235, 0.4));
  animation-duration: 6s;
}

.mood-happy .fog-orb {
  background: radial-gradient(circle at 30% 30%, rgba(245, 222, 179, 0.7), rgba(245, 222, 179, 0.4));
  animation-duration: 3s;
}

.mood-angry .fog-orb {
  background: radial-gradient(circle at 30% 30%, rgba(205, 92, 92, 0.7), rgba(205, 92, 92, 0.4));
  animation-duration: 2s;
  animation-timing-function: ease-in-out;
}

// Enhanced blur effect with backdrop filter (if supported)
.fog-container::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at center, transparent 0%, rgba(253, 251, 247, 0.3) 100%);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  pointer-events: none;
}
</style>
