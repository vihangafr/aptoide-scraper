'use strict'

const API = 'https://ws75.aptoide.com/api/7/apps/search'

class AptoideError extends Error {
  constructor(message, cause) {
    super(message)
    this.name = 'AptoideError'
    if (cause) this.cause = cause
  }
}

async function query(text, limit) {
  if (typeof text !== 'string' || !text.trim()) {
    throw new AptoideError('A search text or package name is required')
  }
  const url = `${API}?${new URLSearchParams({ query: text.trim(), limit: String(limit) })}`
  let res
  try {
    res = await fetch(url, { signal: AbortSignal.timeout(30000) })
  } catch (err) {
    throw new AptoideError('Request failed: ' + err.message, err)
  }
  if (!res.ok) throw new AptoideError('Aptoide returned HTTP ' + res.status)
  const json = await res.json().catch(() => null)
  const list = json && json.datalist && json.datalist.list
  if (!Array.isArray(list)) throw new AptoideError('Unexpected response from Aptoide')
  return list
}

function formatSize(bytes) {
  if (!bytes) return 'unknown'
  const units = ['B', 'KB', 'MB', 'GB']
  let i = 0
  while (bytes >= 1024 && i < units.length - 1) {
    bytes /= 1024
    i++
  }
  return `${bytes.toFixed(2)} ${units[i]}`
}

/** Search apps. Resolves to `[{ name, id }]`. */
async function search(text, limit = 1000) {
  const list = await query(text, limit)
  return list.map((app) => ({ name: app.name, id: app.package }))
}

/** Get the latest apk of a package id (for example `com.whatsapp`). */
async function download(id) {
  const list = await query(id, 10)
  const app = list.find((a) => a.package === id) || list[0]
  if (!app || !app.file || !app.file.path) throw new AptoideError('App not found: ' + id)
  return {
    name: app.name,
    lastup: app.updated,
    package: app.package,
    size: formatSize(app.file.filesize || app.size),
    icon: app.icon,
    dllink: app.file.path
  }
}

module.exports = { search, download, AptoideError }
