<template>
  <view class="sos-card-overlay" @tap="handleClose">
    <view class="sos-card" @tap.stop>
      <view class="sos-header">
        <text class="sos-icon">⚠️</text>
        <text class="sos-title">需要帮助吗？</text>
      </view>
      <view class="sos-content">
        <text class="sos-message">
          我们注意到你可能正在经历困难时刻。请记住，你并不孤单，有人愿意帮助你。
        </text>
      </view>
      <view class="sos-actions">
        <button class="sos-button primary" @tap="handleCall">
          <text class="button-text">拨打求助热线</text>
        </button>
        <button class="sos-button secondary" @tap="handleClose">
          <text class="button-text">我没事</text>
        </button>
      </view>
      <view class="sos-resources">
        <text class="resource-title">其他资源：</text>
        <text class="resource-item">• 全国24小时心理危机干预热线：400-161-9995</text>
        <text class="resource-item">• 北京危机干预热线：010-82951332</text>
        <text class="resource-item">• 上海危机干预热线：021-64383562</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  close: []
}>()

const handleClose = () => {
  emit('close')
}

const handleCall = () => {
  // 拨打全国24小时心理危机干预热线
  uni.makePhoneCall({
    phoneNumber: '400-161-9995',
    success: () => {
      console.log('拨打电话成功')
    },
    fail: (err) => {
      console.error('拨打电话失败:', err)
      uni.showToast({
        title: '请手动拨打 400-161-9995',
        icon: 'none',
        duration: 3000
      })
    }
  })
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.sos-card-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.sos-card {
  width: 85%;
  max-width: 400px;
  background-color: #fff;
  border-radius: $border-radius-xl;
  padding: $spacing-xl;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.sos-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: $spacing-lg;
}

.sos-icon {
  font-size: 48px;
  margin-bottom: $spacing-sm;
}

.sos-title {
  font-size: $font-size-xl;
  font-weight: 600;
  color: #CD5C5C;
}

.sos-content {
  margin-bottom: $spacing-lg;
}

.sos-message {
  font-size: $font-size-base;
  line-height: 1.6;
  color: $dark-taupe;
  text-align: center;
}

.sos-actions {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
  margin-bottom: $spacing-lg;
}

.sos-button {
  padding: $spacing-md;
  border-radius: $border-radius-md;
  border: none;
  font-size: $font-size-base;
  transition: all 0.3s ease;

  &.primary {
    background-color: #CD5C5C;
    color: #fff;

    &:active {
      background-color: darken(#CD5C5C, 10%);
      transform: scale(0.98);
    }
  }

  &.secondary {
    background-color: rgba($dark-taupe, 0.1);
    color: $dark-taupe;

    &:active {
      background-color: rgba($dark-taupe, 0.2);
      transform: scale(0.98);
    }
  }

  .button-text {
    font-weight: 500;
  }
}

.sos-resources {
  padding-top: $spacing-lg;
  border-top: 1px solid rgba($dark-taupe, 0.1);
}

.resource-title {
  font-size: $font-size-sm;
  font-weight: 600;
  color: $dark-taupe;
  margin-bottom: $spacing-sm;
  display: block;
}

.resource-item {
  font-size: $font-size-xs;
  color: rgba($dark-taupe, 0.7);
  line-height: 1.8;
  display: block;
  margin-bottom: $spacing-xs;
}
</style>
