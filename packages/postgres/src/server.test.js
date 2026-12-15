import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'

import { Server } from './server.js'

const homes = /** @type {string[]} */ ([])
afterEach(() => {
	for (const h of homes.splice(0)) fs.rmSync(h, { recursive: true, force: true })
})

describe('url', () => {
	it('keeps a hand-edited password with url characters intact', () => {
		const home = fs.mkdtempSync(path.join(os.tmpdir(), 'kitql-pg-'))
		homes.push(home)
		fs.writeFileSync(path.join(home, 'password'), 'p@ss/w:rd#?%\n')
		const ctx = /** @type {any} */ ({ home, stateFile: path.join(home, 'state.json') })

		const url = new URL(new Server('', ctx).url('app'))

		expect(decodeURIComponent(url.password)).toBe('p@ss/w:rd#?%')
		expect(url.hostname).toBe('localhost')
		expect(url.pathname).toBe('/app')
	})
})
