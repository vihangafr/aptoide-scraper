# aptoide-scraper

Search apps and get the latest apk download link from [Aptoide](https://www.aptoide.com). No API key and no dependencies.

## Install

```sh
npm i aptoide-scraper
```

Requires Node.js 18 or newer.

## Usage

```js
const { search, download } = require('aptoide-scraper')

async function main() {
  const results = await search('whatsapp')
  console.log(results)
  // [ { name: 'WhatsApp Messenger', id: 'com.whatsapp' }, ... ]

  const app = await download('com.whatsapp')
  console.log(app)
}

main()
```

### `search(text, limit = 1000)`

Resolves to an array of `{ name, id }`, where `id` is the package name.

### `download(id)`

Resolves to the latest version of a package:

```js
{
  name: 'WhatsApp Messenger',
  lastup: '2026-12-16 16:35:27',
  package: 'com.whatsapp',
  size: '113.84 MB',
  icon: 'https://pool.img.aptoide.com/...png',
  dllink: 'https://pool.apk.aptoide.com/....apk'
}
```

Both functions reject with an `AptoideError` for empty input, a network failure, an unexpected response, or an unknown package.

## Contact and donations

- WhatsApp: [+94 76 289 8541](https://wa.me/94762898541) (donations or anything else)
- Website: [vihangayt.com](https://vihangayt.com)
- Email: [contact.vihangax@gmail.com](mailto:contact.vihangax@gmail.com)

## License

ISC
