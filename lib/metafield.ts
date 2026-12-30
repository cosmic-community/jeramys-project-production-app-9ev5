export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export function getImageUrl(image: unknown, width?: number, height?: number): string {
  if (!image || typeof image !== 'object') return ''
  const { imgix_url, url } = image as { imgix_url?: string; url?: string }
  const source = imgix_url || url || ''
  if (!source || (!width && !height)) return source

  const params = new URLSearchParams({ fit: 'crop', auto: 'format,compress' })
  if (width) params.set('w', String(width))
  if (height) params.set('h', String(height))
  return `${source}?${params.toString()}`
}