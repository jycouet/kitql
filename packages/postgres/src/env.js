import fs from 'node:fs'
import path from 'node:path'

const DATABASE_URL_LINE = /^(\s*DATABASE_URL\s*=\s*)(['"]?)(postgres(?:ql)?:\/\/[^'"\s]+)\2(.*)$/m
const ORIGIN_LINE = /^(\s*ORIGIN\s*=\s*)(['"]?)(https?:\/\/[^'"\s]+)\2(.*)$/m
const LOCAL_HOSTS = ['localhost', '127.0.0.1', '[::1]']
// vite / SvelteKit: .env.local wins over .env
const ENV_FILES = ['.env.local', '.env']

/**
 * Point the `DATABASE_URL` of a .env content to another database of this server, with the
 * server password (user `postgres` only). Only touches a url on localhost:<port> (never a remote /
 * another project's db), keeps user, host and query as they are.
 * @param {string} content .env content
 * @param {number} port
 * @param {string | undefined} db undefined: keep the current one
 * @param {string} [password]
 * @returns {{ content: string, from?: string, to?: string }}
 */
export function setEnvDatabase(content, port, db, password) {
	const match = DATABASE_URL_LINE.exec(content)
	if (!match) {
		return { content }
	}
	const [line, prefix, quote, value, rest] = match
	let url
	try {
		url = new URL(value)
	} catch {
		return { content }
	}
	if (!LOCAL_HOSTS.includes(url.hostname) || Number(url.port || 5432) !== port) {
		return { content }
	}
	const from = url.pathname.slice(1)
	const to = db ?? from
	// encoded like `Server.url()`: the url setter leaves `%` as is
	const newPassword =
		password !== undefined && url.username === 'postgres' ? encodeURIComponent(password) : undefined
	if (from === to && (newPassword === undefined || url.password === newPassword)) {
		return { content }
	}
	url.pathname = `/${to}`
	if (newPassword !== undefined) {
		url.password = newPassword
	}
	const next = `${prefix}${quote}${url.toString()}${quote}${rest}`
	// a function: a string replacement would expand `$&`, `$'`... of the url
	return { content: content.replace(line, () => next), from, to }
}

/**
 * Local `ORIGIN` of a .env content (the dev server url)
 * @param {string} content
 */
export function envOrigin(content) {
	const match = ORIGIN_LINE.exec(content)
	if (!match) {
		return undefined
	}
	try {
		const url = new URL(match[3])
		return LOCAL_HOSTS.includes(url.hostname) ? { line: match, url } : undefined
	} catch {
		return undefined
	}
}

/**
 * Move the local `ORIGIN` of a .env content to another port (the dev server reads its port there)
 * @param {string} content .env content
 * @param {number} port
 * @returns {{ content: string, from?: string, to?: string }}
 */
export function setEnvOrigin(content, port) {
	const origin = envOrigin(content)
	if (!origin || Number(origin.url.port) === port) {
		return { content }
	}
	const [line, prefix, quote, value, rest] = origin.line
	const to = value.replace(origin.url.host, `${origin.url.hostname}:${port}`)
	const next = `${prefix}${quote}${to}${quote}${rest}`
	return { content: content.replace(line, () => next), from: value, to }
}

/**
 * The env files of a checkout, `.env.local` first
 * @param {string | undefined} root
 */
function envFiles(root) {
	return root ? ENV_FILES.map((f) => path.join(root, f)).filter((f) => fs.existsSync(f)) : []
}

/**
 * Edit the env files of a checkout, if any
 * @param {string | undefined} root
 * @param {(content: string) => { content: string, from?: string, to?: string }} edit
 */
function editEnvFile(root, edit) {
	/** @type {{ file: string, from?: string, to: string } | undefined} */
	let first
	for (const file of envFiles(root)) {
		const { content, from, to } = edit(fs.readFileSync(file, 'utf-8'))
		if (to) {
			fs.writeFileSync(file, content)
			first ??= { file, from, to }
		}
	}
	return first
}

/**
 * `setEnvDatabase` on the env files of a checkout
 * @param {string | undefined} root
 * @param {number} port
 * @param {string | undefined} db
 * @param {string} [password]
 */
export function syncEnvFile(root, port, db, password) {
	return editEnvFile(root, (content) => setEnvDatabase(content, port, db, password))
}

/**
 * `setEnvOrigin` on the env files of a checkout
 * @param {string | undefined} root
 * @param {number} port
 */
export function syncEnvOrigin(root, port) {
	return editEnvFile(root, (content) => setEnvOrigin(content, port))
}

/**
 * Dev server url of a checkout: its env ORIGIN on `port`, else localhost
 * @param {string | undefined} root
 * @param {number} port
 */
export function webUrl(root, port) {
	const origin = envFiles(root)
		.map((f) => envOrigin(fs.readFileSync(f, 'utf-8')))
		.find(Boolean)
	if (!origin) {
		return `http://localhost:${port}`
	}
	return `${origin.url.protocol}//${origin.url.hostname}:${port}`
}
