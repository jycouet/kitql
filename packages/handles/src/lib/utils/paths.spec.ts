import { describe, expect, it } from 'vitest'

import { handleCors } from '../hooks/handle-cors.js'
import { handleCsrf } from '../hooks/handle-csrf.js'

const APP = 'https://app.example.com'
const EVIL = 'https://evil.tld'
const resolve = async () => new Response('app')

function event(path: string, init: RequestInit) {
	const url = new URL(path, APP)
	return { url, request: new Request(url, init) }
}

describe('path options match on a segment boundary', () => {
	const csrf = handleCsrf([['/api/webhook', { origin: true }]])
	const form = {
		method: 'POST',
		headers: { origin: EVIL, 'content-type': 'application/x-www-form-urlencoded' },
		body: 'a=1',
	}
	const runCsrf = (path: string) =>
		// @ts-expect-error partial RequestEvent
		csrf({ event: event(path, form), resolve }).catch((e) => e)

	it('csrf opt-out covers the path and its sub paths', async () => {
		expect((await runCsrf('/api/webhook')).status).toBe(200)
		expect((await runCsrf('/api/webhook/x')).status).toBe(200)
	})

	it('csrf opt-out does not cover a sibling sharing the prefix', async () => {
		expect((await runCsrf('/api/webhook-admin/delete')).status).toBe(403)
	})

	it('cors does not cover a sibling sharing the prefix', async () => {
		const cors = handleCors([['/api/public', { origin: true, credentials: true }]])
		const run = (path: string) =>
			// @ts-expect-error partial RequestEvent
			cors({ event: event(path, { headers: { origin: EVIL } }), resolve })
		expect((await run('/api/public/x')).headers.get('access-control-allow-origin')).toBe(EVIL)
		const sibling = await run('/api/public-admin/me')
		expect(sibling.headers.get('access-control-allow-origin')).toBeNull()
		expect(sibling.headers.get('access-control-allow-credentials')).toBeNull()
	})
})
