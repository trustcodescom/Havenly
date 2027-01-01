import { sanityImageBuilder } from '../services/sanity.js'

export function imageUrl(source, width, height, quality = 78) {
  if (!source) return ''

  if (typeof source === 'object' && sanityImageBuilder) {
    try {
      return sanityImageBuilder
        .image(source)
        .width(width)
        .height(height || width)
        .fit('crop')
        .quality(quality)
        .auto('format')
        .url()
    } catch {
      return ''
    }
  }

  try {
    const url = new URL(source)
    if (url.hostname !== 'images.unsplash.com') return source

    url.searchParams.set('auto', 'format')
    url.searchParams.set('fit', 'crop')
    url.searchParams.set('w', String(width))
    url.searchParams.set('q', String(quality))
    if (height) url.searchParams.set('h', String(height))
    return url.toString()
  } catch {
    return source
  }
}

export function imageSrcSet(source, widths, height, quality = 78) {
  return widths
    .map((width) => `${imageUrl(source, width, height, quality)} ${width}w`)
    .join(', ')
}
