import http from 'node:http'
import type { AddressInfo } from 'node:net'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { handleProxies } from './handle-proxies.js'

const APP = 'https://app.example.com'

const servers: http.Server[] = []
afterEach(() => {
	for (const server of servers.splice(0)) server.close()
})

async function listen(handler: http.RequestListener) {
	const server = http.createServer(handler)
	servers.push(server)
	await new Promise<void>((done) => server.listen(0, '127.0.0.1', done))
	return `http://127.0.0.1:${(server.address() as AddressInfo).port}`
}

/** Answers with the method and api key it got, redirects `/go/<status>?to=<url>` */
const echo: http.RequestListener = (req, res) => {
	const url = new URL(req.url!, 'http://localhost')
	if (url.pathname.startsWith('/go/')) {
		res.writeHead(Number(url.pathname.slice(4)), { Location: url.searchParams.get('to')! }).end()
		return
	}
	res.end(`${req.method} ${String(req.headers['x-api-key'])}`)
}

async function send(to: string, path: string, init: RequestInit = {}, fetch = globalThis.fetch) {
	const url = new URL(`/api${path}`, APP)
	const request = new Request(url, { ...init, headers: { Origin: APP } })
	const requestHook = () => {
		request.headers.set('x-api-key', 'secret')
		return request
	}
	const event = { url, request, fetch }
	// @ts-expect-error partial RequestEvent
	return handleProxies([['/api', { to, requestHook }]])({ event, resolve: () => new Response() })
}

describe('handleProxies redirects', () => {
	it('hands a redirect to another origin to the client, without following it', async () => {
		const seen: unknown[] = []
		const other = await listen((req, res) => {
			seen.push(req.headers['x-api-key'])
			res.end()
		})
		const response = await send(await listen(echo), `/go/302?to=${other}/x`)
		expect(seen).toEqual([])
		expect(response.status).toBe(302)
		expect(response.headers.get('location')).toBe(`${other}/x`)
	})

	it('follows redirects of the target origin', async () => {
		const to = await listen(echo)
		expect(await (await send(to, '/go/302?to=/x')).text()).toBe('GET secret')
		expect(await (await send(to, '/go/307?to=/x')).text()).toBe('GET secret')
		const post = await send(to, '/go/303?to=/x', { method: 'POST', body: 'a' })
		expect(await post.text()).toBe('GET secret')
	})

	it('sends the client back through the proxy when the body can not be sent again', async () => {
		const to = await listen(echo)
		const response = await send(to, '/go/307?to=/x?a=1', { method: 'POST', body: 'a' })
		expect(response.status).toBe(307)
		expect(response.headers.get('location')).toBe('/api/x?a=1')
	})

	it('gives the client an absolute url when the redirect leaves the `to` path', async () => {
		const fetch = async () => new Response(null, { status: 307, headers: { Location: '/v10/x' } })
		const to = 'https://backend.example.com/v1'
		const response = await send(to, '/x', { method: 'POST', body: 'a' }, fetch)
		expect(response.headers.get('location')).toBe('https://backend.example.com/v10/x')
	})

	it('follows an https upgrade of the same host', async () => {
		const upgrade = vi.fn<typeof globalThis.fetch>(async (url) =>
			url === 'http://backend.example.com/x'
				? new Response(null, {
						status: 301,
						headers: { Location: 'https://backend.example.com/x' },
					})
				: new Response('upgraded'),
		)
		const response = await send('http://backend.example.com', '/x', {}, upgrade)
		expect(await response.text()).toBe('upgraded')
	})

	it('stops on a redirect loop', async () => {
		const to = await listen((_, res) => res.writeHead(302, { Location: '/again' }).end())
		await expect(send(to, '/x')).rejects.toThrow('redirect')
	})
})
