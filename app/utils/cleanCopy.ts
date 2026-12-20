/**
 * Buang penanda konten contoh (demo, prototipe, dummy, "(contoh)") dari teks data saat ditampilkan,
 * tanpa mengubah data sumbernya.
 */
const NOTE_SENTENCE = /prototip|dummy|\bdemo\b|\bcontoh\b|\bsimulasi\b|masih difinalisasi/i
const NOTE_INLINE = /\s*\((contoh|simulasi|data dummy|angka dummy|data contoh)\)/gi
const cache = new WeakMap<object, unknown>()

function cleanText(s: string): string {
  if (/^(?:https?:|\/|data:)/.test(s) || !/[\s(]/.test(s))
    return s
  const inline = s.replace(NOTE_INLINE, '')
  if (!NOTE_SENTENCE.test(inline))
    return inline
  const kept = inline.split(/(?<=[.!?])\s+/).filter(p => !NOTE_SENTENCE.test(p))
  return kept.join(' ').trim()
}

export function cleanCopy<T>(value: T): T {
  if (typeof value === 'string')
    return cleanText(value) as T
  if (!value || typeof value !== 'object')
    return value
  const hit = cache.get(value as object)
  if (hit)
    return hit as T
  let out: unknown
  if (Array.isArray(value)) {
    out = value.map(v => cleanCopy(v)).filter(v => v !== '')
  }
  else {
    const o: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value as Record<string, unknown>))
      o[k] = cleanCopy(v)
    out = o
  }
  cache.set(value as object, out)
  return out as T
}
