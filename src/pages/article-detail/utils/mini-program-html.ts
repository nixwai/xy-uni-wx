const tagStyles = new Map([
  ['h1', 'font-size:1.75em;line-height:1.35;font-weight:700;margin:1.1em 0 0.5em;'],
  ['h2', 'font-size:1.5em;line-height:1.35;font-weight:700;margin:1.1em 0 0.5em;'],
  ['h3', 'font-size:1.25em;line-height:1.35;font-weight:700;margin:1.1em 0 0.5em;'],
  ['h4', 'font-size:1.125em;line-height:1.35;font-weight:700;margin:1.1em 0 0.5em;'],
  ['p', 'margin:0.75em 0;'],
  ['ol', 'padding-left:1.6em;list-style-type:decimal;margin:0.75em 0;'],
  ['ul', 'padding-left:1.6em;list-style-type:disc;margin:0.75em 0;'],
  ['blockquote', 'margin:0.75em 0;padding-left:0.8em;border-left:3px solid #dce2ed;'],
  ['img', 'max-width:100%;height:auto;vertical-align:middle;'],
  ['table', 'width:100%;border-collapse:collapse;'],
  ['td', 'padding:0.4em;border:1px solid #dce2ed;word-break:break-word;'],
  ['th', 'padding:0.4em;border:1px solid #dce2ed;word-break:break-word;background:#f5f7fb;'],
])

const classStyles = new Map([
  ['image', 'margin:0.9em 0;text-align:center;'],
  ['image-style-align-left', 'text-align:left;'],
  ['image-style-align-center', 'text-align:center;'],
  ['image-style-align-right', 'text-align:right;'],
  ['image-style-side', 'text-align:right;'],
  ['article-image-caption', 'font-size:0.875em;line-height:1.5;color:#515d73;margin:0.45em 0;'],
  ['table', 'margin:0.9em 0;max-width:100%;overflow:auto;'],
])

/** 为微信原生 rich-text 内联正文排版，并用不可跳转的节点保留链接可见文字。 */
export function toMiniProgramArticleHtml(html: string): string {
  // 入参为后端白名单序列化后的 HTML；逐个读取标签，避免引号内的 > 截断属性。
  const tags = /<(\/?)([a-z][\w-]*)((?:[^<>"']|"[^"]*"|'[^']*')*)>/gi
  return html.replace(tags, (raw: string, closing: string, name: string, attributes: string) => {
    const tag = name.toLowerCase()
    if (tag === 'a') return closing ? '</span>' : '<span>'
    if (closing) return raw

    const classes = /\sclass="([^"]*)"/i.exec(attributes)?.[1]?.split(/\s+/) ?? []
    const style =
      (tagStyles.get(tag) ?? '') + classes.map((key) => classStyles.get(key) ?? '').join('')
    if (!style) return raw

    const existingStyle = /\sstyle="([^"]*)"/i
    const originalStyle = existingStyle.exec(attributes)?.[1] ?? ''
    const cleanAttributes = attributes
      .replace(existingStyle, '')
      .replace(/\s*\/$/, '')
      .trimEnd()
    return `<${tag}${cleanAttributes} style="${style}${originalStyle}">`
  })
}
