import { execFileSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const CMD = fileURLToPath(new URL('../cmd.js', import.meta.url))

// Stands for every postgres tool: logs the sql, `psql -f` (a restore) fails, FAKE_BUSY has a connection
const FAKE_TOOL = `#!${process.execPath}
const fs = require('node:fs')
const args = process.argv.slice(2)
if (args.includes('-f')) process.exit(3)
const sql = args[args.indexOf('-c') + 1] ?? ''
const log = fs.readFileSync(process.env.FAKE_LOG, { encoding: 'utf8', flag: 'a+' })
const created = [...log.matchAll(/CREATE DATABASE "(.+?)"/g)].map((m) => m[1])
const dbs = [...JSON.parse(process.env.FAKE_DBS), ...created]
if (sql.startsWith('SELECT 1 FROM pg_database') && dbs.some((d) => sql.includes("'" + d + "'"))) console.log(1)
if (sql.includes('application_name') && sql.includes("'" + process.env.FAKE_BUSY + "'")) console.log('12|vite')
if (sql.startsWith('SHOW server_version_num')) console.log(180000)
if (/^(CREATE|DROP)/.test(sql)) fs.appendFileSync(process.env.FAKE_LOG, sql + '\\n')
`

/** @type {string} */
let dir

beforeEach(() => {
	dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'kitql-pg-cmd-')))
	for (const tool of ['pg_ctl', 'psql']) {
		fs.mkdirSync(path.join(dir, 'bin'), { recursive: true })
		fs.writeFileSync(path.join(dir, 'bin', tool), FAKE_TOOL, { mode: 0o755 })
	}
	fs.mkdirSync(path.join(dir, 'home/data'), { recursive: true })
	fs.writeFileSync(path.join(dir, 'home/data/PG_VERSION'), '18')
	fs.writeFileSync(path.join(dir, 'home/data/postmaster.pid'), '')
	const git = (/** @type {string[]} */ ...args) =>
		execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...args], {
			cwd: path.join(dir, 'app'),
		})
	fs.mkdirSync(path.join(dir, 'app'))
	git('init', '-q')
	git('commit', '-q', '--allow-empty', '-m', 'init')
	git('worktree', 'add', '-q', '../feat')
})
afterEach(() => fs.rmSync(dir, { recursive: true, force: true }))

const run = (
	/** @type {'app' | 'feat'} */ checkout,
	/** @type {string[]} */ args,
	/** @type {{ dbs: string[], busy?: string }} */ { dbs, busy = '' },
) => {
	const log = path.join(dir, 'sql.log')
	const res = spawnSync(process.execPath, [CMD, ...args], {
		cwd: path.join(dir, checkout),
		encoding: 'utf8',
		env: {
			...process.env,
			KITQL_PG_BIN: path.join(dir, 'bin'),
			KITQL_PG_HOME: path.join(dir, 'home'),
			FAKE_LOG: log,
			FAKE_DBS: JSON.stringify(dbs),
			FAKE_BUSY: busy,
		},
	})
	return {
		status: res.status,
		output: res.stdout + res.stderr,
		sql: fs.existsSync(log) ? fs.readFileSync(log, 'utf8').split('\n').filter(Boolean) : [],
	}
}

describe.skipIf(process.platform === 'win32')('commands that delete data', () => {
	it('drop from the main checkout keeps the shared db', () => {
		const { status, output, sql } = run('app', ['drop'], { dbs: ['app'] })
		expect(sql).toEqual([])
		expect(status).toBe(1)
		expect(output).toContain('kitql-pg drop --db app')
	})

	it('drop still works on a named db, and on the own db of a worktree', () => {
		run('app', ['drop', '--db', 'app'], { dbs: ['app'] })
		const { sql } = run('feat', ['drop'], { dbs: ['app', 'app_feat'] })
		expect(sql).toEqual(['DROP DATABASE "app"', 'DROP DATABASE "app_feat"'])
	})

	it('clone says --force replaces the existing db, not only that it closes connections', () => {
		const { status, output, sql } = run('feat', ['clone', 'main'], {
			dbs: ['app', 'app_feat'],
			busy: 'app',
		})
		expect(sql).toEqual([])
		expect(status).toBe(1)
		expect(output).toContain('1 open connection')
		expect(output).toContain('"app_feat" already exists')
	})

	it('a failed restore leaves no empty db behind', () => {
		fs.writeFileSync(path.join(dir, 'feat/bad.sql'), 'select boom;')
		const { status, sql } = run('feat', ['restore', 'bad.sql', '--own'], { dbs: ['app'] })
		expect(status).toBe(1)
		expect(sql).toEqual(['CREATE DATABASE "app_feat"', 'DROP DATABASE "app_feat" WITH (FORCE)'])
	})

	it('a failed restore keeps a db that was there before', () => {
		fs.writeFileSync(path.join(dir, 'feat/bad.sql'), 'select boom;')
		const { sql } = run('feat', ['restore', 'bad.sql', '--own'], { dbs: ['app', 'app_feat'] })
		expect(sql).toEqual([])
	})
})
