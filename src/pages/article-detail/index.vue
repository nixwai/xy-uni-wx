<template>
  <AppPage>
    <view class="article-detail">
      <PageFeedback v-if="status === 'loading'" message="正在加载文章…" />
      <PageFeedback v-else-if="status === 'unavailable'" message="文章已不可用" />
      <PageFeedback
        v-else-if="status === 'error'"
        message="文章加载失败，请稍后重试"
        retryable
        @retry="retry"
      />
      <template v-else-if="article">
        <view class="article-detail__title" role="heading" aria-level="1">{{ article.title }}</view>
        <view v-if="article.summary?.trim()" class="article-detail__summary">{{
          article.summary
        }}</view>
        <ArticleBody :body-html="article.bodyHtml" />
      </template>
    </view>
  </AppPage>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app'
import AppPage from '@/components/layout/AppPage.vue'
import PageFeedback from '@/components/ui/PageFeedback.vue'
import ArticleBody from './components/article-body.vue'
import { useArticleDetail } from './hooks/use-article-detail'

const { status, article, load, retry } = useArticleDetail()

onLoad((query) => void load(query?.id))
</script>

<style lang="scss" scoped>
.article-detail {
  box-sizing: border-box;
  min-height: 100vh;
  max-width: 720px;
  margin: 0 auto;
  padding: 28px 20px calc(32px + env(safe-area-inset-bottom));
  background: var(--app-surface-color);
  color: var(--app-text-color);
  overflow-wrap: anywhere;

  &__title {
    margin-bottom: 16px;
    font-size: 26px;
    font-weight: 750;
    line-height: 1.35;
  }

  &__summary {
    margin-bottom: 20px;
    padding: 10px 12px;
    border-left: 3px solid var(--app-primary-color);
    background: var(--app-primary-soft-color);
    color: #3d4b65;
    font-size: 14px;
    line-height: 1.65;
    white-space: pre-wrap;
  }
}
</style>
