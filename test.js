const assert = require('assert')
const { search, download } = require('./app.js')

;(async () => {
  const results = await search('whatsapp')
  assert(results.length > 0 && results[0].id, 'search should return apps')

  const app = await download('com.whatsapp')
  assert.strictEqual(app.package, 'com.whatsapp')
  assert(/^https:\/\/.+\.apk/.test(app.dllink), 'download should return an apk link')
  console.log('all aptoide tests passed')
})().catch((err) => {
  console.error(err)
  process.exit(1)
})
