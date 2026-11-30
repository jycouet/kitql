import { createRequire } from 'node:module'
import path from 'node:path'

const require = createRequire(import.meta.url)

/**
 * Our own eslint/oxlint/oxfmt, so apps install only `@kitql/eslint-config`.
 * Run through node: no `.bin` shims needed, same on Windows.
 * @returns {Partial<Record<'eslint' | 'oxlint' | 'oxfmt', string>>}
 */
export function ownBins() {
	/** @type {Partial<Record<'eslint' | 'oxlint' | 'oxfmt', string>>} */
	const bins = {}
	for (const name of /** @type {const} */ (['eslint', 'oxlint', 'oxfmt'])) {
		try {
			const pkgPath = require.resolve(`${name}/package.json`)
			const { bin } = require(pkgPath)
			const rel = typeof bin === 'string' ? bin : bin[name]
			bins[name] = `"${process.execPath}" "${path.join(path.dirname(pkgPath), rel)}"`
		} catch {
			// not resolvable: fall back to the tool on PATH
		}
	}
	return bins
}

/**
 * oxlint only looks for tsgolint in the project's `node_modules/.bin`, so point it at ours.
 * @returns {string | undefined}
 */
export function ownTsgolint() {
	try {
		const pkgRequire = createRequire(require.resolve('oxlint-tsgolint/package.json'))
		const exe = process.platform === 'win32' ? '.exe' : ''
		return pkgRequire.resolve(`@oxlint-tsgolint/${process.platform}-${process.arch}/tsgolint${exe}`)
	} catch {
		return undefined
	}
}
