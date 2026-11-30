// Télécharge toutes les images distantes référencées dans docs/**/*.md
// vers docs/public/images/ puis réécrit les liens pour qu'ils pointent en local.
// Usage : npm run images
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { join, extname } from 'node:path'

const DOCS = new URL('../docs', import.meta.url).pathname
const OUT = join(DOCS, 'public', 'images')
const IMG = /!\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)/g

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.vitepress' || entry.name === 'public') continue
    const full = join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(full)
    else if (entry.name.endsWith('.md')) yield full
  }
}

function extensionOf(url, contentType) {
  const fromUrl = extname(new URL(url).pathname).toLowerCase()
  if (['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg'].includes(fromUrl)) return fromUrl
  if (contentType?.includes('png')) return '.png'
  if (contentType?.includes('webp')) return '.webp'
  if (contentType?.includes('gif')) return '.gif'
  if (contentType?.includes('svg')) return '.svg'
  return '.jpg'
}

await mkdir(OUT, { recursive: true })
const cache = new Map()
let ok = 0
let failed = 0

for await (const file of walk(DOCS)) {
  let text = await readFile(file, 'utf8')
  let changed = false

  for (const match of [...text.matchAll(IMG)]) {
    const [full, alt, url] = match
    let local = cache.get(url)

    if (!local) {
      try {
        const res = await fetch(url, { redirect: 'follow' })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const buf = Buffer.from(await res.arrayBuffer())
        const hash = createHash('sha1').update(url).digest('hex').slice(0, 10)
        const name = `${hash}${extensionOf(url, res.headers.get('content-type'))}`
        await writeFile(join(OUT, name), buf)
        local = `/images/${name}`
        cache.set(url, local)
        ok++
      } catch (error) {
        failed++
        console.warn(`✗ ${url}\n  ${error.message}`)
        continue
      }
    }

    text = text.replace(full, `![${alt}](${local})`)
    changed = true
  }

  if (changed) await writeFile(file, text)
}

console.log(`\n${ok} image(s) téléchargée(s), ${failed} échec(s).`)
if (failed) console.log('Les liens en échec restent inchangés (image distante conservée).')
