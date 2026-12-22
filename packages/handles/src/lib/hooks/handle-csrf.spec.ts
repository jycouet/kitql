import { describe, expect, it, vi } from 'vitest'

import { handleCsrf } from './handle-csrf.js'

const APP = 'https://app.example.com'

async function post(headers: Record<string, string>, body?: BodyInit) {
	const url = new URL('/api/logout', APP)
	const request = new Request(url, { method: 'POST', headers, body })
	const resolve = vi.fn(async () => new Response('app'))
	// @ts-expect-error partial RequestEvent
	const response = await handleCsrf([])({ event: { url, request }, resolve }).catch((e) => e)
	return response.status
}

describe('handleCsrf', () => {
	const cross = { Origin: 'https://other.example' }

	// everything a browser sends cross-site without a preflight, like SvelteKit's own check
	it('refuses a cross-site POST without content type', async () => {
		expect(await post(cross)).toBe(403)
		expect(await post(cross, new Blob(['{}']))).toBe(403)
	})

	it.each([
		'application/x-www-form-urlencoded',
		'multipart/form-data; boundary=x',
		'text/plain;charset=UTF-8',
		'text/ping',
		'application/x-sveltekit-formdata',
	])('refuses a cross-site POST of %s', async (type) => {
		expect(await post({ ...cross, 'Content-Type': type }, 'a=b')).toBe(403)
	})

	it('lets the rest through', async () => {
		expect(await post({ ...cross, 'Content-Type': 'application/json' }, '{}')).toBe(200)
		expect(await post({ Origin: APP })).toBe(200)
	})
})
