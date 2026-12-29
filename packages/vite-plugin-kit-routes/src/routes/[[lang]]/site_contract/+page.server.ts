import type { RequestEvent } from './$types.js'

export const actions = {
	noSatisfies: async (data: RequestEvent) => {
		console.info(`noSatisfies`)

		return {
			body: {
				message: `Yes, you sent me (${data.params.lang}! ✨ Thank you!`,
			},
		}
	},
}
