import { cp, mkdir, readdir, rm } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = process.cwd()
const output = resolve(root, '_site')
const excluded = new Set([
  '.git',
  '_site',
  'gohan-shindan',
  'node_modules',
])

await rm(output, { recursive: true, force: true })
await mkdir(output, { recursive: true })

for (const entry of await readdir(root, { withFileTypes: true })) {
  if (excluded.has(entry.name)) continue
  await cp(resolve(root, entry.name), resolve(output, entry.name), {
    recursive: true,
  })
}

await cp(
  resolve(root, 'gohan-shindan', 'dist'),
  resolve(output, 'gohan-shindan'),
  { recursive: true },
)

