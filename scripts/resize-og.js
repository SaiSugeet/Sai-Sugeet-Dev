// Run once after dropping public/og-image.jpeg into the project:
//   node scripts/resize-og.js
//
// Takes public/og-image.jpeg (any size/ratio) and outputs a
// 1200x630 centre-cropped version in place — the correct OG image spec.

import sharp from 'sharp'
import { fileURLToPath } from 'url'
import path from 'path'
import fs from 'fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const input  = path.join(__dirname, '..', 'public', 'og-image.jpeg')
const tmp    = path.join(__dirname, '..', 'public', 'og-image.tmp.jpeg')
const output = input

if (!fs.existsSync(input)) {
  console.error('ERROR: public/og-image.jpeg not found. Drop the file there first.')
  process.exit(1)
}

const { size: before } = fs.statSync(input)

const buf = await sharp(input)
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .jpeg({ quality: 90, mozjpeg: true })
  .toBuffer()

fs.writeFileSync(tmp, buf)
fs.renameSync(tmp, output)

const { size: after } = fs.statSync(output)
console.log(`Done. ${(before / 1024).toFixed(0)} KB → ${(after / 1024).toFixed(0)} KB  (1200×630)`)
