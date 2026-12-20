/**
 * Path file di folder public/ yang ikut app.baseURL.
 * Wajib dipakai untuk aset lokal supaya tetap jalan saat situs dipasang di subpath
 * (mis. GitHub Pages: https://<akun>.github.io/<repo>/).
 */
export function publicAsset(path: string) {
  // Versi satu-file (bisa dibuka tanpa server): aset public di-embed sebagai data URI
  const inline = (globalThis as { __KL_ASSETS__?: Record<string, string> }).__KL_ASSETS__
  const key = `/${path.replace(/^\//, '')}`
  if (inline?.[key])
    return inline[key]
  const base = useRuntimeConfig().app.baseURL || '/'
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
}
