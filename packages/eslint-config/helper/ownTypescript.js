import module, { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

/**
 * The Svelte plugin and parser load `typescript` from the linted project first.
 * TypeScript 7 has no compiler API there: they crash, so give them our TypeScript 6.
 */
export const useOwnTypescript = () => {
	const own = new Map(
		['typescript', 'typescript/package.json'].map((id) => [id, require.resolve(id)]),
	)
	// Node 22.15+
	module.registerHooks?.({
		resolve: (specifier, context, nextResolve) =>
			nextResolve(own.get(specifier) ?? specifier, context),
	})
}
