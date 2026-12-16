<template>
  <navigator
    class="article-card"
    :url="url"
    open-type="navigate"
    hover-class="article-card--pressed"
  >
    <view class="article-card__media" aria-hidden="true">
      <image class="article-card__cover" :src="article.coverUrl" mode="aspectFill" lazy-load />
    </view>
    <text class="article-card__title">{{ article.title }}</text>
  </navigator>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ArticlePublicCard } from '@/services/api/article'
import { getPageUrl } from '@/router'
import { PAGE_PATHS } from '@/router/routes'

const props = defineProps<{ article: ArticlePublicCard }>()
const url = computed(() => getPageUrl(PAGE_PATHS.articleDetail, { id: props.article.id }))
</script>

<style lang="scss" scoped>
.article-card {
  display: block;
  overflow: hidden;
  border: 1px solid var(--app-border-color);
  border-radius: 16px;
  background: var(--app-surface-color);
  color: var(--app-text-color);
  text-decoration: none;
  box-shadow: 0 2px 8px rgb(23 32 51 / 5%);

  &:focus-visible {
    outline: 2px solid var(--app-primary-color);
    outline-offset: 2px;
  }

  &--pressed {
    opacity: 0.8;
  }

  &__media {
    position: relative;
    padding-top: 56.25%;
    background: #e7ebf3;
  }

  &__cover {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
  }

  &__title {
    display: block;
    padding: 13px 16px 16px;
    font-size: 17px;
    font-weight: 650;
    line-height: 1.45;
    overflow-wrap: anywhere;
  }
}
</style>
