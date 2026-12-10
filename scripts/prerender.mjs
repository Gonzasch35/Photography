// Writes the rendered page into dist/index.html in place of #root, so the page reads in full without
// JavaScript and header, main, footer and the phone bar are children of body, as the design kit expects.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const { render } = await import(pathToFileURL(path.join(root, '.ssr/entry-server.js')).href)
const file = path.join(root, 'dist/index.html')
const html = fs.readFileSync(file, 'utf8')
if (!html.includes('<div id="root"></div>')) throw new Error('prerender: no empty #root in dist/index.html')
fs.writeFileSync(file, html.replace('<div id="root"></div>', render()))
fs.rmSync(path.join(root, '.ssr'), { recursive: true, force: true })
console.log('prerender: dist/index.html written')
