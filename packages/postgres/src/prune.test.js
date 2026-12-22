import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { pruneStale } from './test.js'

describe.skipIf(!process.getuid)('pruneStale', () => {
	let tmp = ''
	let stale = ''
	beforeEach(() => {
		tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kitql-pg-prune-'))
		stale = path.join(tmp, 'kitql-pg-test-dead')
		fs.mkdirSync(stale)
		vi.stubEnv('TMPDIR', tmp)
	})
	afterEach(() => {
		vi.unstubAllEnvs()
		vi.restoreAllMocks()
		fs.rmSync(tmp, { recursive: true, force: true })
	})

	it('deletes the data of a dead run', () => {
		pruneStale('')
		expect(fs.existsSync(stale)).toBe(false)
	})

	it('leaves the folders of other users alone (shared /tmp)', () => {
		const uid = fs.statSync(stale).uid
		vi.spyOn(process, 'getuid').mockReturnValue(uid + 1)
		pruneStale('')
		expect(fs.readdirSync(stale)).toEqual([])
	})

	it('does not follow a link to a folder', () => {
		const target = path.join(tmp, 'elsewhere')
		fs.mkdirSync(target)
		fs.symlinkSync(target, path.join(tmp, 'kitql-pg-test-link'))
		pruneStale('')
		expect(fs.readdirSync(target)).toEqual([])
	})
})
