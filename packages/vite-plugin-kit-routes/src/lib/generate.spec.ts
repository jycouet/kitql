import path from 'node:path'
import { transformWithOxc } from 'vite'
import { describe, expect, it } from 'vitest'

import { generateRoutes, type Options } from './plugin.ts'

const noFiles = () => undefined

const gen = (paths: string[], options: Options = {}, sources: Record<string, string> = {}) =>
	generateRoutes({
		files: paths.map((p) => `${p.slice(1)}${p === '/' ? '' : '/'}+page.svelte`),
		readFile: (p) => sources[p],
		options: { format: 'object[path]', ...options },
	})

const load = async (paths: string[]): Promise<Record<string, any>> => {
	const { code } = await transformWithOxc(gen(paths).code, 'ROUTES.ts')
	return import(`data:text/javascript,${encodeURIComponent(code)}`)
}

describe('generateRoutes', () => {
	it('builds PAGES from an in-memory route list', () => {
		const { code } = generateRoutes({
			files: ['+page.svelte', 'contract/[id]/+page.svelte'],
			readFile: noFiles,
			options: {},
		})
		expect(code).toContain('"/": `/`,')
		expect(code).toContain('"/contract/[id]": (params: { id: (string | number) }) => {')
		expect(code).toContain("return `/contract/${encodeParam(params['id'])}`")
	})

	it('reads server methods through readFile', () => {
		const sources: Record<string, string> = {
			'src/routes/in-memory/+server.ts': 'export const GET = () => {}\nexport function POST() {}',
		}
		const { code } = generateRoutes({
			files: ['in-memory/+server.ts'],
			readFile: (p) => sources[p],
			options: {},
		})
		expect(code).toContain('"GET /in-memory": `/in-memory`')
		expect(code).toContain('"POST /in-memory": `/in-memory`')
	})

	it('reads form actions through readFile', () => {
		const sources: Record<string, string> = {
			'src/routes/form/+page.server.ts': 'export const actions = { save: async () => {} }',
		}
		const { code } = generateRoutes({
			files: ['form/+page.svelte', 'form/+page.server.ts'],
			readFile: (p) => sources[p],
			options: {},
		})
		expect(code).toContain('"save /form": `/form?/save`')
	})

	it('gives the same code for Windows separators', () => {
		const files = [
			'+page.svelte',
			'(app)/contract/[id]/+page.svelte',
			'(app)/contract/[id]/+page.server.ts',
			'api/[...rest]/+server.ts',
		]
		const sources: Record<string, string> = {
			'src/routes/(app)/contract/[id]/+page.server.ts':
				'export const actions = { save: async () => {} }',
			'src/routes/api/[...rest]/+server.ts': 'export const GET = () => {}',
		}
		const generate = (list: string[]) =>
			generateRoutes({ files: list, readFile: (p) => sources[p], options: {} }).code
		const win = files.map((f) => path.win32.join(...f.split('/')))

		expect(win[1]).toBe('(app)\\contract\\[id]\\+page.svelte')
		expect(generate(win)).toBe(generate(files))
		expect(generate(win)).toContain('"save /contract/[id]"')
		expect(generate(win)).toContain('"GET /api/[...rest]"')
	})

	it('reads server files under a custom routes_path', () => {
		const sources: Record<string, string> = {
			'src/app-routes/api/+server.ts': 'export const GET = () => {}',
			'src/app-routes/form/+page.server.ts': 'export const actions = { save: async () => {} }',
		}
		const { code } = generateRoutes({
			files: ['api/+server.ts', 'form/+page.svelte', 'form/+page.server.ts'],
			readFile: (p) => sources[p],
			options: { routes_path: 'src/app-routes' },
		})
		expect(code).toContain('"GET /api": `/api`')
		expect(code).toContain('"save /form": `/form?/save`')
	})

	it('returns option problems as diagnostics, still generating the code', () => {
		const { code, diagnostics } = generateRoutes({
			files: ['site/[id]/+page.svelte'],
			readFile: noFiles,
			options: {
				PAGES: {
					'/nope': {},
					'/site/[id]': { params: { other: { type: 'string' } } },
				},
			},
		})
		expect(code).toContain('"/site/[id]"')
		expect(diagnostics.map((d) => d.level)).toEqual(['error', 'error'])
		expect(diagnostics[0].message).toContain('PAGES.')
		expect(diagnostics[0].message).toContain('/nope')
		expect(diagnostics[0].message).toContain("as this path doesn't exist!")
		expect(diagnostics[1].message).toContain('other')
		expect(diagnostics[1].message).toContain("as this param doesn't exist!")
	})
})

describe('params from the path', () => {
	it('one param', () => {
		expect(gen(['/site/[id]']).code).toContain('"/site/[id]": (params: { id: (string | number) })')
	})

	it('two params', () => {
		expect(gen(['/site/[param]/[id]']).code).toContain(
			'"/site/[param]/[id]": (params: { param: (string | number), id: (string | number) })',
		)
	})

	it('params around a group', () => {
		expect(gen(['/[param]site/[yop](group)/[id]']).code).toContain(
			'(params: { param: (string | number), yop: (string | number), id: (string | number) })',
		)
	})

	it('optional param', () => {
		expect(gen(['/lang/[[lang]]']).code).toContain('"/lang": (params?: { lang?: (string | number) })')
	})

	it('matcher without a params file', () => {
		const { code } = gen(['/[tmp=ab]'])
		expect(code).toContain("tmp: (ExtractParamType<typeof import('../params/ab.ts').match>)")
		expect(code).toContain('type ExtractParamType')
	})

	it('matcher import is relative to generated_file_path', () => {
		const { code } = gen(['/[tmp=ab]'], {
			path_params: 'src/my/custom/path',
			generated_file_path: './src/lib/dep/routes.ts',
		})
		expect(code).toContain("import('../../my/custom/path/ab.ts').match")
	})

	it('Kit 3 single params file', () => {
		const { code } = gen(
			['/[tmp=ab]'],
			{ path_params: 'src/test/params' },
			{
				'src/test/params.ts': 'export const params = { ab: (p: string) => p }',
			},
		)
		expect(code).toContain(
			"tmp: (import('@sveltejs/kit/params').MatcherParam<(typeof import('../test/params.ts').params)['ab']>)",
		)
		expect(code).not.toContain('type ExtractParamType')
	})

	it('Kit 3 params entry next to a helper file named like a matcher', () => {
		const { code } = gen(
			['/[tmp=ab]'],
			{ path_params: 'src/test/params_helper' },
			{
				'src/test/params_helper/ab.ts': 'export const toAb = (p: string) => p',
				'src/test/params_helper/index.ts':
					"import { toAb } from './ab.ts'\nexport const params = { ab: toAb }",
			},
		)
		expect(code).toContain(
			"MatcherParam<(typeof import('../test/params_helper/index.ts').params)['ab']>",
		)
	})

	it('Kit 3 matcher read through readFile', () => {
		const { code } = generateRoutes({
			files: ['item/[id=slug]/+page.svelte'],
			readFile: (p) =>
				p === 'src/params.ts' ? 'export const params = defineParams({ slug })' : undefined,
			options: {},
		})
		expect(code).toContain(
			"id: (import('@sveltejs/kit/params').MatcherParam<(typeof import('../params.ts').params)['slug']>)",
		)
	})
})

describe('keys', () => {
	it.each([
		['object[path]', '/[param]site/[yop](group)/[id]', '"/[param]site/[yop]/[id]"'],
		['object[symbol]', '/[param]site/[yop](group)/[id]', '"param_site_yop_id"'],
		['object[path]', '/(group)/test', '"/test"'],
		['object[symbol]', '/(group)/test', '"test"'],
		['object[path]', '/(rootGroup)/subGroup/(anotherSub)/user', '"/subGroup/user"'],
		['object[path]', '/', '"/"'],
	] as const)('%s %s -> %s', (format, path, key) => {
		expect(gen([path], { format }).code).toContain(`  ${key}: `)
	})
})

describe('special characters in a folder name', () => {
	it.each([
		['3f', '/a%3Fb'],
		['23', '/a%23b'],
		['25', '/a%25b'],
		['2f', '/a%2Fb'],
		['5c', '/a%5Cb'],
		['60', '/a%60b'],
		['24', '/a$b'],
		['3a', '/a:b'],
	])('[x+%s] -> %s', async (hex, url) => {
		const { PAGES } = await load([`/a[x+${hex}]b`])
		expect(PAGES[`/a[x+${hex}]b`]).toBe(url)
	})
})

it.each(['', 0, false])('search param default %j', async (value) => {
	const { code } = gen(['/s'], {
		PAGES: { '/s': { explicit_search_params: { q: { type: 'string', default: value as any } } } },
	})
	expect(code).toContain(`params['q'] = params['q'] ?? ${JSON.stringify(value)};`)
})

describe('optional params', () => {
	it('types the optional param', () => {
		const { code } = gen(['/[[lang]]', '/[[lang]]/about', '/prefix-[[lang]]/about'])
		expect(code).toContain('"/": (params?: { lang?: (string | number) })')
		expect(code).toContain('"/about": (params?: { lang?: (string | number) })')
		expect(code).toContain('"/prefix-/about": (params?: { lang?: (string | number) })')
	})

	it('only optional', async () => {
		const { PAGES } = await load(['/[[lang]]'])
		expect(PAGES['/']()).toBe('/')
		expect(PAGES['/']({ lang: 'fr' })).toBe('/fr')
	})

	it('optional first', async () => {
		const { PAGES } = await load(['/[[lang]]/about'])
		expect(PAGES['/about']()).toBe('/about')
		expect(PAGES['/about']({ lang: 'fr' })).toBe('/fr/about')
	})

	it('keeps 0, a real value', async () => {
		const { PAGES } = await load(['/[[page]]', '/list/[[page]]'])
		expect(PAGES['/']({ page: 0 })).toBe('/0')
		expect(PAGES['/list']({ page: 0 })).toBe('/list/0')
		expect(PAGES['/list']({ page: '' })).toBe('/list')
	})

	it('optional not at the start of a segment', async () => {
		const { PAGES } = await load(['/prefix-[[lang]]/about'])
		expect(PAGES['/prefix-/about']()).toBe('/prefix-/about')
		expect(PAGES['/prefix-/about']({ lang: 'fr' })).toBe('/prefix-fr/about')
	})

	it('options keyed with another format are not applied', () => {
		const { code, diagnostics } = gen(['/subscriptions/[snapshot]/[id]'], {
			format: 'route(path)',
			PAGES: {
				subscriptions_snapshot_id: {
					explicit_search_params: { limit: { type: 'number' } },
					params: {
						snapshot: { type: 'string', default: 'snapshot' },
						id: { type: 'string', default: 'id' },
					},
				},
			},
		})
		expect(code).toContain(
			'"/subscriptions/[snapshot]/[id]": (params: { snapshot: (string | number), id: (string | number) })',
		)
		expect(code).toContain(
			"return `/subscriptions/${encodeParam(params['snapshot'])}/${encodeParam(params['id'])}`",
		)
		expect(diagnostics[0].message).toContain('subscriptions_snapshot_id')
	})
})

describe('generated path never starts with //', () => {
	it('uses one module-scope regex', () => {
		const { code } = gen(['/[a]/[b]', '/[...rest]', '/[[lang]]/[id]/x'])
		expect(code.split('/^\\/{2,}/').length - 1).toBe(1)
		expect(code).toContain('const REGEX_LEADING_SLASHES = /^\\/{2,}/')
		expect(code.split('oneLeadingSlash(`').length - 1).toBe(3)
	})

	it.each([
		'route(path)',
		'route(symbol)',
		'object[symbol]',
		'variables',
		'route(path) & object[path]',
		'route(symbol) & object[symbol]',
	] as const)('helper is emitted once and runs with format %s', async (format) => {
		const { code } = gen(['/[a]/[b]', '/[...rest]'], { format })
		expect(code.split('const REGEX_LEADING_SLASHES').length - 1).toBe(1)
		const { code: js } = await transformWithOxc(code, 'ROUTES.ts')
		const mod = await import(`data:text/javascript,${encodeURIComponent(js)}`)
		const fn = mod.route
			? (p: object) => mod.route(format.includes('symbol') ? 'a_b' : '/[a]/[b]', p)
			: mod.PAGES
				? mod.PAGES.a_b
				: mod.PAGE_a_b
		expect(fn({ a: '', b: 'evil.tld' })).toBe('/evil.tld')
	})

	it('no helper when no route starts with a param', () => {
		const { code } = gen(['/site/[id]'])
		expect(code).not.toContain('REGEX_LEADING_SLASHES')
		expect(code).not.toContain('oneLeadingSlash')
	})

	it('empty leading required param', async () => {
		const { PAGES } = await load(['/[a]/[b]'])
		expect(PAGES['/[a]/[b]']({ a: '', b: 'evil.tld' })).toBe('/evil.tld')
	})

	it('empty leading rest segment', async () => {
		const { PAGES } = await load(['/[...rest]'])
		expect(PAGES['/[...rest]']({ rest: ['', 'evil.tld'] })).toBe('/evil.tld')
	})

	it('after a dropped optional', async () => {
		const { PAGES } = await load(['/[[lang]]/[id]/x'])
		expect(PAGES['/[id]/x']({ id: '' })).toBe('/x')
	})
})
