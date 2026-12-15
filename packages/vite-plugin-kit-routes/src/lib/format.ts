export const format = (margin: { left?: number; top?: number; bottom?: number }, str: string) => {
	const m = {
		left: margin.left ?? 2,
		top: margin.top ?? 0,
		bottom: margin.bottom ?? 1,
	}

	if (str === '') return ''

	const strWithSpace = str
		.split('\n')
		.map((c) => `${Array(m.left).fill(' ').join('')}${c}`)
		.join('\n')

	return (
		`${Array(m.top).fill('\n').join('')}` +
		`${strWithSpace}` +
		`${Array(m.bottom).fill('\n').join('')}`
	)
}

export const appendSp = `type ParamValue = string | number | boolean | null | undefined

/**
 * Append search params to a string
 */
export const appendSp = (
  sp?: Record<string, ParamValue | ParamValue[]>,
  prefix: '?' | '&' = '?',
) => {
  if (sp === undefined) return ''

  const params = new URLSearchParams()
  const append = (n: string, v: ParamValue) => {
    if (v !== undefined) {
      params.append(n, String(v))
    }
  }

  let anchor = ''
  for (const [name, val] of Object.entries(sp)) {
    if (name === '__KIT_ROUTES_ANCHOR__' && val !== undefined) {
      anchor = \`#\${val}\`
      continue
    }
    if (Array.isArray(val)) {
      for (const v of val) {
        append(name, v)
      }
    } else {
      append(name, val)
    }
  }

  const formatted = params.toString()
  if (formatted || anchor) {
    return \`\${prefix}\${formatted}\${anchor}\`.replace('?#', '#')
  }
  return ''
}

/**
 * Encode a path param, so a \`/\` or \`?\` in a value can't change the url
 */
export const encodeParam = (v: unknown) => encodeURIComponent(String(v))

/**
 * get the current search params
 * 
 * Could be use like this:
 * \`\`\`
 * route("/cities", { page: 2 }, { ...currentSP() })
 * \`\`\`
 */ 
export const currentSp = () => {
  const params = new URLSearchParams(window.location.search)
  const record: Record<string, string> = {}
  for (const [key, value] of params.entries()) {
    record[key] = value
  }
  return record
}`

// split so svelte-package does not rewrite it to a relative path
export const hashLib = ['#', 'lib'].join('')

export const oneLeadingSlash = `/**
 * An empty leading param would give \`//host/...\`, a protocol-relative URL
 */
const REGEX_LEADING_SLASHES = /^\\/{2,}/
const oneLeadingSlash = (url: string) => url.replace(REGEX_LEADING_SLASHES, '/')`

export const routeFn = `/* type helpers for route function */
type NonFunctionKeys<T> = { [K in keyof T]: T[K] extends Function ? never : K }[keyof T]
type FunctionKeys<T> = { [K in keyof T]: T[K] extends Function ? K : never }[keyof T]
type FunctionParams<T> = T extends (...args: infer P) => any ? P : never

const AllObjs = { ...PAGES, ...ACTIONS, ...SERVERS, ...LINKS }
type AllTypes = typeof AllObjs

export type Routes = keyof AllTypes extends \`\${string}/\${infer Route}\` ? \`/\${Route}\` : keyof AllTypes
export const routes = [
	...new Set(Object.keys(AllObjs).map((route) => /^\\/.*|[^ ]?\\/.*$/.exec(route)?.[0] ?? route)),
] as Routes[]

/**
 * To be used like this: 
 * \`\`\`ts
 * import { route } from '${hashLib}/ROUTES.js'
 * 
 * route('site_id', { id: 1 })
 * \`\`\`
 */
export function route<T extends FunctionKeys<AllTypes>>(key: T, ...params: FunctionParams<AllTypes[T]>): string
export function route<T extends NonFunctionKeys<AllTypes>>(key: T): string
export function route<T extends keyof AllTypes>(key: T, ...params: any[]): string {
  if (AllObjs[key] as any instanceof Function) {
    const element = (AllObjs as any)[key] as (...args: any[]) => string
    return element(...params)
  } else {
    return AllObjs[key] as string
  }
}`

export const paramType = `/* type helpers param & predicate */
type ExtractFnPredicate<T> = T extends (param: any) => param is infer U ? U : never;
type ExtractParamType<T extends (param: any) => any> = ExtractFnPredicate<T> extends never ? Parameters<T>[0] : ExtractFnPredicate<T>`
