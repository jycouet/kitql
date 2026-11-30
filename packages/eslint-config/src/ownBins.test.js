import fs from 'node:fs'
import { describe, expect, it } from 'vitest'

import { ownBins, ownTsgolint } from './ownBins.js'

const REGEX_QUOTED = /"([^"]+)"/g

describe('ownBins', () => {
	it('runs our own eslint, oxlint and oxfmt through node', () => {
		const bins = ownBins()
		for (const name of ['eslint', 'oxlint', 'oxfmt']) {
			const [nodePath, binPath] = Array.from((bins[name] ?? '').matchAll(REGEX_QUOTED), (m) => m[1])
			expect(nodePath).toBe(process.execPath)
			expect(fs.existsSync(binPath)).toBe(true)
		}
	})

	it('finds our native tsgolint', () => {
		expect(fs.existsSync(ownTsgolint() ?? '')).toBe(true)
	})
})
