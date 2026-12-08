export type OptionsByPath<T> = Array<[string | RegExp, T]>
export type OptionsByStringPath<T> = Array<[string, T]>

/** `/api` covers `/api` and `/api/x`, never `/api-admin`. */
export function isUnderPath(pathname: string, path: string): boolean {
	return pathname === path || pathname.startsWith(path.endsWith('/') ? path : `${path}/`)
}

export function getMatchingOptionForURL<T>(url: URL, options: OptionsByPath<T>): T | undefined {
	return options.find(([path]) =>
		typeof path === 'string' ? isUnderPath(url.pathname, path) : path.test(url.pathname),
	)?.[1]
}
