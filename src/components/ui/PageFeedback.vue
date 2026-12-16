<template>
  <view class="page-feedback">
    <text role="status">{{ message }}</text>
    <!-- #ifdef H5 -->
    <AppButton
      v-if="retryable"
      class="page-feedback__retry"
      role="button"
      tabindex="0"
      variant="secondary"
      :block="false"
      @tap="emit('retry')"
      @keydown.enter.prevent="emit('retry')"
      @keydown.space.prevent="emit('retry')"
    >
      重试
    </AppButton>
    <!-- #endif -->
    <!-- #ifdef MP-WEIXIN -->
    <AppButton v-if="retryable" variant="secondary" :block="false" @tap="emit('retry')">
      重试
    </AppButton>
    <!-- #endif -->
  </view>
</template>

<script setup lang="ts">
import AppButton from './AppButton.vue'

defineProps<{ message: string; retryable?: boolean }>()
const emit = defineEmits<{ retry: [] }>()
</script>

<style lang="scss" scoped>
.page-feedback {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 20px 12px;
  color: #515d73;
  font-size: 14px;
  line-height: 1.5;
  text-align: center;
}

.page-feedback__retry:focus-visible {
  outline: 2px solid var(--app-primary-color);
  outline-offset: 2px;
}
</style>
