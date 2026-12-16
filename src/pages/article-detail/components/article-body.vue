<template>
  <!-- #ifdef H5 -->
  <div class="article-body article-body--h5" v-html="html"></div>
  <!-- #endif -->
  <!-- #ifdef MP-WEIXIN -->
  <rich-text class="article-body" :nodes="html" :user-select="true" />
  <!-- #endif -->
</template>

<script setup lang="ts">
import { computed } from 'vue'
// #ifdef H5
import { toBrowserArticleHtml } from '../utils/browser-html'
// #endif
// #ifdef MP-WEIXIN
import { toMiniProgramArticleHtml } from '../utils/mini-program-html'
// #endif

const props = defineProps<{ bodyHtml: string }>()

let renderHtml: (html: string) => string
// #ifdef H5
renderHtml = toBrowserArticleHtml
// #endif
// #ifdef MP-WEIXIN
renderHtml = toMiniProgramArticleHtml
// #endif

const html = computed(() => renderHtml(props.bodyHtml))
</script>

<style lang="scss" scoped>
.article-body {
  display: block;
  min-width: 0;
  font-size: 16px;
  line-height: 1.75;
  overflow-wrap: anywhere;
}

/* #ifdef H5 */
.article-body--h5 {
  overflow-x: auto;

  :deep(p),
  :deep(ol),
  :deep(ul),
  :deep(blockquote) {
    margin: 0.75em 0;
  }

  :deep(:is(h1, h2, h3, h4)) {
    margin: 1.1em 0 0.5em;
    font-weight: 700;
    line-height: 1.35;
  }

  :deep(h1) {
    font-size: 1.75em;
  }
  :deep(h2) {
    font-size: 1.5em;
  }
  :deep(h3) {
    font-size: 1.25em;
  }
  :deep(h4) {
    font-size: 1.125em;
  }

  :deep(ol),
  :deep(ul) {
    padding-inline-start: 1.6em;
  }
  :deep(ol:not([type])) {
    list-style-type: decimal;
  }
  :deep(ul) {
    list-style-type: disc;
  }
  :deep(.ck-list-marker-bold::marker) {
    font-weight: bold;
  }
  :deep(.ck-list-marker-italic::marker) {
    font-style: italic;
  }

  :deep(blockquote) {
    padding-inline-start: 0.8em;
    border-inline-start: 3px solid #dce2ed;
    color: #515d73;
  }

  :deep(img) {
    max-width: 100%;
    height: auto;
    vertical-align: middle;
  }

  :deep(.image) {
    margin: 0.9em 0;
    text-align: center;
  }

  :deep(.image:not([class*='image-style-']) > img) {
    width: 100%;
  }
  :deep(.image-style-align-left) {
    text-align: left;
  }
  :deep(.image-style-align-center) {
    text-align: center;
  }
  :deep(.image-style-align-right),
  :deep(.image-style-side) {
    text-align: right;
  }

  :deep(.article-image-caption) {
    margin: 0.45em 0;
    color: #515d73;
    font-size: 0.875em;
    line-height: 1.5;
  }

  :deep(.table) {
    max-width: 100%;
    margin: 0.9em 0;
    overflow-x: auto;
  }

  :deep(table) {
    width: 100%;
    border-collapse: collapse;
  }

  :deep(th),
  :deep(td) {
    padding: 0.4em;
    border: 1px solid #dce2ed;
  }

  :deep(th) {
    background: #f5f7fb;
  }

  :deep(a[href]) {
    color: #2351be;
    text-decoration: underline;
  }
}
/* #endif */
</style>
