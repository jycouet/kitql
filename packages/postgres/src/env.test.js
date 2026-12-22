import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

import { setEnvDatabase, setEnvOrigin, syncEnvFile, webUrl } from './env.js'

describe('setEnvOrigin', () => {
	it('moves a local ORIGIN to the port, keeps the rest', () => {
		const res = setEnvOrigin("A=1\nORIGIN='http://127.0.0.1:7777'\nB=2\n", 7779)
		expect(res.content).toBe("A=1\nORIGIN='http://127.0.0.1:7779'\nB=2\n")
		expect(res).toMatchObject({ from: 'http://127.0.0.1:7777', to: 'http://127.0.0.1:7779' })
		expect(setEnvOrigin('ORIGIN=http://localhost\n', 5174).content).toBe(
			'ORIGIN=http://localhost:5174\n',
		)
	})

	it('never touches a remote ORIGIN, no change when already there', () => {
		for (const env of [
			'ORIGIN=https://my.app',
			'ORIGIN=http://localhost:7779',
			'X_ORIGIN=http://localhost:1',
		]) {
			expect(setEnvOrigin(env, 7779)).toEqual({ content: env })
		}
	})
})

describe('setEnvDatabase', () => {
	it('switches the db of a url of this server, keeps the rest', () => {
		const env =
			"A=1\nDATABASE_URL='postgres://postgres:example@127.0.0.1:5435/my_app?sslmode=disable'\nB=2\n"
		const res = setEnvDatabase(env, 5435, 'my_app_wt_05')
		expect(res.content).toBe(
			"A=1\nDATABASE_URL='postgres://postgres:example@127.0.0.1:5435/my_app_wt_05?sslmode=disable'\nB=2\n",
		)
		expect(res).toMatchObject({ from: 'my_app', to: 'my_app_wt_05' })
	})

	it('unquoted, localhost, default port', () => {
		const res = setEnvDatabase('DATABASE_URL=postgresql://u@localhost/app\n', 5432, 'app_x')
		expect(res.content).toBe('DATABASE_URL=postgresql://u@localhost/app_x\n')
	})

	it('never touches another server', () => {
		for (const env of [
			"DATABASE_URL='postgres://u:p@db.example.com:5435/app'",
			"DATABASE_URL='postgres://u:p@localhost:5436/app'",
			'OTHER_URL=postgres://u@localhost:5435/app',
			'# DATABASE_URL=postgres://u@localhost:5435/app',
		]) {
			expect(setEnvDatabase(env, 5435, 'x')).toEqual({ content: env })
		}
	})

	it('no change when already there', () => {
		const env = 'DATABASE_URL=postgres://u@localhost:5435/app'
		expect(setEnvDatabase(env, 5435, 'app')).toEqual({ content: env })
		const pw = 'DATABASE_URL=postgres://postgres:s3cret@localhost:5435/app'
		expect(setEnvDatabase(pw, 5435, 'app', 's3cret')).toEqual({ content: pw })
	})

	it('sets the server password of user postgres, keeps the db when not given', () => {
		const res = setEnvDatabase(
			'DATABASE_URL=postgres://postgres:postgres@localhost:5435/app',
			5435,
			undefined,
			's3cret',
		)
		expect(res.content).toBe('DATABASE_URL=postgres://postgres:s3cret@localhost:5435/app')
		expect(res).toMatchObject({ from: 'app', to: 'app' })
		const other = 'DATABASE_URL=postgres://u:p@localhost:5435/app'
		expect(setEnvDatabase(other, 5435, undefined, 's3cret')).toEqual({ content: other })
	})

	it('writes any password so that it reads back the same, once', () => {
		const password = `p%41$&$'@/:#?`
		const env = 'DATABASE_URL=postgres://postgres:old@localhost:5435/app\nX=1\n'
		const { content } = setEnvDatabase(env, 5435, undefined, password)
		const [url, rest] = content.replace('DATABASE_URL=', '').split('\n')
		expect(decodeURIComponent(new URL(url).password)).toBe(password)
		expect(rest).toBe('X=1')
		expect(setEnvDatabase(content, 5435, undefined, password)).toEqual({ content })
	})

	it('keeps `$` sequences as written', () => {
		const db = setEnvDatabase('DATABASE_URL=postgres://u:p$&w@localhost:5435/a\nX=1\n', 5435, 'b')
		expect(db.content).toBe('DATABASE_URL=postgres://u:p$&w@localhost:5435/b\nX=1\n')
		const origin = setEnvOrigin('ORIGIN=http://localhost:5173/$`x\n', 5174)
		expect(origin.content).toBe('ORIGIN=http://localhost:5174/$`x\n')
	})
})

describe('env files', () => {
	it('.env.local and .env, .env.local wins for the url', () => {
		const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kitql-pg-env-'))
		fs.writeFileSync(
			path.join(dir, '.env.local'),
			'DATABASE_URL=postgres://u:p@127.0.0.1:5433/a\nORIGIN=http://127.0.0.1:3179\n',
		)
		fs.writeFileSync(path.join(dir, '.env'), 'DATABASE_URL=postgres://u:p@localhost:5433/a\n')
		expect(syncEnvFile(dir, 5433, 'b')?.file).toBe(path.join(dir, '.env.local'))
		expect(fs.readFileSync(path.join(dir, '.env'), 'utf-8')).toContain('5433/b')
		expect(webUrl(dir, 3180)).toBe('http://127.0.0.1:3180')
	})
})
