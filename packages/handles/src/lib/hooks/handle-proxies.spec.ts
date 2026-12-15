import { describe, expect, it, vi } from 'vitest'

import { handleProxies } from './handle-proxies.js'

const APP = 'https://app.example.com'

async function run(options: Parameters<typeof handleProxies>[0], path: string, origin = APP) {
	const fetch = vi.fn<(url: string) => Promise<Response>>(async () => new Response('proxied'))
	const resolve = vi.fn(async () => new Response('app'))
	const url = new URL(path, APP)
	const event = { url, request: new Request(url, { headers: { Origin: origin } }), fetch }
	// @ts-expect-error partial RequestEvent
	const response = await handleProxies(options)({ event, resolve }).catch((e) => e)
	return { response, fetched: fetch.mock.calls[0]?.[0], resolve }
}

describe('handleProxies', () => {
	it('proxies sub paths of `from`', async () => {
		const { fetched } = await run([['/api', { to: 'https://backend.example.com' }]], '/api/x?a=1')
		expect(fetched).toBe('https://backend.example.com/x?a=1')
	})

	it('does not match `from` as a bare string prefix', async () => {
		const { fetched, resolve } = await run(
			[['/api', { to: 'https://backend.example.com' }]],
			'/api.attacker.tld/steal',
		)
		expect(fetched).toBeUndefined()
		expect(resolve).toHaveBeenCalled()
	})

	it('refuses a built URL leaving the `to` origin', async () => {
		const { response, fetched } = await run(
			[['/api/', { to: 'https://backend.example.com' }]],
			'/api/.attacker.tld/steal',
		)
		expect(fetched).toBeUndefined()
		expect(response.status).toBe(400)
	})

	it.each(['null', 'not a url'])('refuses an unparsable Origin (%s) with 403', async (origin) => {
		const { response, fetched } = await run(
			[['/api', { to: 'https://backend.example.com' }]],
			'/api/x',
			origin,
		)
		expect(fetched).toBeUndefined()
		expect(response.status).toBe(403)
	})
})
