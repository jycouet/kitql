import { describe, expect, it } from 'vitest'

import { getFilesUnder, read } from '@kitql/internals'

import type { KIT_ROUTES as KIT_ROUTES_ObjectPath } from '../test/ROUTES_format-object-path.js'
import type { KIT_ROUTES as KIT_ROUTES_ObjectSymbol } from '../test/ROUTES_format-object-symbol.js'
import type { KIT_ROUTES as KIT_ROUTES_RoutePathPageRouteId } from '../test/ROUTES_format-route-path-page-route-id.js'
import type { KIT_ROUTES as KIT_ROUTES_RouteSymbol } from '../test/ROUTES_format-route-symbol.js'
import { generateRoutes, run, type Options } from './plugin.js'

// the fixture app (also the dev app of this package)
const files = getFilesUnder(`${process.cwd()}/src/routes`)
const generate = (options: Options) => generateRoutes({ files, readFile: read, options }).code

describe('generated files', async () => {
	const commonConfig: Options = {
		LINKS: {
			// reference to a hardcoded link
			bluesky: 'https://bsky.app/profile/jyc.dev',

			// reference to link with params!
			bluesky_post: 'https://bsky.app/profile/[did]/post/[post_id]',

			// reference to link with params & search params!
			gravatar: {
				href: 'https://www.gravatar.com/avatar/[str]',
				explicit_search_params: {
					s: { type: 'number', default: 75 },
					d: { type: '"retro" | "identicon"', default: 'identicon' },
				},
			},
		},
		override_params: {
			lang: { type: "'fr' | 'en' | 'hu' | 'at' | string" },
		},
	}

	const commonConfig_variables: Options<KIT_ROUTES_ObjectSymbol> = {
		PAGES: {
			subGroup2: {
				explicit_search_params: {
					first: {
						required: true,
					},
				},
			},
			contract: {
				extra_search_params: 'with',
			},
			site: {
				explicit_search_params: { limit: { type: 'number' } },
				params: {
					// yop: { type: 'number' },
				},
				extra_search_params: 'with',
			},
			site_id: {
				explicit_search_params: {
					limit: { type: 'number' },
					demo: { type: 'string' },
					'da-sh': { type: 'string' },
				},
				params: {
					id: { type: 'string', default: 'Vienna' },
					lang: { type: "'fr' | 'hu' | undefined", default: 'fr' },
				},
			},
			match_id_int: {
				params: {
					id: { type: 'number' },
				},
			},
			site_contract_siteId_contractId: {
				explicit_search_params: { limit: { type: 'number' } },
			},
			spArray: {
				explicit_search_params: { ids: { type: 'number[]', required: true } },
			},
			spArrayComma: {
				explicit_search_params: { ids: { type: 'number[]', required: true, arrayMode: 'join' } },
			},
			anchors: {
				explicit_search_params: {
					// anotherOne: {
					//   type: 'string',
					// },
				},
				hash: {
					type: '"section0" | "section1" | "section2" | "section3"',
					required: true,
				},
			},
			anchors_id: {
				hash: { type: '"section0" | "section1" | "section2" | "section3"', required: true },
			},
		},
		SERVERS: {},
		ACTIONS: {
			default_contract_id: {
				explicit_search_params: {
					limit: { type: 'number' },
				},
			},
			send_site_contract_siteId_contractId: {
				explicit_search_params: {
					extra: { type: "'A' | 'B'", default: 'A' },
				},
			},
		},
	}

	const commonConfig_Path: Options<KIT_ROUTES_ObjectPath> = {
		PAGES: {
			'/subGroup2': commonConfig_variables.PAGES?.subGroup2,
			'/contract': commonConfig_variables.PAGES?.contract,
			'/site': commonConfig_variables.PAGES?.site,
			'/site/[id]': commonConfig_variables.PAGES?.site_id,
			'/match/[id=int]': commonConfig_variables.PAGES?.match_id_int,
			'/site_contract/[siteId]-[contractId]':
				commonConfig_variables.PAGES?.site_contract_siteId_contractId,
			'/anchors': commonConfig_variables.PAGES?.anchors,
			'/anchors/[id]': commonConfig_variables.PAGES?.anchors_id,
		},
		SERVERS: {},
		ACTIONS: {
			'default /contract/[id]': commonConfig_variables.ACTIONS?.default_contract_id,
			'send /site_contract/[siteId]-[contractId]':
				commonConfig_variables.ACTIONS?.send_site_contract_siteId_contractId,
		},
	}

	const commonConfig_Path_PageRouteId: Options<KIT_ROUTES_RoutePathPageRouteId> = {
		PAGES: {
			'/(rootGroup)/subGroup2': commonConfig_variables.PAGES?.subGroup2,
			'/[[lang]]/contract': commonConfig_variables.PAGES?.contract,
			'/[[lang]]/site': commonConfig_variables.PAGES?.site,
			'/[[lang]]/site/[id]': commonConfig_variables.PAGES?.site_id,
			'/[[lang]]/match/[id=int]': commonConfig_variables.PAGES?.match_id_int,
			'/[[lang]]/site_contract/[siteId]-[contractId]':
				commonConfig_variables.PAGES?.site_contract_siteId_contractId,
			'/anchors': commonConfig_variables.PAGES?.anchors,
			'/anchors/[id]': commonConfig_variables.PAGES?.anchors_id,
		},
		SERVERS: {},
		ACTIONS: {
			'default /[[lang]]/contract/[id]': commonConfig_variables.ACTIONS?.default_contract_id,
			'send /[[lang]]/site_contract/[siteId]-[contractId]':
				commonConfig_variables.ACTIONS?.send_site_contract_siteId_contractId,
		},
	}

	const commonConfig_symbol: Options<KIT_ROUTES_RouteSymbol> = {
		PAGES: {
			subGroup2: commonConfig_variables.PAGES?.subGroup2,
			contract: commonConfig_variables.PAGES?.contract,
			site: commonConfig_variables.PAGES?.site,
			site_id: commonConfig_variables.PAGES?.site_id,
			match_id_int: commonConfig_variables.PAGES?.match_id_int,
			site_contract_siteId_contractId: commonConfig_variables.PAGES?.site_contract_siteId_contractId,
			anchors: commonConfig_variables.PAGES?.anchors,
			anchors_id: commonConfig_variables.PAGES?.anchors_id,
		},
		SERVERS: {},
		ACTIONS: {
			'default contract_id': commonConfig_variables.ACTIONS?.default_contract_id,
			'send site_contract_siteId_contractId':
				commonConfig_variables.ACTIONS?.send_site_contract_siteId_contractId,
		},
	}

	const getPathROUTES = (f: string) => {
		return `src/test/ROUTES_${f}.ts`
	}

	const getPathROUTESForImport = (f: string) => {
		return new URL(`../test/ROUTES_${f}.ts`, import.meta.url).href
	}

	const getToRunShortened = (info: any) => {
		return {
			...info,
			pathFile: `${info.pathFile}_shortened`,
			extra: { ...info.extra, format_short: true },
		}
	}

	const runs = [
		{
			pathFile: 'format-object-path',
			format: 'object[path]',
			extra: { ...commonConfig, ...commonConfig_Path },
		},
		{
			pathFile: 'format-object-symbol',
			format: 'object[symbol]',
			extra: { ...commonConfig, ...commonConfig_variables },
		},
		// this is the default
		{
			pathFile: 'format-route-path',
			format: 'route(path)',
			extra: { ...commonConfig, ...commonConfig_Path },
		},
		{
			pathFile: 'format-route-symbol',
			format: 'route(symbol)',
			extra: { ...commonConfig, ...commonConfig_symbol },
		},
		{
			pathFile: 'format-variables',
			format: 'variables',
			extra: { ...commonConfig, ...commonConfig_variables },
		},
		{
			pathFile: 'format-route-and-object-path',
			format: 'route(path) & object[path]',
			extra: { ...commonConfig, ...commonConfig_Path },
		},
		{
			pathFile: 'format-route-and-object-symbol',
			format: 'route(symbol) & object[symbol]',
			extra: { ...commonConfig, ...commonConfig_symbol },
		},
		{
			pathFile: 'format-route-path-page-route-id',
			format: 'route(path)',
			extra: { ...commonConfig, ...commonConfig_Path_PageRouteId, format_page_route_id: true },
		},
	] as const

	// the generated files are imported below, so a drift fails here instead of being rewritten
	for (const toRun of [...runs, ...runs.map(getToRunShortened)]) {
		it(`generate ${toRun.pathFile}`, async () => {
			await expect(
				generate({
					format: toRun.format,
					generated_file_path: getPathROUTES(toRun.pathFile),
					...toRun.extra,
				}),
			).toMatchFileSnapshot(`../test/ROUTES_${toRun.pathFile}.ts`)
		})
	}

	function findObj(kind: string, PAGES: any, SERVERS: any, ACTIONS: any, LINKS: any) {
		return kind === 'PAGES'
			? PAGES
			: kind === 'SERVERS'
				? SERVERS
				: kind === 'ACTIONS'
					? ACTIONS
					: kind === 'LINKS'
						? LINKS
						: undefined
	}

	function fnOrNot(obj: any, key: any, ...params: any[]): string {
		if (obj[key] instanceof Function) {
			const element = (obj as any)[key] as (...args: any[]) => string
			return element(...params)
		} else {
			return obj[key] as string
		}
	}

	// Here is the list of tests... to run :)
	const table = [
		{
			name: 'ROOT, return is not a function',
			kind: 'PAGES',
			results: '/',
			key_path: '/',
			key_path_routeId: '/(rootGroup)',
			key_symbol: '_ROOT',
			params: [],
			params_shortened: [],
		},
		{
			name: 'single param (required)',
			kind: 'PAGES',
			results: '/contract/abc',
			key_path: '/contract/[id]',
			key_path_routeId: '/[[lang]]/contract/[id]',
			key_symbol: 'contract_id',
			params: [{ id: 'abc' }],
			params_shortened: ['abc'],
		},
		{
			name: 'single param (with default)',
			kind: 'PAGES',
			results: '/fr/site/Paris',
			key_path: '/site/[id]',
			key_path_routeId: '/[[lang]]/site/[id]',
			key_symbol: 'site_id',
			params: [{ id: 'Paris' }],
			params_shortened: [{ id: 'Paris' }],
		},
		{
			name: 'only optional',
			kind: 'PAGES',
			results: '/main',
			key_path: '/main',
			key_path_routeId: '/[[lang]]/main',
			key_symbol: 'main',
			params: [],
			params_shortened: [],
		},
		{
			name: 'with search params',
			kind: 'PAGES',
			results: '/contract?yop=hello',
			key_path: '/contract',
			key_path_routeId: '/[[lang]]/contract',
			key_symbol: 'contract',
			params: [{}, { yop: 'hello' }],
			params_shortened: [{}, { yop: 'hello' }],
		},
		{
			name: 'multi params',
			kind: 'PAGES',
			results: '/fr/site_contract/Paris-abc?limit=2',
			key_path: '/site_contract/[siteId]-[contractId]',
			key_path_routeId: '/[[lang]]/site_contract/[siteId]-[contractId]',
			key_symbol: 'site_contract_siteId_contractId',
			params: [{ siteId: 'Paris', contractId: 'abc', limit: 2, lang: 'fr' }],
			params_shortened: [{ siteId: 'Paris', contractId: 'abc', limit: 2, lang: 'fr' }],
		},
		{
			name: 'direct link',
			kind: 'LINKS',
			results: 'https://bsky.app/profile/jyc.dev',
			key_path: 'bluesky',
			key_path_routeId: 'bluesky',
			key_symbol: 'bluesky',
			params: [],
			params_shortened: [],
		},
		{
			name: 'param is encoded',
			kind: 'PAGES',
			results: '/contract/..%2F..%2Fadmin%3Fx%3D1%23',
			key_path: '/contract/[id]',
			key_path_routeId: '/[[lang]]/contract/[id]',
			key_symbol: 'contract_id',
			params: [{ id: '../../admin?x=1#' }],
			params_shortened: ['../../admin?x=1#'],
		},
		{
			name: 'leading optional param stays on the host',
			kind: 'PAGES',
			results: '/%2Fevil.tld/contract',
			key_path: '/contract',
			key_path_routeId: '/[[lang]]/contract',
			key_symbol: 'contract',
			params: [{ lang: '/evil.tld' }],
			params_shortened: [{ lang: '/evil.tld' }],
		},
		{
			name: 'rest param segments are encoded',
			kind: 'PAGES',
			results: '/a/x%20y/b%3Fc/z',
			key_path: '/a/[...rest]/z',
			key_path_routeId: '/a/[...rest]/z',
			key_symbol: 'a_rest_z',
			params: [{ rest: ['x y', 'b?c'] }],
			params_shortened: [['x y', 'b?c']],
		},
		{
			name: 'nested groups',
			kind: 'PAGES',
			results: '/subGroup/user',
			key_path: '/subGroup/user',
			key_path_routeId: '/(rootGroup)/subGroup/(anotherSub)/user',
			key_symbol: 'subGroup_user',
			params: [],
			params_shortened: [],
		},
	] as const

	for (let i = 0; i < table.length; i++) {
		const element = table[i]
		describe(element.name, async () => {
			//
			it('format object[path]', async () => {
				const { PAGES, SERVERS, ACTIONS, LINKS } = await import(
					getPathROUTESForImport(runs[0].pathFile)
				)
				const obj = findObj(element.kind, PAGES, SERVERS, ACTIONS, LINKS)
				expect(fnOrNot(obj, element.key_path, ...element.params), element.name).toBe(element.results)
			})
			// SHORTENED
			it('format object[path] shortened', async () => {
				const { PAGES, SERVERS, ACTIONS, LINKS } = await import(
					getPathROUTESForImport(getToRunShortened(runs[0]).pathFile)
				)
				const obj = findObj(element.kind, PAGES, SERVERS, ACTIONS, LINKS)
				expect(fnOrNot(obj, element.key_path, ...element.params_shortened), element.name).toBe(
					element.results,
				)
			})

			//
			it('format object[symbol]', async () => {
				const { PAGES, SERVERS, ACTIONS, LINKS } = await import(
					getPathROUTESForImport(runs[1].pathFile)
				)
				const obj = findObj(element.kind, PAGES, SERVERS, ACTIONS, LINKS)
				expect(fnOrNot(obj, element.key_symbol, ...element.params), element.name).toBe(element.results)
			})
			// SHORTENED
			it('format object[symbol] shortened', async () => {
				const { PAGES, SERVERS, ACTIONS, LINKS } = await import(
					getPathROUTESForImport(getToRunShortened(runs[1]).pathFile)
				)
				const obj = findObj(element.kind, PAGES, SERVERS, ACTIONS, LINKS)
				expect(fnOrNot(obj, element.key_symbol, ...element.params_shortened), element.name).toBe(
					element.results,
				)
			})

			//
			it('format route(path)', async () => {
				const { route } = await import(getPathROUTESForImport(runs[2].pathFile))
				expect(route(element.key_path, ...element.params), element.name).toBe(element.results)
			})
			// SHORTENED
			it('format route(path) shortened', async () => {
				const { route } = await import(getPathROUTESForImport(getToRunShortened(runs[2]).pathFile))
				expect(route(element.key_path, ...element.params_shortened), element.name).toBe(element.results)
			})

			//
			it('format route(symbol)', async () => {
				const { route } = await import(getPathROUTESForImport(runs[3].pathFile))
				expect(route(element.key_symbol, ...element.params), element.name).toBe(element.results)
			})
			// SHORTENED
			it('format route(symbol) shortened', async () => {
				const { route } = await import(getPathROUTESForImport(getToRunShortened(runs[3]).pathFile))
				expect(route(element.key_symbol, ...element.params_shortened), element.name).toBe(
					element.results,
				)
			})

			//
			it('format route(path) & object[path]', async () => {
				const { route, PAGES, SERVERS, ACTIONS, LINKS } = await import(
					getPathROUTESForImport(runs[5].pathFile)
				)
				// route
				expect(route(element.key_path, ...element.params), element.name).toBe(element.results)
				const obj = findObj(element.kind, PAGES, SERVERS, ACTIONS, LINKS)

				// object
				expect(fnOrNot(obj, element.key_path, ...element.params), element.name).toBe(element.results)
			})
			// SHORTENED
			it('format route(path) & object[path] shortened', async () => {
				const { route, PAGES, SERVERS, ACTIONS, LINKS } = await import(
					getPathROUTESForImport(getToRunShortened(runs[5]).pathFile)
				)
				// route
				expect(route(element.key_path, ...element.params_shortened), element.name).toBe(element.results)
				// object
				const obj = findObj(element.kind, PAGES, SERVERS, ACTIONS, LINKS)
				expect(fnOrNot(obj, element.key_path, ...element.params_shortened), element.name).toBe(
					element.results,
				)
			})

			//
			it('format route(symbol) & object[symbol]', async () => {
				const { route, PAGES, SERVERS, ACTIONS, LINKS } = await import(
					getPathROUTESForImport(runs[6].pathFile)
				)
				// route
				expect(route(element.key_symbol, ...element.params), element.name).toBe(element.results)
				const obj = findObj(element.kind, PAGES, SERVERS, ACTIONS, LINKS)

				// object
				expect(fnOrNot(obj, element.key_symbol, ...element.params), element.name).toBe(element.results)
			})
			// SHORTENED
			it('format route(symbol) & object[symbol] shortened', async () => {
				const { route, PAGES, SERVERS, ACTIONS, LINKS } = await import(
					getPathROUTESForImport(getToRunShortened(runs[6]).pathFile)
				)
				// route
				expect(route(element.key_symbol, ...element.params_shortened), element.name).toBe(
					element.results,
				)

				// object
				const obj = findObj(element.kind, PAGES, SERVERS, ACTIONS, LINKS)
				expect(fnOrNot(obj, element.key_symbol, ...element.params_shortened), element.name).toBe(
					element.results,
				)
			})

			//
			it('format route(path) & route_id', async () => {
				const { route } = await import(getPathROUTESForImport(runs[7].pathFile))
				expect(route(element.key_path_routeId, ...element.params), element.name).toBe(element.results)
			})
			// SHORTENED
			it('format route(path) & route_id shortened', async () => {
				const { route } = await import(getPathROUTESForImport(getToRunShortened(runs[7]).pathFile))
				expect(route(element.key_path_routeId, ...element.params_shortened), element.name).toBe(
					element.results,
				)
			})

			// VARIABLES && SHORTENED
			it('format variables', async () => {
				const vars___not = await import(getPathROUTESForImport(runs[4].pathFile))
				const vars_short = await import(getPathROUTESForImport(getToRunShortened(runs[4]).pathFile))

				if (element.name === 'ROOT, return is not a function') {
					expect(vars___not.PAGE__ROOT, element.name).toBe(element.results)
					expect(vars_short.PAGE__ROOT, element.name).toBe(element.results)
				}
				//
				else if (element.name === 'single param (required)') {
					expect(vars___not.PAGE_contract_id({ id: 'abc' }), element.name).toBe(element.results)
					expect(vars_short.PAGE_contract_id('abc'), element.name).toBe(element.results)
				}
				//
				else if (element.name === 'single param (with default)') {
					expect(vars___not.PAGE_site_id({ id: 'Paris' }), element.name).toBe(element.results)
					expect(vars_short.PAGE_site_id({ id: 'Paris' }), element.name).toBe(element.results)
				}
				//
				else if (element.name === 'only optional') {
					expect(vars___not.PAGE_main(), element.name).toBe(element.results)
					expect(vars_short.PAGE_main(), element.name).toBe(element.results)
				}
				//
				else if (element.name === 'with search params') {
					expect(vars___not.PAGE_contract({}, { yop: 'hello' }), element.name).toBe(element.results)
					expect(vars_short.PAGE_contract({}, { yop: 'hello' }), element.name).toBe(element.results)
				}
				//
				else if (element.name === 'direct link') {
					expect(vars___not.LINK_bluesky, element.name).toBe(element.results)
					expect(vars_short.LINK_bluesky, element.name).toBe(element.results)
				}
				//
				else if (element.name === 'multi params') {
					expect(vars___not.PAGE_site_contract_siteId_contractId(...element.params), element.name).toBe(
						element.results,
					)
					expect(
						vars_short.PAGE_site_contract_siteId_contractId(...element.params_shortened),
						element.name,
					).toBe(element.results)
				}
				//
				else if (element.name === 'nested groups') {
					expect(vars___not.PAGE_subGroup_user, element.name).toBe(element.results)
					expect(vars_short.PAGE_subGroup_user, element.name).toBe(element.results)
				}
				//
				else if (
					element.name === 'param is encoded' ||
					element.name === 'leading optional param stays on the host' ||
					element.name === 'rest param segments are encoded'
				) {
					const name = `PAGE_${element.key_symbol}`
					expect(vars___not[name](...element.params), element.name).toBe(element.results)
					expect(vars_short[name](...element.params_shortened), element.name).toBe(element.results)
				}
				//
				else {
					expect('We should never be here').toBe(
						'as all cases "variables" should be covered. Add an else if if you add a test',
					)
				}
			})
		})
	}

	it('run writes the generated file, then post_update_run', async () => {
		const options: Options = {
			generated_file_path: 'src/test/ROUTES_post-update.ts',
			post_update_run: 'echo done',
		}
		await run(false, options)

		expect(read(options.generated_file_path!)).toBe(generate(options))
	})

	it('with path base', async () => {
		const generated_file_path = 'src/test/ROUTES_base.ts'
		const content = generate({ generated_file_path, path_base: true })
		await expect(content).toMatchFileSnapshot('../test/ROUTES_base.ts')

		expect(content.includes('import { resolve } from')).toBe(true)
		expect(content.includes('const base = ')).toBe(true)
		expect(content.includes('$app/paths')).toBe(true)
		expect(content.includes('${base}')).toBe(true)
	})

	it('with router hash', async () => {
		const generated_file_path = 'src/test/ROUTES_hash.ts'
		const content = generate({ generated_file_path, router_type: 'hash' })
		await expect(content).toMatchFileSnapshot('../test/ROUTES_hash.ts')

		expect(content.includes('#/')).toBe(true)
	})
})
