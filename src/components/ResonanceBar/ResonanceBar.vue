<template>
  <view class="resonance-bar-container">
    <view class="resonance-label">共鸣值</view>
    <view class="resonance-bar">
      <view class="resonance-fill" :style="{ width: `${score}%` }"></view>
      <text class="resonance-text">{{ score }}%</text>
    </view>
  </view>
</template>

<script setup lang="ts">
interface Props {
  score: number
}

withDefaults(defineProps<Props>(), {
  score: 0
})
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.resonance-bar-container {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  padding: $spacing-md;
  padding-top: calc($spacing-md + env(safe-area-inset-top));
  background-color: rgba($warm-beige, 0.95);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  z-index: 10;
  border-bottom: 1px solid rgba($dark-taupe, 0.1);
}

.resonance-label {
  font-size: $font-size-sm;
  color: $dark-taupe;
  margin-bottom: $spacing-xs;
  opacity: 0.7;
}

.resonance-bar {
  position: relative;
  width: 100%;
  height: 8px;
  background-color: rgba($dark-taupe, 0.1);
  border-radius: $border-radius-round;
  overflow: hidden;
}

.resonance-fill {
  height: 100%;
  background: linear-gradient(90deg, $sage-green 0%, lighten($sage-green, 10%) 100%);
  border-radius: $border-radius-round;
  transition: width 0.5s ease;
  box-shadow: 0 0 10px rgba($sage-green, 0.3);
}

.resonance-text {
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  font-size: $font-size-xs;
  color: $dark-taupe;
  font-weight: 500;
  margin-right: $spacing-xs;
}
</style>
