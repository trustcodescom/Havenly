<script>
import { defineComponent, h } from 'vue'
import { imageUrl } from '../utils/images.js'

function safeLink(value) {
  if (typeof value !== 'string') return ''
  try {
    const url = new URL(value, window.location.origin)
    if (['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol)) return value
    if (value.startsWith('/') && !value.startsWith('//')) return value
  } catch {
    return ''
  }
  return ''
}

function renderInline(block) {
  const marks = block.markDefs || []
  return (block.children || []).map((child) => {
    let node = child.text || ''
    for (const mark of child.marks || []) {
      if (mark === 'strong') node = h('strong', { key: `${child._key}-strong` }, [node])
      else if (mark === 'em') node = h('em', { key: `${child._key}-em` }, [node])
      else if (mark === 'code') node = h('code', { key: `${child._key}-code` }, [node])
      else {
        const definition = marks.find((item) => item._key === mark)
        const href = safeLink(definition?.href)
        if (href) {
          const external = /^https?:/i.test(href)
          node = h('a', { href, ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }, [node])
        }
      }
    }
    return node
  })
}

function renderBlock(block) {
  if (block._type === 'image') {
    const source = imageUrl(block, 1200, 800)
    if (!source) return null
    return h('figure', { key: block._key }, [
      h('img', { src: source, alt: block.alt || '', loading: 'lazy', decoding: 'async' }),
      ...(block.caption ? [h('figcaption', block.caption)] : []),
    ])
  }
  if (block._type !== 'block') return null

  const tag = ({ h2: 'h2', h3: 'h3', blockquote: 'blockquote' })[block.style] || 'p'
  return h(tag, { key: block._key }, renderInline(block))
}

function renderContent(value) {
  const groups = []
  for (const block of value) {
    if (block.listItem === 'bullet' || block.listItem === 'number') {
      const previous = groups.at(-1)
      if (previous?.type === block.listItem) previous.items.push(h('li', { key: block._key }, renderInline(block)))
      else groups.push({ type: block.listItem, items: [h('li', { key: block._key }, renderInline(block))] })
      continue
    }

    const node = renderBlock(block)
    if (node) groups.push({ type: 'block', items: [node] })
  }

  return groups.map((group, index) => group.type === 'block'
    ? group.items[0]
    : h(group.type === 'number' ? 'ol' : 'ul', { key: `list-${index}` }, group.items))
}

export default defineComponent({
  name: 'ArticleBody',
  props: { value: { type: Array, default: () => [] } },
  setup(props) {
    return () => h('div', { class: 'article-body' }, renderContent(props.value))
  },
})
</script>
