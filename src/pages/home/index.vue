<template>
  <AppPage>
    <view class="article-feed">
      <PageFeedback v-if="status === 'loading'" message="正在加载文章…" />
      <PageFeedback
        v-else-if="status === 'error'"
        message="文章加载失败，请稍后重试"
        retryable
        @retry="refresh"
      />
      <template v-else>
        <PageFeedback v-if="refreshFailed" message="刷新失败，请重试" retryable @retry="refresh" />
        <PageFeedback v-if="status === 'empty'" message="暂无文章" />
        <template v-else>
          <ArticleCard v-for="article in items" :key="article.id" :article="article" />
          <PageFeedback v-if="loadingMore" message="正在加载更多…" />
          <PageFeedback
            v-else-if="loadMoreFailed"
            message="加载更多失败"
            retryable
            @retry="retryLoadMore"
          />
          <PageFeedback v-else-if="!hasNextPage" message="没有更多文章了" />
        </template>
      </template>
    </view>
  </AppPage>
</template>

<script setup lang="ts">
import { onLoad, onPullDownRefresh, onReachBottom } from '@dcloudio/uni-app'
import AppPage from '@/components/layout/AppPage.vue'
import PageFeedback from '@/components/ui/PageFeedback.vue'
import ArticleCard from './components/article-card.vue'
import { useArticleFeed } from './hooks/use-article-feed'

const {
  status,
  items,
  hasNextPage,
  loadingMore,
  loadMoreFailed,
  refreshFailed,
  refresh,
  loadMore,
  retryLoadMore,
} = useArticleFeed()

onLoad(() => void refresh())
onReachBottom(() => void loadMore())
onPullDownRefresh(async () => {
  try {
    await refresh()
  } finally {
    uni.stopPullDownRefresh()
  }
})
</script>

<style lang="scss" scoped>
.article-feed {
  display: grid;
  gap: 14px;
  box-sizing: border-box;
  max-width: 560px;
  margin: 0 auto;
  padding: 16px 16px calc(24px + env(safe-area-inset-bottom));
}
</style>
