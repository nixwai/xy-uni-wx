// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { toBrowserArticleHtml } from '@/pages/article-detail/utils/browser-html'

function requireElement(root: ParentNode, selector: string, tagName: string): HTMLElement {
  const element = root.querySelector(selector)
  if (!(element instanceof HTMLElement) || element.localName !== tagName) {
    throw new Error(`缺少元素：${selector}`)
  }
  return element
}

describe('H5 文章富文本', () => {
  it('保留服务端允许的标签、排版属性和列表项标识，并清理危险属性', () => {
    const html =
      '<div class="image evil" style="text-align:center"><img src="https://img.test/1.png" width="800" height="-1"><span class="image-style-align-right" style="position:fixed" span="3" data-list-item-id="item-1" data-other="drop">说明</span><p class="article-image-caption unrelated">图注</p></div>' +
      '<ol start="3"><li class="ck-list-marker-bold unrelated" data-list-item-id="li-1">列表项</li></ol>' +
      '<p><a href="https://example.test/" target="_blank" rel="opener">链接</a><a href="javascript:alert(1)" target="_blank">坏链接</a></p>'

    const result = toBrowserArticleHtml(html)
    const container = document.createElement('div')
    container.innerHTML = result

    const image = requireElement(container, 'div.image', 'div')
    const caption = requireElement(image, 'span', 'span')
    const imageCaption = requireElement(image, 'p', 'p')
    const list = requireElement(container, 'ol', 'ol')
    const listItem = requireElement(list, 'li', 'li')
    const links = Array.from(container.querySelectorAll<HTMLAnchorElement>('a'))
    expect(links).toHaveLength(2)
    expect(image.classList.contains('evil')).toBe(false)
    expect(image.style.textAlign).toBe('center')
    expect(image.querySelector('img')?.getAttribute('width')).toBe('800')
    expect(image.querySelector('img')?.hasAttribute('height')).toBe(false)
    expect(caption.getAttribute('span')).toBe('3')
    expect(caption.getAttribute('data-list-item-id')).toBe('item-1')
    expect(caption.getAttribute('class')).toBe('image-style-align-right')
    expect(caption.hasAttribute('style')).toBe(false)
    expect(caption.hasAttribute('data-other')).toBe(false)
    expect(imageCaption.getAttribute('class')).toBe('article-image-caption')
    expect(list.getAttribute('start')).toBe('3')
    expect(listItem.getAttribute('class')).toBe('ck-list-marker-bold')
    expect(listItem.getAttribute('data-list-item-id')).toBe('li-1')
    expect(links[0].getAttribute('target')).toBe('_blank')
    expect(links[0].getAttribute('rel')).toBe('noopener noreferrer')
    expect(links[1].hasAttribute('href')).toBe(false)
    expect(links[1].hasAttribute('target')).toBe(false)
  })

  it('移除不允许的样式、脚本和未知标签', () => {
    const result = toBrowserArticleHtml(
      '<p style="color:red" onclick="alert(1)">正文</p><script>alert(1)</script><iframe src="https://evil.test"></iframe>',
    )
    expect(result).toBe('<p>正文</p>')
  })
})
