import DOMPurify from 'dompurify'

const contentClasses = new Set([
  'image',
  'image-inline',
  'image-style-align-left',
  'image-style-align-center',
  'image-style-align-right',
  'image-style-side',
  'article-image-caption',
  'table',
])
const listMarkerClasses = new Set(['ck-list-marker-bold', 'ck-list-marker-italic'])
const numericLayoutAttributes = ['width', 'height', 'colspan', 'rowspan', 'span', 'start']

const tags = [
  'p',
  'div',
  'span',
  'br',
  'h1',
  'h2',
  'h3',
  'h4',
  'strong',
  'b',
  'em',
  'i',
  'u',
  's',
  'ol',
  'ul',
  'li',
  'blockquote',
  'a',
  'img',
  'table',
  'thead',
  'tbody',
  'tfoot',
  'tr',
  'th',
  'td',
  'colgroup',
  'col',
]

/** 在浏览器渲染前约束正文标签、属性及链接协议，保留原生超链接语义。 */
export function toBrowserArticleHtml(html: string): string {
  const fragment = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: tags,
    ALLOWED_ATTR: [
      'href',
      'src',
      'alt',
      'title',
      'target',
      'class',
      'style',
      'colspan',
      'rowspan',
      'span',
      'scope',
      'data-list-item-id',
      'width',
      'height',
      'start',
      'type',
    ],
    // 非 URL 属性无需匹配协议；target 仍须在下方按链接和目标值校验，自定义列表标识也按非 URL 属性保留。
    ADD_URI_SAFE_ATTR: [
      'target',
      'colspan',
      'rowspan',
      'span',
      'scope',
      'data-list-item-id',
      'width',
      'height',
      'start',
      'type',
    ],
    ALLOWED_URI_REGEXP: /^(?:https?|mailto|tel):/i,
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
    RETURN_DOM_FRAGMENT: true,
  })
  if (!fragment) return ''

  fragment.querySelectorAll('[style]').forEach((element) => {
    const style = element.getAttribute('style') ?? ''
    if (!/^\s*text-align:\s*(left|center|right|justify)\s*;?\s*$/i.test(style)) {
      element.removeAttribute('style')
    }
  })
  fragment.querySelectorAll('[class]').forEach((element) => {
    const classes = Array.from(element.classList).filter(
      (name) =>
        contentClasses.has(name) || (element.localName === 'li' && listMarkerClasses.has(name)),
    )
    if (classes.length) element.setAttribute('class', classes.join(' '))
    else element.removeAttribute('class')
  })
  for (const name of numericLayoutAttributes) {
    fragment.querySelectorAll(`[${name}]`).forEach((element) => {
      const value = element.getAttribute(name)
      if (value !== null && !/^[1-9]\d{0,4}$/.test(value)) element.removeAttribute(name)
    })
  }
  fragment.querySelectorAll('[target]').forEach((element) => {
    const href = element.getAttribute('href') ?? ''
    if (
      element.matches('a') &&
      /^https?:/i.test(href) &&
      element.getAttribute('target') === '_blank'
    ) {
      element.setAttribute('rel', 'noopener noreferrer')
    } else {
      element.removeAttribute('target')
    }
  })
  const container = document.createElement('div')
  container.append(fragment)
  return container.innerHTML
}
