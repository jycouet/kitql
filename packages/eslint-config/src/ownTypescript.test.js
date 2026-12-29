import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import { createRequire } from 'node:module'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, expect, it } from 'vitest'

const require = createRequire(import.meta.url)
const ESLINT = path.join(path.dirname(require.resolve('eslint/package.json')), 'bin/eslint.js')
const CONFIG = new URL('../eslint.config.js', import.meta.url).href

/** @type {string} */
let dir

const write = (/** @type {string} */ file, /** @type {string} */ content) => {
	fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true })
	fs.writeFileSync(path.join(dir, file), content)
}

beforeEach(() => {
	dir = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), 'kitql-own-ts-')))
	write('package.json', '{ "type": "module" }')
	write('.prettierignore', '')
	write('tsconfig.json', '{ "compilerOptions": { "strict": true }, "include": ["src"] }')
	write('eslint.config.js', `export { default } from '${CONFIG}'`)
	// like the real one: no compiler API left in the main export
	write('node_modules/typescript/package.json', '{ "name": "typescript", "version": "7.1.2" }')
	write('node_modules/typescript/index.js', `exports.version = '7.1.2'`)
})

afterEach(() => fs.rmSync(dir, { recursive: true, force: true }))

// npm hoists `ts-api-utils` next to the project's TypeScript 7: it loads that one, at import time
const FLAT_INSTALL = `
import module from 'node:module'
import { pathToFileURL } from 'node:url'
const stub = pathToFileURL('node_modules/typescript/index.js').href
module.registerHooks({
	resolve: (specifier, context, next) =>
		specifier === 'typescript' && !context.parentURL?.includes('/eslint-config/helper/')
			? { url: stub, format: 'commonjs', shortCircuit: true }
			: next(specifier, context),
})
`

it.each([
	['isolated install', []],
	['flat install', ['--import', './flat.mjs']],
])('lints svelte files in a TypeScript 7 project (%s)', (_, nodeArgs) => {
	write('flat.mjs', FLAT_INSTALL)
	write('src/Js.svelte', `<script>\n\tlet { a } = $props()\n</script>\n\n{a}\n`)
	write(
		'src/Ts.svelte',
		`<script lang="ts">\n\tlet { a }: { a: string; b: Date } = $props()\n</script>\n\n{a}\n`,
	)

	const { status, stdout, stderr } = spawnSync(
		process.execPath,
		[...nodeArgs, ESLINT, '--format', 'json', 'src'],
		{ cwd: dir, encoding: 'utf8' },
	)

	expect(stderr).toBe('')
	const messages = JSON.parse(stdout).flatMap((/** @type {any} */ f) => f.messages)
	// typed rule: only reports when the plugin got a working compiler
	expect(messages.map((/** @type {any} */ m) => m.ruleId)).toEqual(['svelte/no-unused-props'])
	expect(status).toBe(1)
})
