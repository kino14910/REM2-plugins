import { createContext as e } from "svelte";
// src/player-store.ts
function t(e) {
	return { subscribe: e.subscribe.bind(e) };
}
var [n, r] = e();
export { n, r, t };
