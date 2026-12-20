import { describe, expect, it } from 'vitest'
import { toMiniProgramArticleHtml } from '@/pages/article-detail/utils/mini-program-html'

describe('微信文章富文本', () => {
  it('保留链接可见内容，不输出链接地址或跳转属性', () => {
    expect(
      toMiniProgramArticleHtml(
        '<p><a href="https://example.test/a?x=1&amp;y=2" target="_blank"><strong>查看</strong></a> &lt;a&gt;</p>',
      ),
    ).toContain('<span><strong>查看</strong></span> &lt;a&gt;</p>')
    const html = toMiniProgramArticleHtml('<a title="x > y" href="mailto:a@example.test">邮箱</a>')
    expect(html).toBe('<span>邮箱</span>')
  })

  it('保留标题、列表、图片说明、表格及后端允许的排版属性', () => {
    const html = toMiniProgramArticleHtml(
      '<h2 style="text-align: center;">标题</h2><ol start="3"><li data-list-item-id="item-1">一</li></ol><div class="image image-style-align-right" span="2"><img src="https://img.test/1.png"><p class="article-image-caption">说明</p></div><div class="table"><table><tbody><tr><td colspan="2">内容</td></tr></tbody></table></div>',
    )
    expect(html).toMatch(/<h2 style="[^"]*font-size:1\.5em[^"]*text-align: center;/)
    expect(html).toMatch(/<ol start="3" style="[^"]*list-style-type:decimal/)
    expect(html).toContain('data-list-item-id="item-1"')
    expect(html).toMatch(
      /<div class="image image-style-align-right" span="2" style="[^"]*text-align:right/,
    )
    expect(html).toMatch(/<img src="https:\/\/img\.test\/1\.png" style="[^"]*max-width:100%/)
    expect(html).toMatch(/class="article-image-caption" style="[^"]*font-size/)
    expect(html).toMatch(/<td colspan="2" style="[^"]*border/)
  })
})
