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
})
