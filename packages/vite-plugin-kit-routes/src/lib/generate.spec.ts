import { describe, expect, it } from 'vitest'

import { generateRoutes } from './plugin.ts'

const noFiles = () => undefined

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

	it('reads Kit 3 param matchers through readFile', () => {
		const sources: Record<string, string> = {
			'src/params.ts': 'export const params = defineParams({ slug })',
		}
		const { code } = generateRoutes({
			files: ['item/[id=slug]/+page.svelte'],
			readFile: (p) => sources[p],
			options: {},
		})
		expect(code).toContain(
			"id: (import('@sveltejs/kit/params').MatcherParam<(typeof import('../params.ts').params)['slug']>)",
		)
	})
})
