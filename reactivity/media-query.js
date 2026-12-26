import { on } from '../events/index.js';
import { ReactiveValue } from './reactive-value.js';

const parenthesis_regex = /\(.+\)/;

const non_parenthesized_keywords = new Set(['all', 'print', 'screen', 'and', 'or', 'not', 'only']);

export class MediaQuery extends ReactiveValue {
	/**
	 * @param {string} query A media query string
	 * @param {boolean} [fallback] Fallback value for the server
	 */
	constructor(query, fallback) {
		let final_query =
			parenthesis_regex.test(query) ||
			// we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
			query.split(/[\s,]+/).some((keyword) => non_parenthesized_keywords.has(keyword.trim()))
				? query
				: `(${query})`;
		// Custom renderers can run where there's no `window` (e.g. Node with the `svelte-custom-renderer`
		// condition, which resolves to this module). Behave like on the server in that case, so that
		// e.g. importing `svelte/motion` (which creates `prefersReducedMotion` eagerly) doesn't throw
		const q = typeof window !== 'undefined' ? window.matchMedia(final_query) : null;
		super(
			() => (q === null ? (fallback ?? false) : q.matches),
			(update) => {
				if (q !== null) return on(q, 'change', update);
			}
		);
	}
}
