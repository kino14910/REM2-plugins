import { r as e } from "./chunks/rolldown-runtime-QGRDbDUS.js";
import { n as t, r as n, t as r } from "./chunks/player-state-CX1_VBPx.js";
import { a as i, t as a } from "./chunks/APEv2Parser-0oNEzuqY.js";
import { R as o, V as s, a as c, d as l, i as u, m as d, o as f, s as p, z as m } from "./chunks/BasicParser-B-KlIGBy.js";
import { r as h } from "./chunks/ID3v1Parser-DHe_uPrj.js";
import { a as g, i as _, n as v, o as y, r as b, t as x } from "./chunks/MetadataCollector-B_wYpGo2.js";
import { t as S } from "./chunks/type-CdQgorgz.js";
import "svelte/internal/disclose-version";
import * as C from "svelte/internal/client";
import { createContext as w, flushSync as T, getAllContexts as E, getContext as D, hasContext as O, mount as k, onDestroy as A, onMount as j, setContext as M, tick as ee, unmount as N, untrack as P } from "svelte";
import { SvelteMap as te, createSubscriber as ne } from "svelte/reactivity";
import { writable as re } from "svelte/store";
// src/Icon.svelte
var ie = C.from_svg("<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><path></path></svg>");
function F(e, t) {
	let n = {
		play: "M8,17.18V6.82Q8,6.4 8.3,6.11Q8.6,5.82 9,5.82q0.13,0 0.26,0.04T9.53,5.97l8.15,5.18q0.23,0.15 0.34,0.38q0.11,0.23 0.11,0.48t-0.11,0.47t-0.34,0.38L9.53,18.02Q9.4,18.1 9.26,18.14Q9.13,18.18 9,18.18q-0.4,0-0.7-0.29T8,17.18ZM10,12Zm0,3.35L15.25,12L10,8.65v6.7Z",
		pause: "M15,19q-0.82,0-1.41-0.59T13,17V7q0-0.82 0.59-1.41T15,5h2q0.82,0 1.41,0.59Q19,6.18 19,7V17q0,0.82-0.59,1.41T17,19H15ZM7,19q-0.82,0-1.41-0.59T5,17V7Q5,6.18 5.59,5.59T7,5H9q0.83,0 1.41,0.59Q11,6.18 11,7V17q0,0.82-0.59,1.41T9,19H7Zm8-2h2V7H15V17ZM7,17H9V7H7V17ZM7,7V17V7Zm8,0V17V7Z",
		previous: "M5.5,17V7q0-0.43 0.29-0.71T6.5,6T7.21,6.29T7.5,7V17q0,0.43-0.29,0.71T6.5,18q-0.42,0-0.71-0.29Q5.5,17.43 5.5,17Zm11.45-0.02l-6.2-4.15q-0.22-0.15-0.34-0.36T10.3,12t0.11-0.46t0.34-0.36l6.2-4.15q0.13-0.1 0.28-0.13q0.15-0.02 0.27-0.02q0.4,0 0.7,0.27q0.3,0.28 0.3,0.73v8.25q0,0.45-0.3,0.73t-0.7,0.27q-0.13,0-0.27-0.02t-0.28-0.13ZM16.5,12Zm0,2.25V9.75L13.1,12l3.4,2.25Z",
		next: "M16.5,17V7q0-0.43 0.29-0.71T17.5,6t0.71,0.29T18.5,7V17q0,0.43-0.29,0.71T17.5,18t-0.71-0.29Q16.5,17.43 16.5,17Zm-11-0.88V7.88q0-0.45 0.3-0.73Q6.1,6.88 6.5,6.88q0.13,0 0.28,0.02Q6.93,6.93 7.05,7.02l6.2,4.15q0.23,0.15 0.34,0.36T13.7,12t-0.11,0.46q-0.11,0.21-0.34,0.36l-6.2,4.15q-0.13,0.1-0.28,0.13T6.5,17.13q-0.4,0-0.7-0.27T5.5,16.13ZM7.5,12Zm0,2.25L10.9,12L7.5,9.75v4.5Z",
		lyrics: "M7,14H9q0.43,0 0.71-0.29Q10,13.43 10,13T9.71,12.29T9,12H7q-0.42,0-0.71,0.29T6,13t0.29,0.71T7,14Zm12-2q-1.25,0-2.13-0.88T16,9t0.88-2.13T19,6q0.28,0 0.53,0.05T20,6.18V2q0-0.43 0.29-0.71T21,1h2q0.43,0 0.71,0.29T24,2q0,0.42-0.29,0.71T23,3H22V9q0,1.25-0.88,2.13T19,12ZM7,11h5q0.43,0 0.71-0.29Q13,10.43 13,10q0-0.43-0.29-0.71T12,9H7Q6.58,9 6.29,9.29T6,10t0.29,0.71T7,11ZM7,8h5q0.43,0 0.71-0.29Q13,7.43 13,7T12.71,6.29T12,6H7Q6.58,6 6.29,6.29T6,7T6.29,7.71T7,8Zm8,10H6L3.7,20.3q-0.15,0.15-0.33,0.22T3,20.6q-0.4,0-0.7-0.29T2,19.58V4Q2,3.17 2.59,2.59T4,2H15q0.83,0 1.41,0.59T17,4V4.42Q16.4,4.7 15.9,5.1T15,6V4H4V17.18L5.18,16H15V12q0.4,0.5 0.9,0.9T17,13.58V16q0,0.82-0.59,1.41T15,18ZM4,16V4V6Q4,6.63 4,7.39T4,9t0,1.61Q4,11.38 4,12v4Z",
		volumeUp: "M19,11.98q0-2.08-1.1-3.79q-1.1-1.71-2.95-2.56Q14.58,5.45 14.4,5.09T14.35,4.35q0.15-0.4 0.54-0.57t0.79,0q2.43,1.07 3.88,3.29Q21,9.27 21,11.98t-1.45,4.91t-3.88,3.29q-0.4,0.18-0.79,0T14.35,19.6q-0.13-0.38 0.05-0.74t0.55-0.54q1.85-0.85 2.95-2.56T19,11.98ZM7,15H4q-0.42,0-0.71-0.29T3,14V10Q3,9.57 3.29,9.29T4,9H7l3.3-3.3q0.47-0.48 1.09-0.21T12,6.43V17.58q0,0.68-0.61,0.94T10.3,18.3L7,15Zm9.5-3q0,1.05-0.47,1.99t-1.25,1.54q-0.25,0.15-0.51,0.01T14,15.1V8.85q0-0.3 0.26-0.44q0.26-0.14 0.51,0.01Q15.55,9.05 16.03,10t0.47,2ZM10,8.85L7.85,11H5v2H7.85L10,15.15V8.85ZM7.5,12Z",
		volumeDown: "M9,15H6q-0.42,0-0.71-0.29T5,14V10Q5,9.57 5.29,9.29T6,9H9l3.3-3.3q0.47-0.48 1.09-0.21T14,6.43V17.58q0,0.68-0.61,0.94T12.3,18.3L9,15Zm9.5-3q0,1.05-0.47,1.99t-1.25,1.54q-0.25,0.15-0.51,0.01T16,15.1V8.85q0-0.3 0.26-0.44q0.26-0.14 0.51,0.01Q17.55,9.05 18.03,10t0.47,2ZM12,8.85L9.85,11H7v2H9.85L12,15.15V8.85ZM9.5,12Z",
		volumeOff: "M16.78,19.58q-0.28,0.18-0.55,0.32t-0.58,0.28q-0.38,0.18-0.76,0T14.35,19.6q-0.15-0.38 0.04-0.74t0.56-0.54q0.1-0.05 0.19-0.1t0.19-0.1L12,14.8v2.78q0,0.68-0.61,0.94T10.3,18.3L7,15H4q-0.42,0-0.71-0.29T3,14V10Q3,9.57 3.29,9.29T4,9H6.2L2.1,4.9Q1.83,4.63 1.83,4.2T2.1,3.5Q2.38,3.22 2.8,3.22T3.5,3.5l17,17q0.28,0.27 0.28,0.7T20.5,21.9q-0.27,0.28-0.7,0.28T19.1,21.9l-2.32-2.32ZM19,11.98q0-2.08-1.1-3.79q-1.1-1.71-2.95-2.56Q14.58,5.45 14.4,5.09T14.35,4.35q0.15-0.4 0.54-0.57t0.79,0q2.43,1.07 3.88,3.28T21,11.98q0,0.82-0.15,1.64t-0.43,1.56q-0.2,0.55-0.61,0.69t-0.76,0.01t-0.56-0.45t-0.01-0.75q0.27-0.65 0.4-1.31T19,11.98ZM14.78,8.42Q15.6,8.95 16.05,10t0.45,2q0,0.13 0,0.25T16.48,12.5q-0.05,0.32-0.35,0.42t-0.55-0.15L14.3,11.5q-0.15-0.15-0.22-0.34T14,10.77V8.85q0-0.3 0.26-0.44q0.26-0.14 0.51,0.01ZM9.75,6.95Q9.6,6.8 9.6,6.6T9.75,6.25L10.3,5.7q0.47-0.48 1.09-0.21T12,6.43V8q0,0.35-0.3,0.47T11.15,8.35l-1.4-1.4ZM10,15.15V12.8L8.2,11H5v2H7.85L10,15.15ZM9.1,11.9Z",
		folder: "M4,20q-0.82,0-1.41-0.59T2,18V6Q2,5.18 2.59,4.59T4,4H9.18q0.4,0 0.76,0.15t0.64,0.43L12,6h8q0.83,0 1.41,0.59Q22,7.18 22,8V18q0,0.82-0.59,1.41T20,20H4Zm0-2H20V8H11.18l-2-2H4V18Zm0,0V6V8V18Z",
		plus: "M11,13H5v-2h6V5h2v6h6v2h-6v6h-2Z",
		close: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",
		search: "M15.5,14h-0.79l-0.28-0.27C15.41,12.59 16,11.11 16,9.5C16,5.91 13.09,3 9.5,3S3,5.91 3,9.5S5.91,16 9.5,16c1.61,0 3.09,-0.59 4.23,-1.57l0.27,0.28v0.79l5,4.99L20.49,19L15.5,14ZM9.5,14C7.01,14 5,11.99 5,9.5S7.01,5 9.5,5S14,7.01 14,9.5S11.99,14 9.5,14Z",
		queue: "M16,20q-1.25,0-2.13-0.88T13,17t0.88-2.13T16,14q0.28,0 0.53,0.04T17,14.2V7q0-0.43 0.29-0.71T18,6h3q0.43,0 0.71,0.29T22,7T21.71,7.71T21,8H19v9q0,1.25-0.88,2.13T16,20ZM4,16q-0.42,0-0.71-0.29T3,15t0.29-0.71T4,14h6q0.43,0 0.71,0.29T11,15t-0.29,0.71T10,16H4Zm0-4q-0.42,0-0.71-0.29Q3,11.43 3,11t0.29-0.71T4,10H14q0.43,0 0.71,0.29T15,11t-0.29,0.71T14,12H4ZM4,8Q3.58,8 3.29,7.71Q3,7.43 3,7T3.29,6.29T4,6H14q0.43,0 0.71,0.29T15,7T14.71,7.71T14,8H4Z",
		equalizer: "M4.59,19.41Q4,18.83 4,18V14q0-0.83 0.59-1.41T6,12q0.83,0 1.41,0.59Q8,13.18 8,14v4q0,0.82-0.59,1.41T6,20T4.59,19.41ZM12,20q-0.82,0-1.41-0.59T10,18V6q0-0.82 0.59-1.41T12,4t1.41,0.59Q14,5.18 14,6V18q0,0.82-0.59,1.41T12,20Zm4.59-0.59Q16,18.83 16,18V11q0-0.83 0.59-1.41T18,9t1.41,0.59T20,11v7q0,0.82-0.59,1.41T18,20t-1.41-0.59Z",
		album: "M12,2C6.48,2 2,6.48 2,12s4.48,10 10,10s10,-4.48 10,-10S17.52,2 12,2zM12,20c-4.41,0 -8,-3.59 -8,-8s3.59,-8 8,-8s8,3.59 8,8s-3.59,8 -8,8zM12,7.5c-2.49,0 -4.5,2.01 -4.5,4.5s2.01,4.5 4.5,4.5s4.5,-2.01 4.5,-4.5S14.49,7.5 12,7.5zM12,13c-0.55,0 -1,-0.45 -1,-1s0.45,-1 1,-1s1,0.45 1,1s-0.45,1 -1,1z",
		back: "M20,11H7.83l5.59,-5.59L12,4l-8,8 8,8 1.41,-1.41L7.83,13H20v-2z",
		chevron: "M9.29,6.71L13.59,11l-4.3,4.29L10.7,16.7l5,-5l-5,-5L9.29,6.71z",
		music: "M7.18,19.83Q6,18.65 6,17t1.18-2.83T10,13q0.58,0 1.06,0.14T12,13.55V4q0-0.43 0.29-0.71T13,3h4q0.43,0 0.71,0.29T18,4V6q0,0.43-0.29,0.71T17,7H14V17q0,1.65-1.17,2.82T10,21T7.18,19.83Z",
		music2: "M3.18,19.83Q2,18.65 2,17t1.18-2.83T6,13q0.58,0 1.06,0.14T8,13.55V5.85Q8,5.47 8.24,5.19T8.83,4.85l10-1.65q0.45-0.07 0.81,0.21T20,4.17V15q0,1.65-1.18,2.82T16,19t-2.82-1.18T12,15t1.18-2.83T16,11q0.57,0 1.06,0.14T18,11.55V7.43L10,9v8q0,1.65-1.17,2.82T6,21T3.18,19.83Z"
	}, r = C.prop(t, "name", 3, "music2"), i = C.prop(t, "size", 3, 24);
	var a = ie(), o = C.only_child(a);
	C.template_effect(() => {
		C.set_attribute(a, "width", i()), C.set_attribute(a, "height", i()), C.set_attribute(o, "d", n[r()]);
	}), C.append(e, a);
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/internal/create-context.js
function I(e) {
	let [t, n] = w();
	return {
		consume() {
			try {
				return t();
			} catch {
				return e;
			}
		},
		provide: n
	};
}
// node_modules/.pnpm/@zag-js+utils@1.48.0/node_modules/@zag-js/utils/dist/array.mjs
function ae(e) {
	return e == null ? [] : Array.isArray(e) ? e : [e];
}
function oe(e) {
	return e.reduce((e, t) => Array.isArray(t) ? e.concat(oe(t)) : e.concat(t), []);
}
// node_modules/.pnpm/@zag-js+utils@1.48.0/node_modules/@zag-js/utils/dist/equal.mjs
var se = (e) => e?.constructor.name === "Array", ce = (e, t) => {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (!le(e[n], t[n])) return !1;
	return !0;
}, le = (e, t) => {
	if (Object.is(e, t)) return !0;
	if (e == null && t != null || e != null && t == null) return !1;
	if (typeof e?.isEqual == "function" && typeof t?.isEqual == "function") return e.isEqual(t);
	if (typeof e == "function" && typeof t == "function") return e.toString() === t.toString();
	if (se(e) && se(t)) return ce(Array.from(e), Array.from(t));
	if (typeof e != "object" || typeof t != "object") return !1;
	let n = Object.keys(t ?? Object.create(null)), r = n.length;
	if (Object.keys(e).length !== r) return !1;
	for (let t = 0; t < r; t++) if (!Reflect.has(e, n[t])) return !1;
	for (let i = 0; i < r; i++) {
		let r = n[i];
		if (!le(e[r], t[r])) return !1;
	}
	return !0;
}, ue = (e) => typeof e == "object" && !!e, de = (e) => typeof e == "string", fe = (e) => typeof e == "function", pe = (e, t) => Object.prototype.hasOwnProperty.call(e, t), me = (e) => Object.prototype.toString.call(e), he = Function.prototype.toString, ge = he.call(Object), _e = (e) => {
	if (!ue(e) || me(e) != "[object Object]" || be(e)) return !1;
	let t = Object.getPrototypeOf(e);
	if (t === null) return !0;
	let n = pe(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && he.call(n) == ge;
}, ve = (e) => typeof e == "object" && !!e && "$$typeof" in e && "props" in e, ye = (e) => typeof e == "object" && !!e && "__v_isVNode" in e, be = (e) => ve(e) || ye(e), xe = (e) => e(), Se = (...e) => (...t) => {
	e.forEach(function(e) {
		e?.(...t);
	});
}, Ce = (e) => String.fromCharCode(e + (e > 25 ? 39 : 97));
function we(e) {
	let t = "", n;
	for (n = Math.abs(e); n > 52; n = n / 52 | 0) t = Ce(n % 52) + t;
	return Ce(n % 52) + t;
}
function Te(e, t) {
	let n = t.length;
	for (; n;) e = e * 33 ^ t.charCodeAt(--n);
	return e;
}
var Ee = (e) => we(Te(5381, e) >>> 0), { floor: De, abs: Oe, round: ke, min: Ae, max: je, pow: Me, sign: Ne } = Math, Pe = (e) => typeof e == "number" ? `${e}px` : e;
// node_modules/.pnpm/@zag-js+utils@1.48.0/node_modules/@zag-js/utils/dist/object.mjs
function Fe(e) {
	if (!_e(e) || e === void 0) return e;
	let t = Reflect.ownKeys(e).filter((e) => typeof e == "string"), n = {};
	for (let r of t) {
		let t = e[r];
		t !== void 0 && (n[r] = Fe(t));
	}
	return n;
}
function Ie(e, t) {
	let n = {}, r = {}, i = new Set(t), a = Reflect.ownKeys(e);
	for (let t of a) i.has(t) ? r[t] = e[t] : n[t] = e[t];
	return [r, n];
}
var Le = (e) => function(t) {
	return Ie(t, e);
};
function Re(e, t) {
	if (!t) return e;
	let n = { ...e }, r = t;
	for (let e in r) {
		let t = r[e];
		t !== void 0 && (n[e] = t);
	}
	return n;
}
// node_modules/.pnpm/@zag-js+utils@1.48.0/node_modules/@zag-js/utils/dist/warning.mjs
function ze(...e) {
	let t = e.length === 1 ? e[0] : e[1];
	(e.length !== 2 || e[0]) && process.env.NODE_ENV !== "production" && console.warn(t);
}
function Be(...e) {
	let t = e.length === 1 ? e[0] : e[1];
	if ((e.length !== 2 || e[0]) && process.env.NODE_ENV !== "production") throw Error(t);
}
function Ve(e, t) {
	if (e == null) throw Error(t());
}
// node_modules/.pnpm/@zag-js+core@1.48.0/node_modules/@zag-js/core/dist/merge-props.mjs
var He = (...e) => e.map((e) => e?.trim?.()).filter(Boolean).join(" "), Ue = (...e) => Array.from(new Set(He(...e).split(/\s+/).filter(Boolean))).join(" "), We = /((?:--)?(?:\w+-?)+)\s*:\s*([\s\S]*)/, Ge = (e) => {
	let t = {}, n = (e) => {
		let n = We.exec(e);
		n && (t[n[1]] = n[2]);
	}, r = 0, i = 0, a = "", o = !1;
	for (let t = 0; t < e.length; t++) {
		let s = e[t];
		o ? s === "*" && e[t + 1] === "/" && (o = !1, t++) : a ? (s === "\\" && t++, s === a && (a = "")) : s === "\\" ? t++ : s === "/" && e[t + 1] === "*" ? (o = !0, t++) : s === "\"" || s === "'" ? a = s : s === "(" ? i++ : s === ")" && i ? i-- : s === ";" && !i && (n(e.slice(r, t)), r = t + 1);
	}
	return n(e.slice(r)), t;
}, Ke = (e, t) => {
	if (de(e)) {
		if (de(t)) return `${e};${t}`;
		e = Ge(e);
	} else de(t) && (t = Ge(t));
	return Object.assign({}, e ?? {}, t ?? {});
};
function qe(...e) {
	let t = {};
	for (let n of e) {
		if (!n) continue;
		for (let e in t) t[e] = e.startsWith("on") && typeof t[e] == "function" && typeof n[e] == "function" ? Se(n[e], t[e]) : e === "className" || e === "class" ? He(t[e], n[e]) : e === "style" ? Ke(t[e], n[e]) : e === "data-ownedby" ? Ue(t[e], n[e]) : n[e] === void 0 ? t[e] : n[e];
		for (let e in n) t[e] === void 0 && (t[e] = n[e]);
		let e = Object.getOwnPropertySymbols(n);
		for (let r of e) t[r] = n[r];
	}
	return t;
}
// node_modules/.pnpm/@zag-js+core@1.48.0/node_modules/@zag-js/core/dist/state.mjs
var Je = ".", Ye = "#", Xe = /* @__PURE__ */ new WeakMap(), Ze = /* @__PURE__ */ new WeakMap();
function Qe(e) {
	return e.join(Je);
}
function $e(e) {
	return e.includes(Je);
}
function et(e) {
	return e.startsWith(Ye);
}
function tt(e) {
	return e.startsWith(Je);
}
function nt(e) {
	return et(e) ? e.slice(1) : e;
}
function rt(e, t) {
	return e ? `${e}${Je}${t}` : t;
}
function it(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = (e, i) => {
		t.set(e, i);
		let a = i.id;
		a && (n.has(a) && Be(`[zag-js] Duplicate state id: "${a}"`), n.set(a, e));
		let o = i.states;
		if (o) {
			Ve(i.initial, () => `[zag-js] Compound state "${e}" has child states but no "initial" property`), i.initial in o || Be(`[zag-js] Compound state "${e}" has initial "${String(i.initial)}" which is not a child state`);
			for (let [t, n] of Object.entries(o)) {
				if (!n) continue;
				let i = rt(e, t);
				r(i, n);
			}
		}
	};
	for (let [t, n] of Object.entries(e.states)) n && r(t, n);
	return {
		index: t,
		idIndex: n
	};
}
function at(e) {
	let t = Xe.get(e);
	if (t) return t;
	let { index: n, idIndex: r } = it(e);
	return Xe.set(e, n), Ze.set(e, r), n;
}
function ot(e, t) {
	return at(e), Ze.get(e)?.get(t);
}
function st(e) {
	return e ? String(e).split(Je).filter(Boolean) : [];
}
function ct(e, t) {
	if (!t) return [];
	let n = at(e), r = st(t), i = [], a = [];
	for (let e of r) {
		a.push(e);
		let t = Qe(a), r = n.get(t);
		if (!r) break;
		i.push({
			path: t,
			state: r
		});
	}
	return i;
}
function lt(e, t) {
	let n = at(e), r = st(t);
	if (!r.length) return t;
	let i = [];
	for (let e of r) {
		i.push(e);
		let r = Qe(i);
		if (!n.has(r)) return t;
	}
	let a = Qe(i), o = n.get(a);
	for (; o?.initial;) {
		let e = `${a}${Je}${o.initial}`, t = n.get(e);
		if (!t) break;
		a = e, o = t;
	}
	return a;
}
function ut(e, t) {
	return at(e).has(t);
}
function dt(e, t, n) {
	let r = String(t);
	if (et(r)) {
		let t = nt(r), n = ot(e, t);
		return Ve(n, () => `[zag-js] Unknown state id: "${t}"`), lt(e, n);
	}
	if (tt(r) && n) return lt(e, rt(n, r.slice(1)));
	if (!$e(r) && n) {
		let t = st(n);
		for (let n = t.length - 1; n >= 1; n--) {
			let i = rt(t.slice(0, n).join(Je), r);
			if (ut(e, i)) return lt(e, i);
		}
		if (ut(e, r)) return lt(e, r);
	}
	return lt(e, r);
}
function ft(e, t, n) {
	let r = ct(e, t);
	for (let e = r.length - 1; e >= 0; e--) {
		let t = r[e]?.state.on?.[n];
		if (t) return {
			transitions: t,
			source: r[e]?.path
		};
	}
	return {
		transitions: e.on?.[n],
		source: void 0
	};
}
function pt(e, t, n, r) {
	let i = t ? ct(e, t) : [], a = ct(e, n), o = 0;
	for (; o < i.length && o < a.length && i[o]?.path === a[o]?.path;) o += 1;
	let s = i.slice(o).reverse(), c = a.slice(o), l = i[i.length - 1]?.path === a[a.length - 1]?.path;
	return r && l && (s = i.slice().reverse(), c = a), {
		exiting: s,
		entering: c
	};
}
function mt(e, t) {
	return e ? e === t || e.startsWith(`${t}${Je}`) : !1;
}
function ht(e, t, n) {
	return ct(e, t).some((e) => e.state.tags?.includes(n));
}
// node_modules/.pnpm/@zag-js+core@1.48.0/node_modules/@zag-js/core/dist/create-machine.mjs
function gt() {
	return {
		and: (...e) => function(t) {
			return e.every((e) => t.guard(e));
		},
		or: (...e) => function(t) {
			return e.some((e) => t.guard(e));
		},
		not: (e) => function(t) {
			return !t.guard(e);
		}
	};
}
function _t(e) {
	return at(e), e;
}
// node_modules/.pnpm/@zag-js+core@1.48.0/node_modules/@zag-js/core/dist/types.mjs
var vt = /* @__PURE__ */ function(e) {
	return e.NotStarted = "Not Started", e.Started = "Started", e.Stopped = "Stopped", e;
}({}), yt = "__init__", bt = () => void 0, xt = (e) => typeof e == "object" && !!e, L = (e) => e ? "" : void 0, St = /\\/g, Ct = /"/g, wt = (e) => globalThis.CSS?.escape?.(e) ?? e.replace(St, "\\\\").replace(Ct, "\\\""), Tt = (e) => `[data-ownedby~="${wt(String(e))}"]`, Et = 1, Dt = 9, Ot = 11, kt = (e) => xt(e) && e.nodeType === Et && typeof e.nodeName == "string", At = (e) => xt(e) && e.nodeType === Dt, jt = (e) => xt(e) && e === e.window, Mt = (e) => xt(e) && e.nodeType !== void 0, Nt = (e) => Mt(e) && e.nodeType === Ot && "host" in e;
function Pt(e) {
	return e ? Rt(e.getRootNode()) === e : !1;
}
function Ft(e, t) {
	if (!e || !t || !kt(e) || !Mt(t)) return !1;
	if (kt(t) && e === t || e.contains(t)) return !0;
	let n = t.getRootNode?.();
	if (n && Nt(n)) {
		let n = t;
		for (; n;) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	let r = t.ownerDocument?.defaultView?.frameElement;
	return r && t.ownerDocument !== e.ownerDocument ? Ft(e, r) : !1;
}
function It(e) {
	return At(e) ? e : jt(e) ? e.document : e?.ownerDocument ?? document;
}
function Lt(e) {
	return Nt(e) ? Lt(e.host) : At(e) ? e.defaultView ?? window : kt(e) ? e.ownerDocument?.defaultView ?? window : window;
}
function Rt(e) {
	let t = e.activeElement;
	for (; t?.shadowRoot;) {
		let e = t.shadowRoot.activeElement;
		if (!e || e === t) break;
		t = e;
	}
	return t;
}
// node_modules/.pnpm/@zag-js+dom-query@1.48.0/node_modules/@zag-js/dom-query/dist/platform.mjs
var zt = () => typeof document < "u";
function Bt() {
	return navigator.userAgentData?.platform ?? navigator.platform;
}
function Vt() {
	let e = navigator.userAgentData;
	return e && Array.isArray(e.brands) ? e.brands.map(({ brand: e, version: t }) => `${e}/${t}`).join(" ") : navigator.userAgent;
}
var Ht = (e) => zt() && e.test(Bt()), Ut = (e) => zt() && e.test(Vt()), Wt = (e) => zt() && e.test(navigator.vendor), Gt = /^iPhone/i, Kt = /^iPad/i, qt = /^Mac/i, Jt = /apple/i, Yt = /Android/i, Xt = () => Ht(Gt), Zt = () => Ht(Kt) || en() && navigator.maxTouchPoints > 1, Qt = () => Xt() || Zt(), $t = () => en() || Qt(), en = () => Ht(qt), tn = () => $t() && Wt(Jt), nn = () => Ut(Yt);
// node_modules/.pnpm/@zag-js+dom-query@1.48.0/node_modules/@zag-js/dom-query/dist/event.mjs
function rn(e) {
	return e.composedPath?.() ?? e.nativeEvent?.composedPath?.();
}
function an(e) {
	return rn(e)?.[0] ?? e.target;
}
function on(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : nn() && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
var sn = (e) => e.button === 0, cn = (e, t, n, r) => {
	let i = typeof e == "function" ? e() : e;
	return i?.addEventListener(t, n, r), () => {
		i?.removeEventListener(t, n, r);
	};
};
// node_modules/.pnpm/@zag-js+dom-query@1.48.0/node_modules/@zag-js/dom-query/dist/form.mjs
function ln(e, t) {
	let { type: n = "HTMLInputElement", property: r = "value" } = t, i = Lt(e)[n].prototype;
	return Object.getOwnPropertyDescriptor(i, r) ?? {};
}
function un(e, t) {
	e && (ln(e, {
		type: "HTMLInputElement",
		property: "checked"
	}).set?.call(e, t), t ? e.setAttribute("checked", "") : e.removeAttribute("checked"));
}
function dn(e, t) {
	let { checked: n, bubbles: r = !0 } = t;
	if (!e) return;
	let i = Lt(e);
	if (!(e instanceof i.HTMLInputElement)) return;
	un(e, n);
	let a = new i.Event("click", { bubbles: r });
	e.dispatchEvent(vn(a));
}
function fn(e) {
	return e.matches("textarea, input, select, button");
}
function pn(e, t) {
	if (!e) return;
	let n = fn(e) ? e.form : e.closest("form"), r = (e) => {
		e.defaultPrevented || t();
	};
	return n?.addEventListener("reset", r, { passive: !0 }), () => n?.removeEventListener("reset", r);
}
function mn(e, t) {
	let n = e?.closest("fieldset");
	if (!n) return;
	t(n.disabled);
	let r = new (Lt(n)).MutationObserver(() => t(n.disabled));
	return r.observe(n, {
		attributes: !0,
		attributeFilter: ["disabled"]
	}), () => r.disconnect();
}
function hn(e, t) {
	if (!e) return;
	let { onFieldsetDisabledChange: n, onFormReset: r } = t, i = [pn(e, r), mn(e, n)];
	return () => i.forEach((e) => e?.());
}
var gn = Symbol.for("zag.changeEvent");
function _n(e) {
	return Object.prototype.hasOwnProperty.call(e, gn);
}
function vn(e) {
	return _n(e) || Object.defineProperty(e, gn, { value: !0 }), e;
}
// node_modules/.pnpm/@zag-js+dom-query@1.48.0/node_modules/@zag-js/dom-query/dist/_virtual/_@oxc-project_runtime@0.158.0/helpers/esm/typeof.mjs
function yn(e) {
	"@babel/helpers - typeof";
	return yn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, yn(e);
}
// node_modules/.pnpm/@zag-js+dom-query@1.48.0/node_modules/@zag-js/dom-query/dist/_virtual/_@oxc-project_runtime@0.158.0/helpers/esm/toPrimitive.mjs
function bn(e, t) {
	if (yn(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (yn(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// node_modules/.pnpm/@zag-js+dom-query@1.48.0/node_modules/@zag-js/dom-query/dist/_virtual/_@oxc-project_runtime@0.158.0/helpers/esm/toPropertyKey.mjs
function xn(e) {
	var t = bn(e, "string");
	return yn(t) == "symbol" ? t : t + "";
}
// node_modules/.pnpm/@zag-js+dom-query@1.48.0/node_modules/@zag-js/dom-query/dist/_virtual/_@oxc-project_runtime@0.158.0/helpers/esm/defineProperty.mjs
function Sn(e, t, n) {
	return (t = xn(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// node_modules/.pnpm/@zag-js+dom-query@1.48.0/node_modules/@zag-js/dom-query/dist/raf.mjs
var Cn = class e {
	constructor() {
		Sn(this, "id", null), Sn(this, "fn_cleanup", void 0), Sn(this, "cleanup", () => {
			this.cancel();
		});
	}
	static create() {
		return new e();
	}
	request(e) {
		this.cancel(), this.id = globalThis.requestAnimationFrame(() => {
			this.id = null, this.fn_cleanup = e?.();
		});
	}
	cancel() {
		this.id !== null && (globalThis.cancelAnimationFrame(this.id), this.id = null), this.fn_cleanup?.(), this.fn_cleanup = void 0;
	}
	isActive() {
		return this.id !== null;
	}
};
function wn(e) {
	let t = Cn.create();
	return t.request(e), t.cleanup;
}
// node_modules/.pnpm/@zag-js+dom-query@1.48.0/node_modules/@zag-js/dom-query/dist/query.mjs
function Tn(e, t) {
	return Array.from(e?.querySelectorAll(t) ?? []);
}
// node_modules/.pnpm/@zag-js+dom-query@1.48.0/node_modules/@zag-js/dom-query/dist/resize-observer.mjs
function En(e) {
	let t = /* @__PURE__ */ new WeakMap(), n, r = /* @__PURE__ */ new WeakMap(), i = (e) => n || (n = new e.ResizeObserver((e) => {
		for (let n of e) {
			r.set(n.target, n);
			let e = t.get(n.target);
			if (e) for (let t of e) t(n);
		}
	}), n);
	return {
		observe: (n, r) => {
			let a = Lt(n);
			if (typeof a.ResizeObserver != "function") return bt;
			let o = t.get(n) || /* @__PURE__ */ new Set();
			return o.add(r), t.set(n, o), i(a).observe(n, e), () => {
				let e = t.get(n);
				e && (e.delete(r), e.size === 0 && (t.delete(n), i(a).unobserve(n)));
			};
		},
		unobserve: (e) => {
			t.delete(e), n?.unobserve(e);
		}
	};
}
var Dn = /* @__PURE__ */ En({ box: "border-box" }), On = {
	border: "0",
	clip: "rect(0 0 0 0)",
	height: "1px",
	margin: "-1px",
	overflow: "hidden",
	padding: "0",
	position: "absolute",
	width: "1px",
	whiteSpace: "nowrap",
	wordWrap: "normal"
};
// node_modules/.pnpm/@zag-js+core@1.48.0/node_modules/@zag-js/core/dist/scope.mjs
function kn(e) {
	let t = () => e.getRootNode?.() ?? document, n = () => It(t()), r = () => n().defaultView ?? window, i = () => Rt(t()), a = (e) => t().getElementById(e);
	return {
		...e,
		getRootNode: t,
		getDoc: n,
		getWin: r,
		getActiveElement: i,
		isActiveElement: Pt,
		getById: a
	};
}
// node_modules/.pnpm/svelte@5.58.0/node_modules/svelte/src/constants.js
var An = "@attach";
Array.isArray, Array.prototype.indexOf, Array.prototype.includes, Array.from;
var jn = Object.defineProperty;
Array.prototype;
function Mn(e) {
	for (var t = 0; t < e.length; t++) e[t]();
}
var Nn = 1024, Pn = 2048, Fn = 4096, In = 65536, Ln = 1 << 19;
new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), globalThis.document?.contentType;
// node_modules/.pnpm/svelte@5.58.0/node_modules/svelte/src/internal/client/context.js
var Rn = [];
function zn() {
	var e = Rn;
	Rn = [], Mn(e);
}
function Bn(e) {
	if (Rn.length === 0 && !Hn) {
		var t = Rn;
		queueMicrotask(() => {
			t === Rn && zn();
		});
	}
	Rn.push(e);
}
~(Pn | Fn | Nn);
// node_modules/.pnpm/svelte@5.58.0/node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function Vn(e) {
	var t = Un, n = Gn;
	Wn(null), Kn(null);
	try {
		return e();
	} finally {
		Wn(t), Kn(n);
	}
}
// node_modules/.pnpm/svelte@5.58.0/node_modules/svelte/src/internal/client/reactivity/batch.js
var Hn = !1, Un = null;
function Wn(e) {
	Un = e;
}
var Gn = null;
function Kn(e) {
	Gn = e;
}
[.../* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split(".")];
var qn = Symbol("events");
function Jn(e, t, n, r = {}) {
	function i(e) {
		if (r.capture || Zn.call(t, e), !e.cancelBubble) return Vn(() => n?.call(this, e));
	}
	return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? (i.__removed = !1, Bn(() => {
		i.__removed || t.addEventListener(e, i, r);
	})) : t.addEventListener(e, i, r), i;
}
function R(e, t, n, r = {}) {
	var i = Jn(t, e, n, r);
	return () => {
		i.__removed = !0, e.removeEventListener(t, i, r);
	};
}
var Yn = null, Xn = !1;
function Zn(e) {
	var t = this, n = t.ownerDocument, r = e.type, i = e.composedPath?.() || [], a = i[0] || e.target;
	Yn = e, Xn || (Xn = !0, setTimeout(() => {
		Xn = !1, Yn = null;
	}));
	var o = 0, s = Yn === e && e[qn];
	if (s) {
		var c = i.indexOf(s);
		if (c !== -1 && (t === document || t === window)) {
			e[qn] = t;
			return;
		}
		var l = i.indexOf(t);
		if (l === -1) return;
		c <= l && (o = c);
	}
	if (a = i[o] || e.target, a !== t) {
		jn(e, "currentTarget", {
			configurable: !0,
			get() {
				return a || n;
			}
		});
		var u = Un, d = Gn;
		Wn(null), Kn(null);
		try {
			for (var f, p = []; a !== null && a !== t;) {
				try {
					var m = a[qn]?.[r];
					m == null || a.disabled && e.target !== a || m.call(a, e);
				} catch (e) {
					f ? p.push(e) : f = e;
				}
				if (e.cancelBubble) break;
				o++, a = o < i.length ? i[o] : null;
			}
			if (f) {
				for (let e of p) queueMicrotask(() => {
					throw e;
				});
				throw f;
			}
		} finally {
			e[qn] = t, delete e.currentTarget, Wn(u), Kn(d);
		}
	}
}
globalThis?.window?.trustedTypes, In | Ln;
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function Qn(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Qn(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function $n() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Qn(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/svelte@5.58.0/node_modules/svelte/src/attachments/index.js
function er() {
	return Symbol(An);
}
// node_modules/.pnpm/@zag-js+svelte@1.48.0_svelte@5.58.0/node_modules/@zag-js/svelte/dist/style.js
var tr = er(), nr = typeof document > "u", rr = Symbol("styles"), ir = (e) => e.startsWith("--") ? e : e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`);
function ar(e) {
	let t = {};
	for (let n in e) t[ir(n)] = e[n];
	return t;
}
function or(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		r != null && (t += `${ir(n)}:${r};`);
	}
	return t;
}
var sr = /((?:--)?(?:\w+-?)+)\s*:\s*([\s\S]*)/;
function cr(e) {
	let t = {}, n = (e) => {
		let n = sr.exec(e);
		n && (t[n[1]] = n[2]);
	}, r = 0, i = 0, a = "", o = !1;
	for (let t = 0; t < e.length; t++) {
		let s = e[t];
		o ? s === "*" && e[t + 1] === "/" && (o = !1, t++) : a ? (s === "\\" && t++, s === a && (a = "")) : s === "\\" ? t++ : s === "/" && e[t + 1] === "*" ? (o = !0, t++) : s === "\"" || s === "'" ? a = s : s === "(" ? i++ : s === ")" && i ? i-- : s === ";" && !i && (n(e.slice(r, t)), r = t + 1);
	}
	return n(e.slice(r)), t;
}
var lr = /* @__PURE__ */ new WeakMap();
function ur(e, t) {
	let n = lr.get(e) ?? {}, r = {};
	for (let e in t) {
		let n = t[e];
		n != null && (r[ir(e)] = String(n));
	}
	for (let t in n) t in r || e.style.removeProperty(t);
	for (let t in r) e.style.getPropertyValue(t) !== r[t] && e.style.setProperty(t, r[t]);
	lr.set(e, r);
}
function dr(e) {
	return Object.assign((t) => ur(t, e), { [rr]: e });
}
var fr = (e) => e?.[rr];
function pr(e) {
	return nr ? { style: or(e) } : { [tr]: dr(e) };
}
// node_modules/.pnpm/@zag-js+svelte@1.48.0_svelte@5.58.0/node_modules/@zag-js/svelte/dist/merge-props.js
function z(...e) {
	let t = [];
	for (let n of e) n && "class" in n && n.class != null && t.push(n.class);
	let n = [];
	for (let t of e) {
		if (!t) continue;
		let e = fr(t[tr]);
		e && n.push(e), t.style != null && n.push(typeof t.style == "string" ? cr(t.style) : t.style);
	}
	let r = qe(...e);
	return t.length > 0 && (r.class = t.length === 1 ? t[0] : t), n.length > 0 && (delete r.style, Object.assign(r, pr(Object.assign({}, ...n.map(ar))))), r;
}
// node_modules/.pnpm/@zag-js+types@1.48.0/node_modules/@zag-js/types/dist/prop-types.mjs
function mr(e) {
	return new Proxy({}, { get(t, n) {
		return n === "style" ? (t) => e({ style: t }).style : e;
	} });
}
// node_modules/.pnpm/@zag-js+types@1.48.0/node_modules/@zag-js/types/dist/create-props.mjs
var hr = () => (e) => Array.from(new Set(e)), gr = {
	className: "class",
	defaultChecked: "checked",
	defaultValue: "value",
	htmlFor: "for",
	onBlur: "onfocusout",
	onChange: "oninput",
	onFocus: "onfocusin",
	onDoubleClick: "ondblclick"
}, _r = new Set("viewBox,className,preserveAspectRatio,fillRule,clipPath,clipRule,strokeWidth,strokeLinecap,strokeLinejoin,strokeDasharray,strokeDashoffset,strokeMiterlimit".split(","));
function vr(e) {
	return e in gr ? gr[e] : _r.has(e) ? e : e.toLowerCase();
}
var yr = mr((e) => {
	let t = {};
	for (let n in e) {
		let r = e[n];
		n === "style" && r && typeof r == "object" ? Object.assign(t, pr(r)) : t[vr(n)] = r;
	}
	return t;
});
// node_modules/.pnpm/@zag-js+svelte@1.48.0_svelte@5.58.0/node_modules/@zag-js/svelte/dist/bindable.svelte.js
function br(e) {
	let t = e().value ?? e().defaultValue, n = e().isEqual ?? Object.is, r = C.state(C.proxy(t)), i = () => e().value !== void 0, a = { current: P(() => C.get(r)) }, o = { current: void 0 };
	C.user_pre_effect(() => {
		let t = i() ? e().value : C.get(r);
		a = { current: t }, o = { current: t };
	});
	let s = (t) => {
		let s = fe(t) ? t(a.current) : t, c = o.current;
		e().debug && console.log(`[bindable > ${e().debug}] setValue`, {
			next: s,
			prev: c
		}), i() || C.set(r, s, !0), n(s, c) || e().onChange?.(s, c);
	};
	function c() {
		return i() ? e().value : C.get(r);
	}
	return {
		initial: t,
		ref: a,
		get: c,
		set(t) {
			let n = e().sync ? T : xe;
			P(() => n(() => s(t)));
		},
		invoke(t, n) {
			e().onChange?.(t, n);
		},
		hash(t) {
			return e().hash?.(t) ?? String(t);
		}
	};
}
br.cleanup = (e) => {
	A(() => e());
}, br.ref = (e) => {
	let t = e;
	return {
		get: () => t,
		set: (e) => {
			t = e;
		}
	};
};
// node_modules/.pnpm/@zag-js+svelte@1.48.0_svelte@5.58.0/node_modules/@zag-js/svelte/dist/refs.svelte.js
function xr(e) {
	let t = { current: e };
	return {
		get(e) {
			return t.current[e];
		},
		set(e, n) {
			t.current[e] = n;
		}
	};
}
// node_modules/.pnpm/@zag-js+svelte@1.48.0_svelte@5.58.0/node_modules/@zag-js/svelte/dist/track.svelte.js
var Sr = (e) => typeof e == "function" ? e() : e, Cr = (e, t) => {
	let n = P(() => e.map((e) => Sr(e)));
	C.user_effect(() => {
		let r = e.map((e) => Sr(e));
		r.some((e, t) => !le(n[t], e)) && (n = r, t());
	});
};
// node_modules/.pnpm/@zag-js+svelte@1.48.0_svelte@5.58.0/node_modules/@zag-js/svelte/dist/machine.svelte.js
function wr(e) {
	return fe(e) ? e() : e;
}
function Tr(e, t) {
	let n = vt.NotStarted, r = Er(() => {
		let { id: e, ids: n, getRootNode: r } = wr(t);
		return kn({
			id: e,
			ids: n,
			getRootNode: r
		});
	}), i = (...t) => {
		e.debug && console.log(...t);
	}, a = Dr(Er(() => e.props?.({
		props: Fe(wr(t)),
		scope: r()
	}) ?? wr(t))), o = e.context?.({
		prop: a,
		bindable: br,
		get scope() {
			return r();
		},
		flush: Or,
		getContext() {
			return s;
		},
		getComputed() {
			return b;
		},
		getRefs() {
			return m;
		},
		getEvent() {
			return f();
		}
	}), s = {
		get(e) {
			return o?.[e].get();
		},
		set(e, t) {
			o?.[e].set(t);
		},
		initial(e) {
			return o?.[e].initial;
		},
		hash(e) {
			let t = o?.[e].get();
			return o?.[e].hash(t);
		}
	}, c = /* @__PURE__ */ new Map(), l = { current: null }, u = { current: null }, d = { current: { type: "" } }, f = () => ({
		...d.current,
		current() {
			return d.current;
		},
		previous() {
			return u.current;
		}
	}), p = () => ({
		...x,
		hasTag(t) {
			return ht(e, x.get(), t);
		},
		matches(...e) {
			let t = x.get();
			return e.some((e) => mt(t, e));
		}
	}), m = xr(e.refs?.({
		prop: a,
		context: s
	}) ?? {}), h = () => ({
		state: p(),
		context: s,
		event: f(),
		prop: a,
		send: S,
		action: g,
		guard: _,
		track: Cr,
		refs: m,
		computed: b,
		flush: Or,
		scope: r(),
		choose: y
	}), g = (t) => {
		let n = fe(t) ? t(h()) : t;
		if (!n) return;
		let r = n.map((t) => {
			let n = e.implementations?.actions?.[t];
			return n || ze(`[zag-js] No implementation found for action "${JSON.stringify(t)}"`), n;
		});
		for (let e of r) e?.(h());
	}, _ = (t) => {
		if (fe(t)) return t(h());
		let n = e.implementations?.guards?.[t];
		return n || ze(`[zag-js] No implementation found for guard "${JSON.stringify(t)}"`), n?.(h());
	}, v = (t) => {
		let n = fe(t) ? t(h()) : t;
		if (!n) return;
		let r = n.map((t) => {
			let n = e.implementations?.effects?.[t];
			return n || ze(`[zag-js] No implementation found for effect "${JSON.stringify(t)}"`), n;
		}), i = [];
		for (let e of r) {
			let t = e?.(h());
			t && i.push(t);
		}
		return () => i.forEach((e) => e?.());
	}, y = (e) => ae(e).find((e) => {
		let t = !e.guard;
		return de(e.guard) ? t = !!_(e.guard) : fe(e.guard) && (t = e.guard(h())), t;
	}), b = (t) => {
		Ve(e.computed, () => "[zag-js] No computed object found on machine");
		let n = e.computed[t];
		return n({
			context: s,
			event: f(),
			prop: a,
			refs: m,
			scope: r(),
			computed: b
		});
	}, x = br(() => ({
		defaultValue: dt(e, e.initialState({ prop: a })),
		onChange(t, n) {
			let { exiting: r, entering: i } = pt(e, n, t, l.current?.reenter);
			if (r.forEach((e) => {
				c.get(e.path)?.(), c.delete(e.path);
			}), r.forEach((e) => {
				g(e.state?.exit);
			}), g(l.current?.actions), i.forEach((e) => {
				let t = v(e.state?.effects);
				if (t) {
					let n = c.get(e.path);
					c.set(e.path, n ? Se(n, t) : t);
				}
			}), n === "__init__") {
				g(e.entry);
				let t = v(e.effects);
				if (t) {
					let e = c.get(yt);
					c.set(yt, e ? Se(e, t) : t);
				}
			}
			i.forEach((e) => {
				g(e.state?.entry);
			});
		}
	}));
	j(() => {
		let e = n === vt.Started;
		n = vt.Started, i(e ? "rehydrating..." : "initializing..."), x.invoke(x.initial, yt);
	}), A(() => {
		n === vt.Started && (i("unmounting..."), n = vt.Stopped, c.forEach((e) => e?.()), c = /* @__PURE__ */ new Map(), l.current = null, g(e.exit));
	});
	let S = (t) => {
		if (n !== vt.Started) return;
		u.current = d.current, d.current = t;
		let r = x.get(), { transitions: a, source: o } = ft(e, r, t.type), s = y(a);
		if (!s) return;
		l.current = s;
		let c = dt(e, s.target ?? r, o);
		i("transition", t.type, s.target || r, `(${s.actions})`), c === r ? s.reenter ? x.invoke(r, r) : g(s.actions) : x.set(c);
	};
	return e.watch?.(h()), {
		get state() {
			return p();
		},
		send: S,
		context: s,
		prop: a,
		get scope() {
			return r();
		},
		refs: m,
		computed: b,
		get event() {
			return f();
		},
		getStatus: () => n
	};
}
function Er(e) {
	let t;
	return C.effect_root(() => {
		let n = C.derived(e);
		t = () => C.get(n);
	}), t ?? e;
}
function Dr(e) {
	return function(t) {
		return e()[t];
	};
}
function Or(e) {
	T(() => {
		queueMicrotask(() => e());
	});
}
// node_modules/.pnpm/@zag-js+anatomy@1.48.0/node_modules/@zag-js/anatomy/dist/create-anatomy.mjs
var kr = (e, t = []) => ({
	parts: (...n) => {
		if (jr(t)) return kr(e, n);
		throw Error("createAnatomy().parts(...) should only be called once. Did you mean to use .extendWith(...) ?");
	},
	extendWith: (...n) => kr(e, [...t, ...n]),
	omit: (...n) => kr(e, t.filter((e) => !n.includes(e))),
	rename: (e) => kr(e, t),
	keys: () => t,
	build: () => [...new Set(t)].reduce((t, n) => Object.assign(t, { [n]: {
		selector: [`&[data-scope="${Ar(e)}"][data-part="${Ar(n)}"]`, `& [data-scope="${Ar(e)}"][data-part="${Ar(n)}"]`].join(", "),
		attrs: {
			"data-scope": Ar(e),
			"data-part": Ar(n)
		}
	} }), {})
}), Ar = (e) => e.replace(/([A-Z])([A-Z])/g, "$1-$2").replace(/([a-z])([A-Z])/g, "$1-$2").replace(/[\s_]+/g, "-").toLowerCase(), jr = (e) => e.length === 0;
// node_modules/.pnpm/@zag-js+i18n-utils@1.48.0/node_modules/@zag-js/i18n-utils/dist/cache.mjs
function Mr(e) {
	let t = /* @__PURE__ */ new Map();
	return function(n, r) {
		let i = n + (r ? Object.entries(r).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
		if (t.has(i)) return t.get(i);
		let a = new e(n, r);
		return t.set(i, a), a;
	};
}
// node_modules/.pnpm/@zag-js+i18n-utils@1.48.0/node_modules/@zag-js/i18n-utils/dist/format-number.mjs
var Nr = Mr(Intl.NumberFormat);
function Pr(e, t, n = {}) {
	return Nr(t, n).format(e);
}
// node_modules/.pnpm/@zag-js+i18n-utils@1.48.0/node_modules/@zag-js/i18n-utils/dist/format-bytes.mjs
var Fr = [
	"",
	"kilo",
	"mega",
	"giga",
	"tera"
], Ir = [
	"",
	"kilo",
	"mega",
	"giga",
	"tera",
	"peta"
], Lr = (e, t = "en-US", n = {}) => {
	if (Number.isNaN(e)) return "";
	if (e === 0) return "0 B";
	let { unitSystem: r = "decimal", precision: i = 3, unit: a = "byte", unitDisplay: o = "short" } = n, s = r === "binary" ? 1024 : 1e3, c = a === "bit" ? Fr : Ir, l = e < 0, u = Math.abs(e), d = 0;
	for (; u >= s && d < c.length - 1;) u /= s, d++;
	let f = parseFloat(u.toPrecision(i));
	return Pr(l ? -f : f, t, {
		style: "unit",
		unit: c[d] + a,
		unitDisplay: o
	});
}, Rr = /* @__PURE__ */ new Set([
	"Avst",
	"Arab",
	"Armi",
	"Syrc",
	"Samr",
	"Mand",
	"Thaa",
	"Mend",
	"Nkoo",
	"Adlm",
	"Rohg",
	"Hebr"
]), zr = /* @__PURE__ */ new Set([
	"ae",
	"ar",
	"arc",
	"bcc",
	"bqi",
	"ckb",
	"dv",
	"fa",
	"glk",
	"he",
	"ku",
	"mzn",
	"nqo",
	"pnb",
	"ps",
	"sd",
	"ug",
	"ur",
	"yi"
]);
function Br(e) {
	if (Intl.Locale) {
		let t = new Intl.Locale(e).maximize().script ?? "";
		return Rr.has(t);
	}
	let t = e.split("-")[0];
	return zr.has(t);
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/locale-provider/modules/root-context.js
var Vr = I(() => ({
	locale: "en-US",
	dir: Br("en-US") ? "rtl" : "ltr"
}));
// node_modules/.pnpm/@zag-js+focus-visible@1.48.0/node_modules/@zag-js/focus-visible/dist/index.mjs
function Hr(e) {
	return !(e.metaKey || !en() && e.altKey || e.ctrlKey || e.key === "Control" || e.key === "Shift" || e.key === "Meta");
}
var Ur = /* @__PURE__ */ new Set([
	"checkbox",
	"radio",
	"range",
	"color",
	"file",
	"image",
	"button",
	"submit",
	"reset"
]), Wr = "a[href],audio[controls],button,details,embed,iframe,img[controls],img[usemap],input,select,textarea,video[controls]";
function Gr(e, t, n) {
	let r = n ? an(n) : null, i = It(r), a = Lt(r), o = Rt(i);
	return e = e || o instanceof a.HTMLInputElement && !Ur.has(o?.type) || o instanceof a.HTMLTextAreaElement || o instanceof a.HTMLElement && o.isContentEditable, !(e && t === "keyboard" && n instanceof a.KeyboardEvent && !Reflect.has($r, n.key));
}
var Kr = null, qr = /* @__PURE__ */ new Set(), Jr = /* @__PURE__ */ new Map(), Yr = !1, Xr = null, Zr = !1, Qr = null, $r = {
	Tab: !0,
	Escape: !0
};
function ei(e, t) {
	for (let n of qr) n(e, t);
}
function ti(e) {
	Xr = null, Yr = !0, Hr(e) && (Kr = "keyboard", ei("keyboard", e));
}
function ni(e) {
	(e.type !== "pointermove" && e.type !== "mousemove" || !e.isTrusted || Qr?.x !== e.clientX || Qr?.y !== e.clientY) && (Qr = {
		x: e.clientX,
		y: e.clientY
	}, Kr = "pointer", (e.type === "mousedown" || e.type === "pointerdown") && (Xr = null, Yr = !0, ei("pointer", e)));
}
function ri(e) {
	if (on(e)) {
		Xr = null, Yr = !0, Kr = "virtual";
		return;
	}
	Xr = null;
	let t = an(e), n = t?.closest("label"), r = n?.control;
	if (!n || !r || r.matches(":disabled")) return;
	let i = t?.closest(Wr);
	i && n.contains(i) && i !== r || r !== Rt(n.ownerDocument) && (Xr = r);
}
function ii(e) {
	let t = an(e), n = t === Xr;
	t !== Lt(t) && t !== It(t) && e.isTrusted && (Yr || n || Zr || (Kr = "virtual", ei("virtual", e)), Yr = !1, Xr = null, Zr = !1);
}
function ai() {
	Yr = !1, Xr = null, Zr = !0;
}
function oi(e) {
	try {
		return e.focus;
	} catch {
		return;
	}
}
function si(e) {
	let t = e.HTMLElement.prototype;
	try {
		let n = oi(t), r = n ? void 0 : Object.getOwnPropertyDescriptor(t, "focus"), i = r?.get;
		if (!n && !i) return { focus: void 0 };
		function a() {
			Yr = !0, (n ?? i.call(this)).apply(this, arguments);
		}
		return Object.defineProperty(e.HTMLElement.prototype, "focus", {
			configurable: !0,
			writable: !0,
			value: a
		}), {
			focus: n,
			descriptor: r
		};
	} catch {
		return { focus: void 0 };
	}
}
function ci(e) {
	if (typeof window > "u" || Jr.get(Lt(e))) return;
	let t = Lt(e), n = It(e), r = si(t);
	n.addEventListener("keydown", ti, !0), n.addEventListener("keyup", ti, !0), n.addEventListener("click", ri, !0), t.addEventListener("focus", ii, !0), t.addEventListener("blur", ai, !1), t.PointerEvent === void 0 ? (n.addEventListener("mousedown", ni, !0), n.addEventListener("mousemove", ni, !0), n.addEventListener("mouseup", ni, !0)) : (n.addEventListener("pointerdown", ni, !0), n.addEventListener("pointermove", ni, !0), n.addEventListener("pointerup", ni, !0)), t.addEventListener("beforeunload", () => {
		li(e);
	}, { once: !0 }), Jr.set(t, r);
}
var li = (e, t) => {
	let n = Lt(e), r = It(e);
	t && r.removeEventListener("DOMContentLoaded", t);
	let i = Jr.get(n);
	if (i) {
		if (i.focus || i.descriptor) try {
			Object.defineProperty(n.HTMLElement.prototype, "focus", i.descriptor ?? {
				configurable: !0,
				writable: !0,
				value: i.focus
			});
		} catch {}
		r.removeEventListener("keydown", ti, !0), r.removeEventListener("keyup", ti, !0), r.removeEventListener("click", ri, !0), n.removeEventListener("focus", ii, !0), n.removeEventListener("blur", ai, !1), n.PointerEvent === void 0 ? (r.removeEventListener("mousedown", ni, !0), r.removeEventListener("mousemove", ni, !0), r.removeEventListener("mouseup", ni, !0)) : (r.removeEventListener("pointerdown", ni, !0), r.removeEventListener("pointermove", ni, !0), r.removeEventListener("pointerup", ni, !0)), Jr.delete(n);
	}
};
function ui() {
	return Kr === "keyboard" || Kr === "virtual";
}
function di(e = {}) {
	let { isTextInput: t, autoFocus: n, onChange: r, root: i } = e;
	ci(i), r?.({
		isFocusVisible: n || ui(),
		modality: Kr
	});
	let a = (e, n) => {
		Gr(!!t, e, n) && r?.({
			isFocusVisible: ui(),
			modality: e
		});
	};
	return qr.add(a), () => {
		qr.delete(a);
	};
}
// node_modules/.pnpm/@floating-ui+utils@0.2.12/node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var fi = [
	"top",
	"right",
	"bottom",
	"left"
], pi = Math.min, mi = Math.max, hi = Math.round, gi = Math.floor, _i = (e) => ({
	x: e,
	y: e
}), vi = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function yi(e, t, n) {
	return mi(e, pi(t, n));
}
function bi(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function xi(e) {
	return e.split("-")[0];
}
function Si(e) {
	return e.split("-")[1];
}
function Ci(e) {
	return e === "x" ? "y" : "x";
}
function wi(e) {
	return e === "y" ? "height" : "width";
}
function Ti(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function Ei(e) {
	return Ci(Ti(e));
}
function Di(e, t, n) {
	n === void 0 && (n = !1);
	let r = Si(e), i = Ei(e), a = wi(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = Ii(o)), [o, Ii(o)];
}
function Oi(e) {
	let t = Ii(e);
	return [
		ki(e),
		t,
		ki(t)
	];
}
function ki(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var Ai = ["left", "right"], ji = ["right", "left"], Mi = ["top", "bottom"], Ni = ["bottom", "top"];
function Pi(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? ji : Ai : t ? Ai : ji;
		case "left":
		case "right": return t ? Mi : Ni;
		default: return [];
	}
}
function Fi(e, t, n, r) {
	let i = Si(e), a = Pi(xi(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(ki)))), a;
}
function Ii(e) {
	let t = xi(e);
	return vi[t] + e.slice(t.length);
}
function Li(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function Ri(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : Li(e);
}
function zi(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
// node_modules/.pnpm/@floating-ui+core@1.8.0/node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function Bi(e, t, n) {
	let { reference: r, floating: i } = e, a = Ti(t), o = Ei(t), s = wi(o), c = xi(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	let m = Si(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function Vi(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = bi(t, e), p = Ri(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = zi(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = zi(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var Hi = 50, Ui = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: Vi
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = Bi(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < Hi && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = Bi(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, Wi = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = bi(e, t) || {};
		if (l == null) return {};
		let d = Ri(u), f = {
			x: n,
			y: r
		}, p = Ei(i), m = wi(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l)), C = S ? S[y] : 0;
		C && await (o.isElement == null ? void 0 : o.isElement(S)) || (C = s.floating[y] || a.floating[m]);
		let w = b / 2 - x / 2, T = C / 2 - h[m] / 2 - 1, E = pi(d[_], T), D = pi(d[v], T), O = C - h[m] - D, k = C / 2 - h[m] / 2 + w, A = yi(E, k, O), j = !c.arrow && Si(i) != null && k !== A && a.reference[m] / 2 - (k < E ? E : D) - h[m] / 2 < 0, M = j ? k < E ? k - E : k - O : 0;
		return {
			[p]: f[p] + M,
			data: {
				[p]: A,
				centerOffset: k - A - M,
				...j && { alignmentOffset: M }
			},
			reset: j
		};
	}
}), Gi = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = bi(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = xi(r), _ = Ti(o), v = xi(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [Ii(o)] : Oi(o)), x = p !== "none";
			!d && x && b.push(...Fi(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = Di(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === Ti(t) || T.every((e) => Ti(e.placement) !== _ || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: T
					},
					reset: { placement: t }
				};
				let n = T.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = T.filter((e) => {
							if (x) {
								let t = Ti(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement": n = o;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
};
function Ki(e, t) {
	return {
		top: e.top - t.height,
		right: e.right - t.width,
		bottom: e.bottom - t.height,
		left: e.left - t.width
	};
}
function qi(e) {
	return fi.some((t) => e[t] >= 0);
}
var Ji = function(e) {
	return e === void 0 && (e = {}), {
		name: "hide",
		options: e,
		async fn(t) {
			let { rects: n, platform: r } = t, { strategy: i = "referenceHidden", ...a } = bi(e, t);
			switch (i) {
				case "referenceHidden": {
					let e = Ki(await r.detectOverflow(t, {
						...a,
						elementContext: "reference"
					}), n.reference);
					return { data: {
						referenceHiddenOffsets: e,
						referenceHidden: qi(e)
					} };
				}
				case "escaped": {
					let e = Ki(await r.detectOverflow(t, {
						...a,
						altBoundary: !0
					}), n.floating);
					return { data: {
						escapedOffsets: e,
						escaped: qi(e)
					} };
				}
				default: return {};
			}
		}
	};
}, Yi = /*#__PURE__*/ new Set(["left", "top"]);
async function Xi(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = xi(n), s = Si(n), c = Ti(n) === "y", l = Yi.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = bi(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var Zi = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await Xi(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, Qi = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = bi(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = Ti(i), p = Ci(f), m = u[p], h = u[f], g = (e, t) => yi(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
			o && (m = g(p, m)), s && (h = g(f, h));
			let _ = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				..._,
				data: {
					x: _.x - n,
					y: _.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
}, $i = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = bi(e, t), u = {
				x: n,
				y: r
			}, d = Ti(i), f = Ci(d), p = u[f], m = u[d], h = bi(s, t), g = typeof h == "number" ? {
				mainAxis: h,
				crossAxis: 0
			} : {
				mainAxis: h.mainAxis ?? 0,
				crossAxis: h.crossAxis ?? 0
			};
			if (c) {
				let e = f === "y" ? "height" : "width", t = a.reference[f] - a.floating[e] + g.mainAxis, n = a.reference[f] + a.reference[e] - g.mainAxis;
				p < t ? p = t : p > n && (p = n);
			}
			if (l) {
				let e = f === "y" ? "width" : "height", t = Yi.has(xi(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, ea = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = bi(e, t), c = await i.detectOverflow(t, s), l = xi(n), u = Si(n), d = Ti(n) === "y", { width: f, height: p } = r.floating, m, h;
			l === "top" || l === "bottom" ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = pi(p - c[m], g), y = pi(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * mi(c.left, c.right) : S = p - 2 * mi(c.top, c.bottom)), await o({
				...t,
				availableWidth: C,
				availableHeight: S
			});
			let w = await i.getDimensions(a.floating);
			return f !== w.width || p !== w.height ? { reset: { rects: !0 } } : {};
		}
	};
};
// node_modules/.pnpm/@floating-ui+utils@0.2.12/node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function ta() {
	return typeof window < "u";
}
function na(e) {
	return ia(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function B(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function ra(e) {
	return ((ia(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function ia(e) {
	return ta() ? e instanceof Node || e instanceof B(e).Node : !1;
}
function aa(e) {
	return ta() ? e instanceof Element || e instanceof B(e).Element : !1;
}
function oa(e) {
	return ta() ? e instanceof HTMLElement || e instanceof B(e).HTMLElement : !1;
}
function sa(e) {
	return !ta() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof B(e).ShadowRoot;
}
function ca(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = ya(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function la(e) {
	return /^(table|td|th)$/.test(na(e));
}
function ua(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var da = /transform|translate|scale|rotate|perspective|filter/, fa = /paint|layout|strict|content/, pa = (e) => !!e && e !== "none", ma;
function ha(e) {
	let t = aa(e) ? ya(e) : e;
	return pa(t.transform) || pa(t.translate) || pa(t.scale) || pa(t.rotate) || pa(t.perspective) || !_a() && (pa(t.backdropFilter) || pa(t.filter)) || da.test(t.willChange || "") || fa.test(t.contain || "");
}
function ga(e) {
	let t = xa(e);
	for (; oa(t) && !va(t);) {
		if (ha(t)) return t;
		if (ua(t)) return null;
		t = xa(t);
	}
	return null;
}
function _a() {
	return ma ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), ma;
}
function va(e) {
	return /^(html|body|#document)$/.test(na(e));
}
function ya(e) {
	return B(e).getComputedStyle(e);
}
function ba(e) {
	return aa(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function xa(e) {
	if (na(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || sa(e) && e.host || ra(e);
	return sa(t) ? t.host : t;
}
function Sa(e) {
	let t = xa(e);
	return va(t) ? (e.ownerDocument || e).body : oa(t) && ca(t) ? t : Sa(t);
}
function Ca(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = Sa(e), i = r === e.ownerDocument?.body, a = B(r);
	if (i) {
		let e = wa(a);
		return t.concat(a, a.visualViewport || [], ca(r) ? r : [], e && n ? Ca(e) : []);
	}
	return t.concat(r, Ca(r, [], n));
}
function wa(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// node_modules/.pnpm/@floating-ui+dom@1.8.0/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function Ta(e) {
	let t = ya(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = oa(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = hi(n) !== a || hi(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function Ea(e) {
	return aa(e) ? e : e.contextElement;
}
function Da(e) {
	let t = Ea(e);
	if (!oa(t)) return _i(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = Ta(t), o = (a ? hi(n.width) : n.width) / r, s = (a ? hi(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var Oa = /*#__PURE__*/ _i(0);
function ka(e) {
	let t = B(e);
	return !_a() || !t.visualViewport ? Oa : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function Aa(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === B(e);
}
function ja(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = Ea(e), o = _i(1);
	t && (r ? aa(r) && (o = Da(r)) : o = Da(e));
	let s = Aa(a, n, r) ? ka(a) : _i(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = B(a), t = aa(r) ? B(r) : r, n = e, i = wa(n);
		for (; i && t !== n;) {
			let e = Da(i), t = i.getBoundingClientRect(), r = ya(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = B(i), i = wa(n);
		}
	}
	return zi({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function Ma(e, t) {
	let n = ba(e).scrollLeft;
	return t ? t.left + n : ja(ra(e)).left + n;
}
function Na(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - Ma(e, n),
		y: n.top + t.scrollTop
	};
}
function Pa(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = ra(r), s = t ? ua(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = _i(1), u = _i(0), d = oa(r);
	if ((d || !a) && ((na(r) !== "body" || ca(o)) && (c = ba(r)), d)) {
		let e = ja(r);
		l = Da(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? Na(o, c) : _i(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function Fa(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Ia(e) {
	let t = ba(e), n = e.ownerDocument.body, r = mi(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = mi(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + Ma(e), o = -t.scrollTop;
	return ya(n).direction === "rtl" && (a += mi(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var La = 25;
function Ra(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = B(e), a = ra(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !_a() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (Ma(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= La && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function za(e, t) {
	let n = ja(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = Da(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function Ba(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = Ra(e, n, t);
	else if (t === "document") r = Ia(ra(e));
	else if (aa(t)) r = za(t, n);
	else {
		let n = ka(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return zi(r);
}
function Va(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = Ca(e, [], !1).filter((e) => aa(e) && na(e) !== "body"), i = null, a = ya(e).position === "fixed", o = a ? xa(e) : e;
	for (; aa(o) && !va(o);) {
		let e = ya(o), t = ha(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = xa(o);
	}
	return t.set(e, r), r;
}
function Ha(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? ua(t) ? [] : Va(t, this._c) : [].concat(n), r], o = Ba(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = Ba(t, a[e], i);
		s = mi(n.top, s), c = pi(n.right, c), l = pi(n.bottom, l), u = mi(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function Ua(e) {
	let { width: t, height: n } = Ta(e);
	return {
		width: t,
		height: n
	};
}
function Wa(e, t, n) {
	let r = oa(t), i = ra(t), a = n === "fixed", o = ja(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = _i(0);
	if ((r || !a) && ((na(t) !== "body" || ca(i)) && (s = ba(t)), r)) {
		let e = ja(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = Ma(i));
	let l = i && !r && !a ? Na(i, s) : _i(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function Ga(e) {
	return ya(e).position === "static";
}
function Ka(e, t) {
	if (!oa(e) || ya(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return ra(e) === n && (n = n.ownerDocument.body), n;
}
function qa(e, t) {
	let n = B(e);
	if (ua(e)) return n;
	if (!oa(e)) {
		let t = xa(e);
		for (; t && !va(t);) {
			if (aa(t) && !Ga(t)) return t;
			t = xa(t);
		}
		return n;
	}
	let r = Ka(e, t);
	for (; r && la(r) && Ga(r);) r = Ka(r, t);
	return r && va(r) && Ga(r) && !ha(r) ? n : r || ga(e) || n;
}
var Ja = async function(e) {
	let t = this.getOffsetParent || qa, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: Wa(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function Ya(e) {
	return ya(e).direction === "rtl";
}
var Xa = {
	convertOffsetParentRelativeRectToViewportRelativeRect: Pa,
	getDocumentElement: ra,
	getClippingRect: Ha,
	getOffsetParent: qa,
	getElementRects: Ja,
	getClientRects: Fa,
	getDimensions: Ua,
	getScale: Da,
	isElement: aa,
	isRTL: Ya
};
function Za(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Qa(e, t, n) {
	let r = null, i, a = ra(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = gi(d), h = gi(a.clientWidth - (u + f)), g = gi(a.clientHeight - (d + p)), _ = gi(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: mi(0, pi(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!Za(l, e.getBoundingClientRect())) return s();
			if (n !== c) {
				if (!y) return s();
				n ? s(!1, n) : i = setTimeout(() => {
					s(!1, 1e-7);
				}, 1e3);
			}
			y = !1;
		}
		try {
			r = new IntersectionObserver(b, {
				...v,
				root: a.ownerDocument
			});
		} catch {
			r = new IntersectionObserver(b, v);
		}
		r.observe(e);
	}
	let c = B(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function $a(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = Ea(e), u = i || a ? [...l ? Ca(l) : [], ...t ? Ca(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? Qa(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? ja(e) : null;
	c && g();
	function g() {
		let t = ja(e);
		h && !Za(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var eo = Zi, to = Qi, no = Gi, ro = ea, io = Ji, ao = Wi, oo = $i, so = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...Xa,
		...i.platform,
		_c: r
	};
	return Ui(e, t, {
		...i,
		platform: a
	});
}, co = I(), lo = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), uo = C.from_html("<button><!></button>");
function fo(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, lo), r = co.consume(), i = C.derived(() => t.element), a = C.derived(() => t.children), o = C.derived(() => C.exclude_from_object(n, ["element", "children"])), s = C.derived(() => z(r().getClearTriggerProps(), C.get(o)));
	var c = C.comment(), l = C.first_child(c), u = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(i), () => C.get(s)), C.append(e, t);
	}, d = (e) => {
		var t = uo();
		C.attribute_effect(t, () => ({ ...C.get(s) }));
		var n = C.child(t);
		C.snippet(n, () => C.get(a) ?? C.noop), C.reset(t), C.append(e, t);
	};
	C.if(l, (e) => {
		C.get(i) ? e(u) : e(d, -1);
	}), C.append(e, c), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/file-upload/anatomy/dropzone.svelte
var po = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), mo = C.from_html("<div><!></div>");
function ho(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, po), r = co.consume(), i = C.derived(() => t.element), a = C.derived(() => t.children), o = C.derived(() => C.exclude_from_object(n, ["element", "children"])), s = C.derived(() => z(r().getDropzoneProps(n), C.get(o)));
	var c = C.comment(), l = C.first_child(c), u = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(i), () => C.get(s)), C.append(e, t);
	}, d = (e) => {
		var t = mo();
		C.attribute_effect(t, () => ({ ...C.get(s) }));
		var n = C.child(t);
		C.snippet(n, () => C.get(a) ?? C.noop), C.reset(t), C.append(e, t);
	};
	C.if(l, (e) => {
		C.get(i) ? e(u) : e(d, -1);
	}), C.append(e, c), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/file-upload/anatomy/hidden-input.svelte
var go = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), _o = C.from_html("<input/>");
function vo(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, go), r = co.consume(), i = C.derived(() => t.element), a = C.derived(() => C.exclude_from_object(n, ["element"])), o = C.derived(() => z(r().getHiddenInputProps(), C.get(a)));
	var s = C.comment(), c = C.first_child(s), l = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(i), () => C.get(o)), C.append(e, t);
	}, u = (e) => {
		var t = _o();
		C.attribute_effect(t, () => ({ ...C.get(o) }), void 0, void 0, void 0, void 0, !0), C.append(e, t);
	};
	C.if(c, (e) => {
		C.get(i) ? e(l) : e(u, -1);
	}), C.append(e, s), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/file-upload/modules/item-context.js
var yo = I(), bo = (e) => {
	C.next();
	var t = C.text("×");
	C.append(e, t);
}, xo = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), So = C.from_html("<button><!></button>");
function Co(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, xo), r = co.consume(), i = yo.consume(), a = C.derived(() => t.element), o = C.derived(() => C.fallback(t.children, bo)), s = C.derived(() => C.exclude_from_object(n, ["element", "children"])), c = C.derived(() => z(r().getItemDeleteTriggerProps(i()), C.get(s)));
	var l = C.comment(), u = C.first_child(l), d = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(a), () => C.get(c)), C.append(e, t);
	}, f = (e) => {
		var t = So();
		C.attribute_effect(t, () => ({ ...C.get(c) }));
		var n = C.child(t);
		C.snippet(n, () => C.get(o) ?? C.noop), C.reset(t), C.append(e, t);
	};
	C.if(u, (e) => {
		C.get(a) ? e(d) : e(f, -1);
	}), C.append(e, l), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/file-upload/anatomy/item-group.svelte
var wo = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), To = C.from_html("<ul><!></ul>");
function Eo(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, wo), r = co.consume(), i = C.derived(() => t.element), a = C.derived(() => t.children), o = C.derived(() => C.exclude_from_object(n, ["element", "children"])), s = C.derived(() => z(r().getItemGroupProps(), C.get(o)));
	var c = C.comment(), l = C.first_child(c), u = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(i), () => C.get(s)), C.append(e, t);
	}, d = (e) => {
		var t = To();
		C.attribute_effect(t, () => ({ ...C.get(s) }));
		var n = C.child(t);
		C.snippet(n, () => C.get(a) ?? C.noop), C.reset(t), C.append(e, t);
	};
	C.if(l, (e) => {
		C.get(i) ? e(u) : e(d, -1);
	}), C.append(e, c), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/file-upload/anatomy/item-name.svelte
var Do = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), Oo = C.from_html("<div><!></div>");
function ko(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, Do), r = co.consume(), i = yo.consume(), a = C.derived(() => t.element), o = C.derived(() => t.children), s = C.derived(() => C.exclude_from_object(n, ["element", "children"])), c = C.derived(() => z(r().getItemNameProps(i()), C.get(s)));
	var l = C.comment(), u = C.first_child(l), d = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(a), () => C.get(c)), C.append(e, t);
	}, f = (e) => {
		var t = Oo();
		C.attribute_effect(t, () => ({ ...C.get(c) }));
		var n = C.child(t);
		C.snippet(n, () => C.get(o) ?? C.noop), C.reset(t), C.append(e, t);
	};
	C.if(u, (e) => {
		C.get(a) ? e(d) : e(f, -1);
	}), C.append(e, l), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/file-upload/anatomy/item-size-text.svelte
var Ao = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), jo = C.from_html("<div><!></div>");
function Mo(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, Ao), r = co.consume(), i = yo.consume(), a = C.derived(() => t.element), o = C.derived(() => t.children), s = C.derived(() => C.exclude_from_object(n, ["element", "children"])), c = C.derived(() => z(r().getItemSizeTextProps(i()), C.get(s)));
	var l = C.comment(), u = C.first_child(l), d = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(a), () => C.get(c)), C.append(e, t);
	}, f = (e) => {
		var t = jo();
		C.attribute_effect(t, () => ({ ...C.get(c) }));
		var n = C.child(t);
		C.snippet(n, () => C.get(o) ?? C.noop), C.reset(t), C.append(e, t);
	};
	C.if(u, (e) => {
		C.get(a) ? e(d) : e(f, -1);
	}), C.append(e, l), C.pop();
}
var No = kr("file-upload").parts("root", "dropzone", "item", "itemDeleteTrigger", "itemGroup", "itemName", "itemPreview", "itemPreviewImage", "itemSizeText", "label", "trigger", "clearTrigger").build(), Po = (e) => e.ids?.root ?? `file:${e.id}`, Fo = (e) => e.ids?.dropzone ?? `file:${e.id}:dropzone`, Io = (e) => e.ids?.hiddenInput ?? `file:${e.id}:input`, Lo = (e) => e.ids?.trigger ?? `file:${e.id}:trigger`, Ro = (e) => e.ids?.label ?? `file:${e.id}:label`, zo = (e, t) => e.ids?.item?.(t) ?? `file:${e.id}:item:${t}`, Bo = (e, t) => e.ids?.itemName?.(t) ?? `file:${e.id}:item-name:${t}`, Vo = (e, t) => e.ids?.itemSizeText?.(t) ?? `file:${e.id}:item-size:${t}`, Ho = (e, t) => e.ids?.itemPreview?.(t) ?? `file:${e.id}:item-preview:${t}`, Uo = (e, t) => e.ids?.itemDeleteTrigger?.(t) ?? `file:${e.id}:item-delete:${t}`, Wo = (e) => Ee(`${e.name}-${e.size}`), Go = (e) => e.getById(Po(e)), Ko = (e) => e.getById(Io(e)), qo = (e) => e.getById(Fo(e)), Jo = (e) => typeof e.getAsEntry == "function" ? e.getAsEntry() : typeof e.webkitGetAsEntry == "function" ? e.webkitGetAsEntry() : null, Yo = (e) => e.isDirectory, Xo = (e) => e.isFile, Zo = (e, t) => (Object.defineProperty(e, "relativePath", { value: t ? `${t}/${e.name}` : e.name }), e), Qo = (e, t) => Promise.all(Array.from(e).filter((e) => e.kind === "file").map((e) => {
	let n = Jo(e);
	if (!n) return null;
	if (Yo(n) && t) return $o(n.createReader(), `${n.name}`);
	if (Xo(n) && typeof e.getAsFile == "function") {
		let t = e.getAsFile();
		return Promise.resolve(t ? Zo(t, "") : null);
	}
	if (Xo(n)) return new Promise((e) => {
		n.file((t) => {
			e(Zo(t, ""));
		});
	});
}).filter((e) => e)), $o = (e, t = "") => new Promise((n) => {
	let r = [], i = () => {
		e.readEntries((e) => {
			if (e.length === 0) {
				n(Promise.all(r).then((e) => e.flat()));
				return;
			}
			let a = e.map((e) => {
				if (!e) return null;
				if (Yo(e)) return $o(e.createReader(), `${t}${e.name}`);
				if (Xo(e)) return new Promise((n) => {
					e.file((e) => {
						n(Zo(e, t));
					});
				});
			}).filter((e) => e);
			r.push(Promise.all(a)), i();
		});
	};
	i();
});
// node_modules/.pnpm/@zag-js+file-utils@1.48.0/node_modules/@zag-js/file-utils/dist/get-accept-attr.mjs
function es(e) {
	return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || /\w+\/[-+.\w]+/g.test(e);
}
function ts(e) {
	return /^.*\.[\w]+$/.test(e);
}
var ns = (e) => es(e) || ts(e);
function rs(e) {
	if (e != null) return typeof e == "string" ? e : Array.isArray(e) ? e.filter(ns).join(",") : Object.entries(e).reduce((e, [t, n]) => [
		...e,
		t,
		...n
	], []).filter(ns).join(",");
}
// node_modules/.pnpm/@zag-js+file-utils@1.48.0/node_modules/@zag-js/file-utils/dist/is-file-equal.mjs
var is = (e, t) => e.name === t.name && e.size === t.size && e.type === t.type, as = (e) => `${e.name}|${e.size}|${e.type}`, os = (e) => e != null;
function ss(e, t, n) {
	if (os(e.size)) {
		if (os(t) && os(n)) {
			if (e.size > n) return [!1, "FILE_TOO_LARGE"];
			if (e.size < t) return [!1, "FILE_TOO_SMALL"];
		} else if (os(t) && e.size < t) return [!1, "FILE_TOO_SMALL"];
		else if (os(n) && e.size > n) return [!1, "FILE_TOO_LARGE"];
	}
	return [!0, null];
}
var cs = new Map("3g2_video/3gpp2[3gp,3gpp_video/3gpp[3mf_model/3mf[7z_application/x-7z-compressed[aac_audio/aac[ac_application/pkix-attr-cert[adp_audio/adpcm[adts_audio/aac[ai_application/postscript[aml_application/automationml-aml+xml[amlx_application/automationml-amlx+zip[amr_audio/amr[apk_application/vnd.android.package-archive[apng_image/apng[appcache,manifest_text/cache-manifest[appinstaller_application/appinstaller[appx_application/appx[appxbundle_application/appxbundle[asc_application/pgp-keys[atom_application/atom+xml[atomcat_application/atomcat+xml[atomdeleted_application/atomdeleted+xml[atomsvc_application/atomsvc+xml[au,snd_audio/basic[avi_video/x-msvideo[avci_image/avci[avcs_image/avcs[avif_image/avif[aw_application/applixware[bdoc_application/bdoc[bin,bpk,buffer,deb,deploy,dist,distz,dll,dmg,dms,dump,elc,exe,img,iso,lrf,mar,msi,msm,msp,pkg,so_application/octet-stream[bmp,dib_image/bmp[btf,btif_image/prs.btif[bz2_application/x-bzip2[c_text/x-c[ccxml_application/ccxml+xml[cdfx_application/cdfx+xml[cdmia_application/cdmi-capability[cdmic_application/cdmi-container[cdmid_application/cdmi-domain[cdmio_application/cdmi-object[cdmiq_application/cdmi-queue[cer_application/pkix-cert[cgm_image/cgm[cjs_application/node[class_application/java-vm[coffee,litcoffee_text/coffeescript[conf,def,in,ini,list,log,text,txt_text/plain[cpp,cxx,cc_text/x-c++src[cpl_application/cpl+xml[cpt_application/mac-compactpro[crl_application/pkix-crl[css_text/css[csv_text/csv[cu_application/cu-seeme[cwl_application/cwl[cww_application/prs.cww[davmount_application/davmount+xml[dbk_application/docbook+xml[doc_application/msword[docx_application/vnd.openxmlformats-officedocument.wordprocessingml.document[dsc_text/prs.lines.tag[dssc_application/dssc+der[dtd_application/xml-dtd[dwd_application/atsc-dwd+xml[ear,jar,war_application/java-archive[ecma_application/ecmascript[emf_image/emf[eml,mime_message/rfc822[emma_application/emma+xml[emotionml_application/emotionml+xml[eot_application/vnd.ms-fontobject[eps,ps_application/postscript[epub_application/epub+zip[exi_application/exi[exp_application/express[exr_image/aces[ez_application/andrew-inset[fdf_application/fdf[fdt_application/fdt+xml[fits_image/fits[flac_audio/flac[flv_video/x-flv[g3_image/g3fax[geojson_application/geo+json[gif_image/gif[glb_model/gltf-binary[gltf_model/gltf+json[gml_application/gml+xml[go_text/x-go[gpx_application/gpx+xml[gz_application/gzip[h_text/x-h[h261_video/h261[h263_video/h263[h264_video/h264[heic_image/heic[heics_image/heic-sequence[heif_image/heif[heifs_image/heif-sequence[htm,html,shtml_text/html[ico_image/x-icon[icns_image/x-icns[ics,ifb_text/calendar[iges,igs_model/iges[ink,inkml_application/inkml+xml[ipa_application/octet-stream[java_text/x-java-source[jp2,jpg2_image/jp2[jpeg,jpe,jpg_image/jpeg[jpf,jpx_image/jpx[jpm,jpgm_image/jpm[jpgv_video/jpeg[jph_image/jph[js,mjs_text/javascript[json_application/json[json5_application/json5[jsonld_application/ld+json[jsx_text/jsx[jxl_image/jxl[jxr_image/jxr[ktx_image/ktx[ktx2_image/ktx2[less_text/less[m1v,m2v,mpe,mpeg,mpg_video/mpeg[m4a_audio/mp4[m4v_video/x-m4v[md,markdown_text/markdown[mid,midi,kar,rmi_audio/midi[mkv_video/x-matroska[mp2,mp2a,mp3,mpga,m3a,m2a_audio/mpeg[mp4,mp4v,mpg4_video/mp4[mp4a_audio/mp4[mp4s,m4p_application/mp4[odp_application/vnd.oasis.opendocument.presentation[oda_application/oda[ods_application/vnd.oasis.opendocument.spreadsheet[odt_application/vnd.oasis.opendocument.text[oga,ogg,opus,spx_audio/ogg[ogv_video/ogg[ogx_application/ogg[otf_font/otf[p12,pfx_application/x-pkcs12[pdf_application/pdf[pem_application/x-pem-file[php_text/x-php[png_image/png[ppt_application/vnd.ms-powerpoint[pptx_application/vnd.openxmlformats-officedocument.presentationml.presentation[pskcxml_application/pskc+xml[psd_image/vnd.adobe.photoshop[py_text/x-python[qt,mov_video/quicktime[rar_application/vnd.rar[rdf_application/rdf+xml[rtf_text/rtf[sass_text/x-sass[scss_text/x-scss[sgm,sgml_text/sgml[sh_application/x-sh[svg,svgz_image/svg+xml[swf_application/x-shockwave-flash[tar_application/x-tar[tif,tiff_image/tiff[toml_application/toml[ts_video/mp2t[tsx_text/tsx[tsv_text/tab-separated-values[ttc_font/collection[ttf_font/ttf[vtt_text/vtt[wasm_application/wasm[wav_audio/wav[weba_audio/webm[webm_video/webm[webmanifest_application/manifest+json[webp_image/webp[wma_audio/x-ms-wma[wmv_video/x-ms-wmv[woff_font/woff[woff2_font/woff2[xls_application/vnd.ms-excel[xlsx_application/vnd.openxmlformats-officedocument.spreadsheetml.sheet[xml_application/xml[xz_application/x-xz[yaml,yml_text/yaml[zip_application/zip".split("[").flatMap((e) => {
	let [t, n] = e.split("_");
	return t.split(",").map((e) => [e, n]);
}));
// node_modules/.pnpm/@zag-js+file-utils@1.48.0/node_modules/@zag-js/file-utils/dist/get-file-mime-type.mjs
function ls(e) {
	let t = e.split(".").pop()?.toLowerCase();
	return t && cs.get(t) || null;
}
// node_modules/.pnpm/@zag-js+file-utils@1.48.0/node_modules/@zag-js/file-utils/dist/is-valid-file-type.mjs
function us(e) {
	if (!e) return null;
	let t = Array.isArray(e) ? e : e.split(","), n = {
		extensions: [],
		baseMimes: [],
		mimes: []
	};
	for (let e of t) {
		let t = e.trim().toLowerCase();
		t.charAt(0) === "." ? n.extensions.push(t) : t.endsWith("/*") ? n.baseMimes.push(t.slice(0, t.indexOf("/"))) : n.mimes.push(t);
	}
	return !n.extensions.length && !n.baseMimes.length && !n.mimes.length ? null : n;
}
function ds(e, t) {
	let n = t.name || "", r = (t.type || ls(n) || "").toLowerCase();
	if (e.mimes.includes(r)) return !0;
	if (e.baseMimes.length) {
		let t = r.indexOf("/");
		if (e.baseMimes.includes(t === -1 ? r : r.slice(0, t))) return !0;
	}
	if (e.extensions.length) {
		let t = n.toLowerCase();
		if (e.extensions.some((e) => t.endsWith(e))) return !0;
	}
	return !1;
}
function fs(e) {
	let t = us(e);
	return function(e) {
		let n = e.type === "application/x-moz-file" || !t || ds(t, e);
		return [n, n ? null : "FILE_INVALID_TYPE"];
	};
}
// node_modules/.pnpm/@zag-js+file-upload@1.48.0/node_modules/@zag-js/file-upload/dist/file-upload.utils.mjs
function ps(e) {
	let t = an(e);
	return e.dataTransfer ? e.dataTransfer.types.some((e) => e === "Files" || e === "application/x-moz-file") : !!t && "files" in t;
}
function ms(e, t, n) {
	let { prop: r, computed: i } = e;
	return !i("multiple") && t > 1 ? !1 : !i("multiple") && t + n.length === 2 || !(t + n.length > r("maxFiles"));
}
function hs(e, t, n = [], r = []) {
	let { prop: i, computed: a } = e, o = [], s = [], c = {
		acceptedFiles: n,
		rejectedFiles: r
	}, l = new Set(n.map(as)), u = fs(a("acceptAttr")), d = i("minFileSize"), f = i("maxFileSize"), p = i("validate");
	return t.forEach((e) => {
		let [t, n] = u(e), [r, i] = ss(e, d, f), a = as(e), m = l.has(a), h = p?.(e, c), g = !h || h.length === 0;
		if (t && r && g && !m) o.push(e), l.add(a);
		else {
			let t = [];
			n && t.push(n), i && t.push(i), m && t.push("FILE_EXISTS"), g || t.push(...h ?? []), s.push({
				file: e,
				errors: t
			});
		}
	}), ms(e, o.length, n) || (o.forEach((e) => {
		s.push({
			file: e,
			errors: ["TOO_MANY_FILES"]
		});
	}), o.splice(0)), {
		acceptedFiles: o,
		rejectedFiles: s
	};
}
function gs(e, t) {
	let n = Lt(e);
	try {
		if ("DataTransfer" in n) {
			let r = new n.DataTransfer();
			t.forEach((e) => {
				r.items.add(e);
			}), e.files = r.files;
		}
	} catch {}
}
// node_modules/.pnpm/@zag-js+file-upload@1.48.0/node_modules/@zag-js/file-upload/dist/file-upload.connect.mjs
var _s = {
	dropzone: "dropzone",
	itemPreview: (e) => `preview of ${e.name}`,
	deleteFile: (e) => `delete file ${e.name}`
}, vs = "accepted", ys = "button, a[href], input:not([type='file']), select, textarea, [tabindex], [contenteditable]";
function bs(e, t) {
	if (!e || e.getAttribute("type") === "file") return !1;
	let n = e.closest(ys);
	return n != t && Ft(t, n);
}
function xs(e, t) {
	let { state: n, send: r, prop: i, computed: a, scope: o, context: s } = e, c = !!i("disabled"), l = !!i("readOnly"), u = !!i("required"), d = i("allowDrop"), f = Re(_s, i("translations")), p = n.matches("dragging"), m = n.matches("focused") && !c, h = s.get("acceptedFiles"), g = i("maxFiles");
	return {
		dragging: p,
		focused: m,
		disabled: c,
		readOnly: l,
		transforming: s.get("transforming"),
		maxFilesReached: h.length >= g,
		remainingFiles: Math.max(0, g - h.length),
		openFilePicker() {
			c || l || r({ type: "OPEN" });
		},
		deleteFile(e, t = vs) {
			c || l || r({
				type: "FILE.DELETE",
				file: e,
				itemType: t
			});
		},
		acceptedFiles: h,
		rejectedFiles: s.get("rejectedFiles"),
		setFiles(e) {
			c || l || r({
				type: "FILES.SET",
				files: e,
				count: e.length
			});
		},
		clearRejectedFiles() {
			c || l || r({ type: "REJECTED_FILES.CLEAR" });
		},
		clearFiles() {
			c || l || r({ type: "FILES.CLEAR" });
		},
		getFileSize(e) {
			return Lr(e.size, i("locale"));
		},
		createFileUrl(e, t) {
			let n = o.getWin(), r = n.URL.createObjectURL(e);
			return t(r), () => n.URL.revokeObjectURL(r);
		},
		setClipboardFiles(e) {
			if (c || l) return !1;
			let t = Array.from(e?.items ?? []).reduce((e, t) => {
				if (t.kind !== "file") return e;
				let n = t.getAsFile();
				return n ? [...e, n] : e;
			}, []);
			return t.length ? (r({
				type: "FILE.SELECT",
				files: t
			}), !0) : !1;
		},
		getRootProps() {
			return t.element({
				...No.root.attrs,
				dir: i("dir"),
				id: Po(o),
				"data-disabled": L(c),
				"data-readonly": L(l),
				"data-dragging": L(p)
			});
		},
		getDropzoneProps(e = {}) {
			return t.element({
				...No.dropzone.attrs,
				dir: i("dir"),
				id: Fo(o),
				tabIndex: c || l || e.disableClick ? void 0 : 0,
				role: e.disableClick ? "application" : "button",
				"aria-label": f.dropzone,
				"aria-disabled": c || l || void 0,
				"data-invalid": L(i("invalid")),
				"data-disabled": L(c),
				"data-readonly": L(l),
				"data-dragging": L(p),
				onKeyDown(t) {
					if (c || l || t.defaultPrevented) return;
					let n = an(t);
					Ft(t.currentTarget, n) && (bs(n, t.currentTarget) || e.disableClick || (t.key === "Enter" || t.key === " ") && r({
						type: "DROPZONE.CLICK",
						src: "keydown"
					}));
				},
				onClick(t) {
					if (c || l || t.defaultPrevented || e.disableClick) return;
					let n = an(t);
					Ft(t.currentTarget, n) && (bs(n, t.currentTarget) || (t.currentTarget.localName === "label" && t.preventDefault(), r({ type: "DROPZONE.CLICK" })));
				},
				onDragOver(e) {
					if (c || l || !d) return;
					e.preventDefault(), e.stopPropagation();
					try {
						e.dataTransfer.dropEffect = "copy";
					} catch {}
					if (!ps(e)) return;
					let t = e.dataTransfer.items.length;
					r({
						type: "DROPZONE.DRAG_OVER",
						count: t
					});
				},
				onDragLeave(e) {
					c || l || d && (Ft(e.currentTarget, e.relatedTarget) || r({ type: "DROPZONE.DRAG_LEAVE" }));
				},
				onDrop(e) {
					c || l || (d && (e.preventDefault(), e.stopPropagation()), ps(e) && Qo(e.dataTransfer.items, i("directory")).then((e) => {
						r({
							type: "DROPZONE.DROP",
							files: oe(e)
						});
					}));
				},
				onFocus() {
					c || l || r({ type: "DROPZONE.FOCUS" });
				},
				onBlur() {
					c || l || r({ type: "DROPZONE.BLUR" });
				}
			});
		},
		getTriggerProps() {
			return t.button({
				...No.trigger.attrs,
				dir: i("dir"),
				id: Lo(o),
				disabled: c || l,
				"data-disabled": L(c),
				"data-readonly": L(l),
				"data-invalid": L(i("invalid")),
				type: "button",
				onClick(e) {
					c || l || (Ft(qo(o), e.currentTarget) && e.stopPropagation(), r({ type: "OPEN" }));
				}
			});
		},
		getHiddenInputProps() {
			return t.input({
				id: Io(o),
				tabIndex: -1,
				disabled: c || l,
				type: "file",
				required: i("required"),
				capture: i("capture"),
				name: i("name"),
				accept: a("acceptAttr"),
				webkitdirectory: i("directory") ? "" : void 0,
				multiple: a("multiple") || i("maxFiles") > 1,
				"aria-hidden": !0,
				onClick(e) {
					e.stopPropagation(), e.currentTarget.value = "";
				},
				onInput(e) {
					if (c || l) return;
					let { files: t } = e.currentTarget;
					r({
						type: "FILE.SELECT",
						files: t ? Array.from(t) : []
					});
				},
				style: On
			});
		},
		getItemGroupProps(e = {}) {
			let { type: n = vs } = e;
			return t.element({
				...No.itemGroup.attrs,
				dir: i("dir"),
				"data-disabled": L(c),
				"data-type": n
			});
		},
		getItemProps(e) {
			let { file: n, type: r = vs } = e;
			return t.element({
				...No.item.attrs,
				dir: i("dir"),
				id: zo(o, Wo(n)),
				"data-disabled": L(c),
				"data-type": r
			});
		},
		getItemNameProps(e) {
			let { file: n, type: r = vs } = e;
			return t.element({
				...No.itemName.attrs,
				dir: i("dir"),
				id: Bo(o, Wo(n)),
				"data-disabled": L(c),
				"data-type": r
			});
		},
		getItemSizeTextProps(e) {
			let { file: n, type: r = vs } = e;
			return t.element({
				...No.itemSizeText.attrs,
				dir: i("dir"),
				id: Vo(o, Wo(n)),
				"data-disabled": L(c),
				"data-type": r
			});
		},
		getItemPreviewProps(e) {
			let { file: n, type: r = vs } = e;
			return t.element({
				...No.itemPreview.attrs,
				dir: i("dir"),
				id: Ho(o, Wo(n)),
				"data-disabled": L(c),
				"data-type": r
			});
		},
		getItemPreviewImageProps(e) {
			let { file: n, url: r, type: i = vs } = e;
			if (!n.type.startsWith("image/")) throw Error("Preview Image is only supported for image files");
			return t.img({
				...No.itemPreviewImage.attrs,
				alt: f.itemPreview?.(n),
				src: r,
				"data-disabled": L(c),
				"data-type": i
			});
		},
		getItemDeleteTriggerProps(e) {
			let { file: n, type: a = vs } = e;
			return t.button({
				...No.itemDeleteTrigger.attrs,
				dir: i("dir"),
				id: Uo(o, Wo(n)),
				type: "button",
				disabled: c || l,
				"data-disabled": L(c),
				"data-readonly": L(l),
				"data-type": a,
				"aria-label": f.deleteFile?.(n),
				onClick() {
					c || l || r({
						type: "FILE.DELETE",
						file: n,
						itemType: a
					});
				}
			});
		},
		getLabelProps() {
			return t.label({
				...No.label.attrs,
				dir: i("dir"),
				id: Ro(o),
				htmlFor: Io(o),
				"data-disabled": L(c),
				"data-invalid": L(i("invalid")),
				"data-required": L(u)
			});
		},
		getClearTriggerProps() {
			return t.button({
				...No.clearTrigger.attrs,
				dir: i("dir"),
				type: "button",
				disabled: c || l,
				hidden: h.length === 0,
				"data-disabled": L(c),
				"data-readonly": L(l),
				onClick(e) {
					e.defaultPrevented || c || l || r({ type: "FILES.CLEAR" });
				}
			});
		}
	};
}
// node_modules/.pnpm/@zag-js+file-upload@1.48.0/node_modules/@zag-js/file-upload/dist/file-upload.machine.mjs
var Ss = _t({
	props({ props: e }) {
		return {
			minFileSize: 0,
			maxFileSize: Infinity,
			maxFiles: 1,
			allowDrop: !0,
			preventDocumentDrop: !0,
			defaultAcceptedFiles: [],
			...e
		};
	},
	initialState() {
		return "idle";
	},
	context({ prop: e, bindable: t, getContext: n }) {
		return {
			acceptedFiles: t(() => ({
				defaultValue: e("defaultAcceptedFiles"),
				value: e("acceptedFiles"),
				isEqual: (e, t) => e.length === t?.length && e.every((e, n) => is(e, t[n])),
				hash(e) {
					return e.map((e) => `${e.name}-${e.size}`).join(",");
				},
				onChange(t) {
					let r = n();
					e("onFileAccept")?.({ files: t }), e("onFileChange")?.({
						acceptedFiles: t,
						rejectedFiles: r.get("rejectedFiles")
					});
				}
			})),
			rejectedFiles: t(() => ({
				defaultValue: [],
				isEqual: (e, t) => e.length === t?.length && e.every((e, n) => is(e.file, t[n].file)),
				onChange(t) {
					let r = n();
					e("onFileReject")?.({ files: t }), e("onFileChange")?.({
						acceptedFiles: r.get("acceptedFiles"),
						rejectedFiles: t
					});
				}
			})),
			transforming: t(() => ({ defaultValue: !1 }))
		};
	},
	computed: {
		acceptAttr: ({ prop: e }) => rs(e("accept")),
		multiple: ({ prop: e }) => e("maxFiles") > 1
	},
	watch({ track: e, context: t, action: n, prop: r, send: i }) {
		e([() => t.hash("acceptedFiles")], () => {
			n(["syncInputElement"]);
		}), e([() => !!(r("disabled") || r("readOnly"))], () => {
			(r("disabled") || r("readOnly")) && i({ type: "DROPZONE.DRAG_LEAVE" });
		});
	},
	on: {
		"FILES.SET": { actions: ["setFiles"] },
		"FILE.SELECT": { actions: ["setEventFiles"] },
		"FILE.DELETE": { actions: ["removeFile"] },
		"FILES.CLEAR": { actions: ["clearFiles"] },
		"REJECTED_FILES.CLEAR": { actions: ["clearRejectedFiles"] }
	},
	effects: ["preventDocumentDrop"],
	states: {
		idle: { on: {
			OPEN: { actions: ["openFilePicker"] },
			"DROPZONE.CLICK": { actions: ["openFilePicker"] },
			"DROPZONE.FOCUS": { target: "focused" },
			"DROPZONE.DRAG_OVER": { target: "dragging" }
		} },
		focused: { on: {
			"DROPZONE.BLUR": { target: "idle" },
			OPEN: { actions: ["openFilePicker"] },
			"DROPZONE.CLICK": { actions: ["openFilePicker"] },
			"DROPZONE.DRAG_OVER": { target: "dragging" }
		} },
		dragging: { on: {
			"DROPZONE.DROP": {
				target: "idle",
				actions: ["setEventFiles"]
			},
			"DROPZONE.DRAG_LEAVE": { target: "idle" }
		} }
	},
	implementations: {
		effects: { preventDocumentDrop({ prop: e, scope: t }) {
			if (!e("preventDocumentDrop") || !e("allowDrop") || e("disabled")) return;
			let n = t.getDoc();
			return Se(cn(n, "dragover", (e) => {
				e?.preventDefault();
			}, !1), cn(n, "drop", (e) => {
				Ft(Go(t), an(e)) || e.preventDefault();
			}, !1));
		} },
		actions: {
			syncInputElement({ scope: e, context: t }) {
				queueMicrotask(() => {
					let n = Ko(e);
					if (!n) return;
					gs(n, t.get("acceptedFiles"));
					let r = e.getWin();
					n.dispatchEvent(new r.Event("change", { bubbles: !0 }));
				});
			},
			openFilePicker({ scope: e }) {
				wn(() => {
					Ko(e)?.click();
				});
			},
			setFiles(e) {
				let { computed: t, context: n, event: r } = e, { acceptedFiles: i, rejectedFiles: a } = hs(e, r.files);
				n.set("acceptedFiles", t("multiple") ? i : i.length > 0 ? [i[0]] : []), n.set("rejectedFiles", a);
			},
			setEventFiles(e) {
				let { computed: t, context: n, event: r, prop: i } = e, a = n.get("acceptedFiles"), o = n.get("rejectedFiles"), { acceptedFiles: s, rejectedFiles: c } = hs(e, r.files, a, o), l = (e) => {
					t("multiple") ? (n.set("acceptedFiles", (t) => [...t, ...e]), n.set("rejectedFiles", c)) : e.length ? (n.set("acceptedFiles", [e[0]]), n.set("rejectedFiles", c)) : c.length && (n.set("acceptedFiles", n.get("acceptedFiles")), n.set("rejectedFiles", c));
				}, u = i("transformFiles");
				u ? (n.set("transforming", !0), u(s).then(l).catch((e) => {
					ze(`[zag-js/file-upload] error transforming files\n${e}`);
				}).finally(() => {
					n.set("transforming", !1);
				})) : l(s);
			},
			removeFile({ context: e, event: t }) {
				if (t.itemType === "rejected") {
					let n = e.get("rejectedFiles").filter((e) => !is(e.file, t.file));
					e.set("rejectedFiles", n);
				} else {
					let n = e.get("acceptedFiles").filter((e) => !is(e, t.file));
					e.set("acceptedFiles", n);
				}
			},
			clearRejectedFiles({ context: e }) {
				e.set("rejectedFiles", []);
			},
			clearFiles({ context: e }) {
				e.set("acceptedFiles", []), e.set("rejectedFiles", []);
			}
		}
	}
}), Cs = Le(hr()(/* @__PURE__ */ "accept.acceptedFiles.allowDrop.capture.defaultAcceptedFiles.dir.directory.disabled.getRootNode.id.ids.invalid.locale.maxFiles.maxFileSize.minFileSize.name.onFileAccept.onFileChange.onFileReject.preventDocumentDrop.readOnly.required.transformFiles.translations.validate".split("."))), ws = Le(hr()(["file", "type"])), Ts = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), Es = C.from_html("<li><!></li>");
function Ds(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, Ts), r = co.consume(), i = C.derived(() => ws(n)), a = C.derived(() => C.to_array(C.get(i), 2)), o = C.derived(() => C.get(a)[0]), s = C.derived(() => C.get(a)[1]), c = C.derived(() => C.get(s).element), l = C.derived(() => C.get(s).children), u = C.derived(() => C.exclude_from_object(C.get(s), ["element", "children"])), d = C.derived(() => z(r().getItemProps(C.get(o)), C.get(u)));
	yo.provide(() => C.get(o));
	var f = C.comment(), p = C.first_child(f), m = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(c), () => C.get(d)), C.append(e, t);
	}, h = (e) => {
		var t = Es();
		C.attribute_effect(t, () => ({ ...C.get(d) }));
		var n = C.child(t);
		C.snippet(n, () => C.get(l) ?? C.noop), C.reset(t), C.append(e, t);
	};
	C.if(p, (e) => {
		C.get(c) ? e(m) : e(h, -1);
	}), C.append(e, f), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/file-upload/anatomy/label.svelte
var Os = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), ks = C.from_html("<label><!></label>");
function As(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, Os), r = co.consume(), i = C.derived(() => t.element), a = C.derived(() => t.children), o = C.derived(() => C.exclude_from_object(n, ["element", "children"])), s = C.derived(() => z(r().getLabelProps(), C.get(o)));
	var c = C.comment(), l = C.first_child(c), u = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(i), () => C.get(s)), C.append(e, t);
	}, d = (e) => {
		var t = ks();
		C.attribute_effect(t, () => ({ ...C.get(s) }));
		var n = C.child(t);
		C.snippet(n, () => C.get(a) ?? C.noop), C.reset(t), C.append(e, t);
	};
	C.if(l, (e) => {
		C.get(i) ? e(u) : e(d, -1);
	}), C.append(e, c), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/file-upload/anatomy/root-context.svelte
var js = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ms(e, t) {
	C.push(t, !0), C.rest_props(t, js);
	let n = co.consume(), r = C.derived(() => t.children);
	var i = C.comment(), a = C.first_child(i);
	C.snippet(a, () => C.get(r), () => n), C.append(e, i), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/file-upload/anatomy/root-provider.svelte
var Ns = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), Ps = C.from_html("<div><!></div>");
function Fs(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, Ns), r = C.derived(() => t.element), i = C.derived(() => t.children), a = C.derived(() => t.value), o = C.derived(() => C.exclude_from_object(n, [
		"element",
		"children",
		"value"
	])), s = C.derived(() => z(C.get(a)().getRootProps(), C.get(o)));
	co.provide(() => C.get(a)());
	var c = C.comment(), l = C.first_child(c), u = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(r), () => C.get(s)), C.append(e, t);
	}, d = (e) => {
		var t = Ps();
		C.attribute_effect(t, () => ({ ...C.get(s) }));
		var n = C.child(t);
		C.snippet(n, () => C.get(i) ?? C.noop), C.reset(t), C.append(e, t);
	};
	C.if(l, (e) => {
		C.get(r) ? e(u) : e(d, -1);
	}), C.append(e, c), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/file-upload/modules/provider.svelte.js
function Is(e) {
	let t = Vr.consume(), n = Tr(Ss, () => ({
		dir: t().dir,
		...typeof e == "function" ? e() : e
	})), r = C.derived(() => xs(n, yr));
	return () => C.get(r);
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/file-upload/anatomy/root.svelte
var Ls = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), Rs = C.from_html("<div><!></div>");
function zs(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.rest_props(t, Ls), i = C.derived(() => Cs(r)), a = C.derived(() => C.to_array(C.get(i), 2)), o = C.derived(() => C.get(a)[0]), s = C.derived(() => C.get(a)[1]), c = C.derived(() => C.get(s).element), l = C.derived(() => C.get(s).children), u = C.derived(() => C.exclude_from_object(C.get(s), ["element", "children"])), d = Is(() => ({
		...C.get(o),
		id: n
	})), f = C.derived(() => z(d().getRootProps(), C.get(u)));
	co.provide(() => d());
	var p = C.comment(), m = C.first_child(p), h = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(c), () => C.get(f)), C.append(e, t);
	}, g = (e) => {
		var t = Rs();
		C.attribute_effect(t, () => ({ ...C.get(f) }));
		var n = C.child(t);
		C.snippet(n, () => C.get(l) ?? C.noop), C.reset(t), C.append(e, t);
	};
	C.if(m, (e) => {
		C.get(c) ? e(h) : e(g, -1);
	}), C.append(e, p), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/file-upload/anatomy/trigger.svelte
var Bs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), Vs = C.from_html("<button><!></button>");
function Hs(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, Bs), r = co.consume(), i = C.derived(() => t.element), a = C.derived(() => t.children), o = C.derived(() => C.exclude_from_object(n, ["element", "children"])), s = C.derived(() => z(r().getTriggerProps(), C.get(o)));
	var c = C.comment(), l = C.first_child(c), u = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(i), () => C.get(s)), C.append(e, t);
	}, d = (e) => {
		var t = Vs();
		C.attribute_effect(t, () => ({ ...C.get(s) }));
		var n = C.child(t);
		C.snippet(n, () => C.get(a) ?? C.noop), C.reset(t), C.append(e, t);
	};
	C.if(l, (e) => {
		C.get(i) ? e(u) : e(d, -1);
	}), C.append(e, c), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/file-upload/modules/anatomy.js
var Us = Object.assign(zs, {
	Provider: Fs,
	Context: Ms,
	Label: As,
	Dropzone: ho,
	Trigger: Hs,
	ClearTrigger: fo,
	HiddenInput: vo,
	ItemGroup: Eo,
	Item: Ds,
	ItemName: ko,
	ItemSizeText: Mo,
	ItemDeleteTrigger: Co
}), Ws = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), Gs = C.from_html("<div><!></div>");
function Ks(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, Ws), r = C.derived(() => t.element), i = C.derived(() => t.children), a = C.derived(() => C.exclude_from_object(n, ["element", "children"])), o = C.derived(() => z({
		"data-scope": "radio-group",
		"data-part": "control"
	}, C.get(a)));
	var s = C.comment(), c = C.first_child(s), l = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(r), () => C.get(o)), C.append(e, t);
	}, u = (e) => {
		var t = Gs();
		C.attribute_effect(t, () => ({ ...C.get(o) }));
		var n = C.child(t);
		C.snippet(n, () => C.get(i) ?? C.noop), C.reset(t), C.append(e, t);
	};
	C.if(c, (e) => {
		C.get(r) ? e(l) : e(u, -1);
	}), C.append(e, s), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/segmented-control/modules/root-context.js
var qs = I(), Js = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), Ys = C.from_html("<div></div>");
function Xs(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, Js), r = qs.consume(), i = C.derived(() => t.element), a = C.derived(() => C.exclude_from_object(n, ["element"])), o = C.derived(() => z(r().getIndicatorProps(), C.get(a)));
	var s = C.comment(), c = C.first_child(s), l = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(i), () => C.get(o)), C.append(e, t);
	}, u = (e) => {
		var t = Ys();
		C.attribute_effect(t, () => ({ ...C.get(o) })), C.append(e, t);
	};
	C.if(c, (e) => {
		C.get(i) ? e(l) : e(u, -1);
	}), C.append(e, s), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/segmented-control/modules/item-context.js
var Zs = I(), Qs = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), $s = C.from_html("<input/>");
function ec(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, Qs), r = qs.consume(), i = Zs.consume(), a = C.derived(() => t.element), o = C.derived(() => C.exclude_from_object(n, ["element"])), s = C.derived(() => z(r().getItemHiddenInputProps(i()), C.get(o)));
	var c = C.comment(), l = C.first_child(c), u = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(a), () => C.get(s)), C.append(e, t);
	}, d = (e) => {
		var t = $s();
		C.attribute_effect(t, () => ({ ...C.get(s) }), void 0, void 0, void 0, void 0, !0), C.append(e, t);
	};
	C.if(l, (e) => {
		C.get(a) ? e(u) : e(d, -1);
	}), C.append(e, c), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/segmented-control/anatomy/item-text.svelte
var tc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), nc = C.from_html("<span><!></span>");
function rc(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, tc), r = qs.consume(), i = Zs.consume(), a = C.derived(() => t.element), o = C.derived(() => t.children), s = C.derived(() => C.exclude_from_object(n, ["element", "children"])), c = C.derived(() => z(r().getItemTextProps(i()), C.get(s)));
	var l = C.comment(), u = C.first_child(l), d = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(a), () => C.get(c)), C.append(e, t);
	}, f = (e) => {
		var t = nc();
		C.attribute_effect(t, () => ({ ...C.get(c) }));
		var n = C.child(t);
		C.snippet(n, () => C.get(o) ?? C.noop), C.reset(t), C.append(e, t);
	};
	C.if(u, (e) => {
		C.get(a) ? e(d) : e(f, -1);
	}), C.append(e, l), C.pop();
}
var ic = kr("radio-group").parts("root", "label", "item", "itemText", "itemControl", "indicator").build(), ac = (e) => e.ids?.root ?? `radio-group:${e.id}`, oc = (e) => e.ids?.label ?? `radio-group:${e.id}:label`, sc = (e, t) => e.ids?.item?.(t) ?? `radio-group:${e.id}:radio:${t}`, cc = (e, t) => e.ids?.itemHiddenInput?.(t) ?? `radio-group:${e.id}:radio:input:${t}`, lc = (e, t) => e.ids?.itemControl?.(t) ?? `radio-group:${e.id}:radio:control:${t}`, uc = (e, t) => e.ids?.itemLabel?.(t) ?? `radio-group:${e.id}:radio:label:${t}`, dc = (e) => e.ids?.indicator ?? `radio-group:${e.id}:indicator`, fc = (e) => e.getById(ac(e)), pc = (e, t) => e.getById(cc(e, t)), mc = (e) => e.getById(dc(e)), hc = (e) => fc(e)?.querySelector("input:not(:disabled)"), gc = (e) => fc(e)?.querySelector("input:not(:disabled):checked"), _c = (e) => {
	let t = `input[type=radio]${Tt(ac(e))}`;
	return Tn(fc(e), t);
}, vc = (e, t) => {
	if (t) return e.getById(sc(e, t));
}, yc = (e) => ({
	x: e?.offsetLeft ?? 0,
	y: e?.offsetTop ?? 0,
	width: e?.offsetWidth ?? 0,
	height: e?.offsetHeight ?? 0
});
// node_modules/.pnpm/@zag-js+radio-group@1.48.0/node_modules/@zag-js/radio-group/dist/radio-group.connect.mjs
function bc(e, t) {
	let { context: n, send: r, computed: i, prop: a, scope: o } = e, s = i("isDisabled"), c = a("invalid"), l = a("readOnly");
	function u(e) {
		return {
			value: e.value,
			invalid: !!e.invalid || !!c,
			disabled: !!e.disabled || s,
			checked: n.get("value") === e.value,
			focused: n.get("focusedValue") === e.value,
			focusVisible: n.get("focusVisibleValue") === e.value,
			hovered: n.get("hoveredValue") === e.value,
			active: n.get("activeValue") === e.value
		};
	}
	function d(e) {
		let t = u(e);
		return {
			"data-focus": L(t.focused),
			"data-focus-visible": L(t.focusVisible),
			"data-disabled": L(t.disabled),
			"data-readonly": L(l),
			"data-state": t.checked ? "checked" : "unchecked",
			"data-hover": L(t.hovered),
			"data-invalid": L(t.invalid),
			"data-orientation": a("orientation"),
			"data-ssr": L(n.get("ssr"))
		};
	}
	let f = () => {
		(gc(o) ?? hc(o))?.focus();
	};
	return {
		focus: f,
		value: n.get("value"),
		setValue(e) {
			r({
				type: "SET_VALUE",
				value: e,
				isTrusted: !1
			});
		},
		clearValue() {
			r({
				type: "SET_VALUE",
				value: null,
				isTrusted: !1
			});
		},
		getRootProps() {
			return t.element({
				...ic.root.attrs,
				role: "radiogroup",
				id: ac(o),
				"aria-labelledby": oc(o),
				"aria-required": a("required") || void 0,
				"aria-disabled": s || void 0,
				"aria-readonly": l || void 0,
				"data-orientation": a("orientation"),
				"data-disabled": L(s),
				"data-invalid": L(c),
				"data-required": L(a("required")),
				"aria-orientation": a("orientation"),
				dir: a("dir"),
				style: { position: "relative" }
			});
		},
		getLabelProps() {
			return t.element({
				...ic.label.attrs,
				dir: a("dir"),
				"data-orientation": a("orientation"),
				"data-disabled": L(s),
				"data-invalid": L(c),
				"data-required": L(a("required")),
				id: oc(o),
				onClick: f
			});
		},
		getItemState: u,
		getItemProps(e) {
			let n = u(e);
			return t.label({
				...ic.item.attrs,
				dir: a("dir"),
				id: sc(o, e.value),
				htmlFor: cc(o, e.value),
				...d(e),
				onPointerMove() {
					n.disabled || n.hovered || r({
						type: "SET_HOVERED",
						value: e.value,
						hovered: !0
					});
				},
				onPointerLeave() {
					n.disabled || r({
						type: "SET_HOVERED",
						value: null
					});
				},
				onPointerDown(t) {
					n.disabled || sn(t) && (n.focused && t.pointerType === "mouse" && t.preventDefault(), r({
						type: "SET_ACTIVE",
						value: e.value,
						active: !0
					}));
				},
				onPointerUp() {
					n.disabled || r({
						type: "SET_ACTIVE",
						value: null
					});
				},
				onClick() {
					!n.disabled && tn() && pc(o, e.value)?.focus();
				}
			});
		},
		getItemTextProps(e) {
			return t.element({
				...ic.itemText.attrs,
				dir: a("dir"),
				id: uc(o, e.value),
				...d(e)
			});
		},
		getItemControlProps(e) {
			let n = u(e);
			return t.element({
				...ic.itemControl.attrs,
				dir: a("dir"),
				id: lc(o, e.value),
				"data-active": L(n.active),
				"aria-hidden": !0,
				...d(e)
			});
		},
		getItemHiddenInputProps(e) {
			let n = u(e);
			return t.input({
				"data-ownedby": ac(o),
				id: cc(o, e.value),
				type: "radio",
				name: a("name") || a("id"),
				form: a("form"),
				value: e.value,
				required: a("required"),
				"aria-labelledby": uc(o, e.value),
				"aria-invalid": n.invalid || void 0,
				onClick(t) {
					l ? t.preventDefault() : t.currentTarget.checked && r({
						type: "SET_VALUE",
						value: e.value,
						isTrusted: !0
					});
				},
				onBlur() {
					r({
						type: "SET_FOCUSED",
						value: null,
						focused: !1,
						focusVisible: !1
					});
				},
				onFocus() {
					let t = ui();
					r({
						type: "SET_FOCUSED",
						value: e.value,
						focused: !0,
						focusVisible: t
					});
				},
				onKeyDown(t) {
					t.defaultPrevented || t.key === " " && r({
						type: "SET_ACTIVE",
						value: e.value,
						active: !0
					});
				},
				onKeyUp(e) {
					e.defaultPrevented || e.key === " " && r({
						type: "SET_ACTIVE",
						value: null
					});
				},
				disabled: n.disabled || l,
				defaultChecked: n.checked,
				style: On
			});
		},
		getIndicatorProps() {
			let e = n.get("indicatorRect"), i = n.get("animateIndicator");
			return t.element({
				id: dc(o),
				...ic.indicator.attrs,
				dir: a("dir"),
				hidden: n.get("value") == null || xc(e),
				"data-disabled": L(s),
				"data-orientation": a("orientation"),
				onTransitionEnd(e) {
					an(e) === e.currentTarget && r({ type: "INDICATOR_TRANSITION_END" });
				},
				style: {
					"--transition-property": "left, top, width, height",
					"--left": Pe(e?.x),
					"--top": Pe(e?.y),
					"--width": Pe(e?.width),
					"--height": Pe(e?.height),
					position: "absolute",
					willChange: i ? "var(--transition-property)" : "auto",
					transitionProperty: i ? "var(--transition-property)" : "none",
					transitionDuration: i ? "var(--transition-duration, 150ms)" : "0ms",
					transitionTimingFunction: "var(--transition-timing-function)",
					[a("orientation") === "horizontal" ? "left" : "top"]: a("orientation") === "horizontal" ? "var(--left)" : "var(--top)"
				}
			});
		}
	};
}
var xc = (e) => e == null || e.width === 0 && e.height === 0 && e.x === 0 && e.y === 0, { not: Sc } = gt(), Cc = _t({
	props({ props: e }) {
		return {
			orientation: "vertical",
			...e
		};
	},
	initialState() {
		return "idle";
	},
	context({ prop: e, bindable: t }) {
		return {
			value: t(() => ({
				defaultValue: e("defaultValue"),
				value: e("value"),
				onChange(t) {
					e("onValueChange")?.({ value: t });
				}
			})),
			activeValue: t(() => ({ defaultValue: null })),
			focusedValue: t(() => ({ defaultValue: null })),
			focusVisibleValue: t(() => ({ defaultValue: null })),
			hoveredValue: t(() => ({ defaultValue: null })),
			indicatorRect: t(() => ({ defaultValue: null })),
			animateIndicator: t(() => ({ defaultValue: !1 })),
			fieldsetDisabled: t(() => ({ defaultValue: !1 })),
			ssr: t(() => ({ defaultValue: !0 }))
		};
	},
	refs() {
		return {
			indicatorCleanup: null,
			focusVisibleValue: null,
			prevValue: null
		};
	},
	computed: { isDisabled: ({ prop: e, context: t }) => !!e("disabled") || t.get("fieldsetDisabled") },
	entry: [
		"syncPrevValue",
		"syncIndicatorRect",
		"syncSsr"
	],
	exit: ["cleanupObserver"],
	effects: ["trackFormControlState", "trackFocusVisible"],
	watch({ track: e, action: t, context: n }) {
		e([() => n.get("value")], () => {
			t([
				"syncIndicatorAnimation",
				"syncIndicatorRect",
				"syncInputElements"
			]);
		});
	},
	on: {
		SET_VALUE: [{
			guard: Sc("isTrusted"),
			actions: ["setValue", "dispatchChangeEvent"]
		}, { actions: ["setValue"] }],
		SET_HOVERED: { actions: ["setHovered"] },
		SET_ACTIVE: { actions: ["setActive"] },
		SET_FOCUSED: { actions: ["setFocused"] },
		INDICATOR_TRANSITION_END: { actions: ["clearIndicatorAnimation"] }
	},
	states: { idle: {} },
	implementations: {
		guards: { isTrusted: ({ event: e }) => !!e.isTrusted },
		effects: {
			trackFormControlState({ context: e, scope: t }) {
				return hn(fc(t), {
					onFieldsetDisabledChange(t) {
						e.set("fieldsetDisabled", t);
					},
					onFormReset() {
						e.set("value", e.initial("value"));
					}
				});
			},
			trackFocusVisible({ scope: e }) {
				return di({ root: e.getRootNode?.() });
			}
		},
		actions: {
			setValue({ context: e, event: t }) {
				e.set("value", t.value);
			},
			setHovered({ context: e, event: t }) {
				e.set("hoveredValue", t.value);
			},
			setActive({ context: e, event: t }) {
				e.set("activeValue", t.value);
			},
			setFocused({ context: e, event: t }) {
				e.set("focusedValue", t.value);
				let n = t.value != null && t.focusVisible ? t.value : null;
				e.set("focusVisibleValue", n);
			},
			syncPrevValue({ context: e, refs: t }) {
				t.set("prevValue", e.get("value"));
			},
			syncIndicatorAnimation({ context: e, refs: t }) {
				let n = t.get("prevValue"), r = e.get("value"), i = n != null && r != null && n !== r;
				e.set("animateIndicator", i), t.set("prevValue", r);
			},
			clearIndicatorAnimation({ context: e }) {
				e.set("animateIndicator", !1);
			},
			syncInputElements({ context: e, scope: t }) {
				_c(t).forEach((t) => {
					t.checked = t.value === e.get("value");
				});
			},
			cleanupObserver({ refs: e }) {
				e.get("indicatorCleanup")?.();
			},
			syncSsr({ context: e }) {
				e.set("ssr", !1);
			},
			syncIndicatorRect({ context: e, scope: t, refs: n }) {
				if (n.get("indicatorCleanup")?.(), !mc(t)) return;
				let r = e.get("value"), i = vc(t, r);
				if (r == null || !i) {
					e.set("indicatorRect", null);
					return;
				}
				let a = () => {
					e.set("indicatorRect", yc(i));
				};
				a();
				let o = Dn.observe(i, a);
				n.set("indicatorCleanup", o);
			},
			dispatchChangeEvent({ context: e, scope: t }) {
				_c(t).forEach((t) => {
					let n = t.value === e.get("value");
					n !== t.checked && dn(t, { checked: n });
				});
			}
		}
	}
}), wc = Le(hr()([
	"dir",
	"disabled",
	"form",
	"getRootNode",
	"id",
	"ids",
	"invalid",
	"name",
	"onValueChange",
	"orientation",
	"readOnly",
	"required",
	"value",
	"defaultValue"
])), Tc = Le(hr()([
	"value",
	"disabled",
	"invalid"
])), Ec = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), Dc = C.from_html("<label><!></label>");
function Oc(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, Ec), r = qs.consume(), i = C.derived(() => Tc(n)), a = C.derived(() => C.to_array(C.get(i), 2)), o = C.derived(() => C.get(a)[0]), s = C.derived(() => C.get(a)[1]), c = C.derived(() => C.get(s).element), l = C.derived(() => C.get(s).children), u = C.derived(() => C.exclude_from_object(C.get(s), ["element", "children"])), d = C.derived(() => z(r().getItemProps(C.get(o)), C.get(u)));
	Zs.provide(() => C.get(o));
	var f = C.comment(), p = C.first_child(f), m = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(c), () => C.get(d)), C.append(e, t);
	}, h = (e) => {
		var t = Dc();
		C.attribute_effect(t, () => ({ ...C.get(d) }));
		var n = C.child(t);
		C.snippet(n, () => C.get(l) ?? C.noop), C.reset(t), C.append(e, t);
	};
	C.if(p, (e) => {
		C.get(c) ? e(m) : e(h, -1);
	}), C.append(e, f), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/segmented-control/anatomy/label.svelte
var kc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), Ac = C.from_html("<span><!></span>");
function jc(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, kc), r = qs.consume(), i = C.derived(() => t.element), a = C.derived(() => t.children), o = C.derived(() => C.exclude_from_object(n, ["element", "children"])), s = C.derived(() => z(r().getLabelProps(), C.get(o)));
	var c = C.comment(), l = C.first_child(c), u = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(i), () => C.get(s)), C.append(e, t);
	}, d = (e) => {
		var t = Ac();
		C.attribute_effect(t, () => ({ ...C.get(s) }));
		var n = C.child(t);
		C.snippet(n, () => C.get(a) ?? C.noop), C.reset(t), C.append(e, t);
	};
	C.if(l, (e) => {
		C.get(i) ? e(u) : e(d, -1);
	}), C.append(e, c), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/segmented-control/anatomy/root-context.svelte
var Mc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Nc(e, t) {
	C.push(t, !0), C.rest_props(t, Mc);
	let n = qs.consume(), r = C.derived(() => t.children);
	var i = C.comment(), a = C.first_child(i);
	C.snippet(a, () => C.get(r), () => n), C.append(e, i), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/segmented-control/anatomy/root-provider.svelte
var Pc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), Fc = C.from_html("<div><!></div>");
function Ic(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, Pc), r = C.derived(() => t.element), i = C.derived(() => t.children), a = C.derived(() => t.value), o = C.derived(() => C.exclude_from_object(n, [
		"element",
		"children",
		"value"
	])), s = C.derived(() => z(C.get(a)().getRootProps(), C.get(o)));
	qs.provide(() => C.get(a)());
	var c = C.comment(), l = C.first_child(c), u = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(r), () => C.get(s)), C.append(e, t);
	}, d = (e) => {
		var t = Fc();
		C.attribute_effect(t, () => ({ ...C.get(s) }));
		var n = C.child(t);
		C.snippet(n, () => C.get(i) ?? C.noop), C.reset(t), C.append(e, t);
	};
	C.if(l, (e) => {
		C.get(r) ? e(u) : e(d, -1);
	}), C.append(e, c), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/segmented-control/modules/provider.svelte.js
function Lc(e) {
	let t = Vr.consume(), n = Tr(Cc, () => ({
		dir: t().dir,
		orientation: "horizontal",
		...typeof e == "function" ? e() : e
	})), r = C.derived(() => bc(n, yr));
	return () => C.get(r);
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/segmented-control/anatomy/root.svelte
var Rc = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), zc = C.from_html("<div><!></div>");
function Bc(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.rest_props(t, Rc), i = C.derived(() => wc(r)), a = C.derived(() => C.to_array(C.get(i), 2)), o = C.derived(() => C.get(a)[0]), s = C.derived(() => C.get(a)[1]), c = C.derived(() => C.get(s).element), l = C.derived(() => C.get(s).children), u = C.derived(() => C.exclude_from_object(C.get(s), ["element", "children"])), d = Lc(() => ({
		...C.get(o),
		id: n
	})), f = C.derived(() => z(d().getRootProps(), C.get(u)));
	qs.provide(() => d());
	var p = C.comment(), m = C.first_child(p), h = (e) => {
		var t = C.comment(), n = C.first_child(t);
		C.snippet(n, () => C.get(c), () => C.get(f)), C.append(e, t);
	}, g = (e) => {
		var t = zc();
		C.attribute_effect(t, () => ({ ...C.get(f) }));
		var n = C.child(t);
		C.snippet(n, () => C.get(l) ?? C.noop), C.reset(t), C.append(e, t);
	};
	C.if(m, (e) => {
		C.get(c) ? e(h) : e(g, -1);
	}), C.append(e, p), C.pop();
}
// node_modules/.pnpm/@skeletonlabs+skeleton-svelte@5.0.6_svelte@5.58.0/node_modules/@skeletonlabs/skeleton-svelte/dist/components/segmented-control/modules/anatomy.js
var Vc = Object.assign(Bc, {
	Provider: Ic,
	Context: Nc,
	Label: jc,
	Control: Ks,
	Indicator: Xs,
	Item: Oc,
	ItemText: rc,
	ItemHiddenInput: ec
});
// node_modules/.pnpm/svelte-toolbelt@0.10.7_svelte@5.58.0/node_modules/svelte-toolbelt/dist/utils/is.js
function Hc(e) {
	return typeof e == "function";
}
function Uc(e) {
	return typeof e == "object" && !!e;
}
var Wc = [
	"string",
	"number",
	"bigint",
	"boolean"
];
function Gc(e) {
	return e == null || Wc.includes(typeof e) ? !0 : Array.isArray(e) ? e.every((e) => Gc(e)) : typeof e == "object" && Object.getPrototypeOf(e) === Object.prototype;
}
// node_modules/.pnpm/svelte-toolbelt@0.10.7_svelte@5.58.0/node_modules/svelte-toolbelt/dist/box/box-extras.svelte.js
var Kc = Symbol("box"), qc = Symbol("is-writable");
function V(e, t) {
	let n = C.derived(e);
	return t ? {
		[Kc]: !0,
		[qc]: !0,
		get current() {
			return C.get(n);
		},
		set current(e) {
			t(e);
		}
	} : {
		[Kc]: !0,
		get current() {
			return e();
		}
	};
}
function Jc(e) {
	return Uc(e) && Kc in e;
}
function Yc(e) {
	return Jc(e) && qc in e;
}
function Xc(e) {
	return Jc(e) ? e : Hc(e) ? V(e) : H(e);
}
function Zc(e) {
	return Object.entries(e).reduce((e, [t, n]) => Jc(n) ? (Yc(n) ? Object.defineProperty(e, t, {
		get() {
			return n.current;
		},
		set(e) {
			n.current = e;
		}
	}) : Object.defineProperty(e, t, { get() {
		return n.current;
	} }), e) : Object.assign(e, { [t]: n }), {});
}
function Qc(e) {
	return Yc(e) ? {
		[Kc]: !0,
		get current() {
			return e.current;
		}
	} : e;
}
function H(e) {
	let t = C.state(C.proxy(e));
	return {
		[Kc]: !0,
		[qc]: !0,
		get current() {
			return C.get(t);
		},
		set current(e) {
			C.set(t, e, !0);
		}
	};
}
// node_modules/.pnpm/svelte-toolbelt@0.10.7_svelte@5.58.0/node_modules/svelte-toolbelt/dist/box/box.svelte.js
function $c(e) {
	let t = C.state(C.proxy(e));
	return {
		[Kc]: !0,
		[qc]: !0,
		get current() {
			return C.get(t);
		},
		set current(e) {
			C.set(t, e, !0);
		}
	};
}
$c.from = Xc, $c.with = V, $c.flatten = Zc, $c.readonly = Qc, $c.isBox = Jc, $c.isWritableBox = Yc;
// node_modules/.pnpm/svelte-toolbelt@0.10.7_svelte@5.58.0/node_modules/svelte-toolbelt/dist/utils/compose-handlers.js
function el(...e) {
	return function(t) {
		for (let n of e) if (n) {
			if (t.defaultPrevented) return;
			typeof n == "function" ? n.call(this, t) : n.current?.call(this, t);
		}
	};
}
// node_modules/.pnpm/inline-style-parser@0.2.7/node_modules/inline-style-parser/esm/index.mjs
var tl = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g, nl = /\n/g, rl = /^\s*/, il = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/, al = /^:\s*/, ol = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/, sl = /^[;\s]*/, cl = /^\s+|\s+$/g, ll = "\n", ul = "/", dl = "*", fl = "", pl = "comment", ml = "declaration";
function hl(e, t) {
	if (typeof e != "string") throw TypeError("First argument must be a string");
	if (!e) return [];
	t ||= {};
	var n = 1, r = 1;
	function i(e) {
		var t = e.match(nl);
		t && (n += t.length);
		var i = e.lastIndexOf(ll);
		r = ~i ? e.length - i : r + e.length;
	}
	function a() {
		var e = {
			line: n,
			column: r
		};
		return function(t) {
			return t.position = new o(e), l(), t;
		};
	}
	function o(e) {
		this.start = e, this.end = {
			line: n,
			column: r
		}, this.source = t.source;
	}
	o.prototype.content = e;
	function s(i) {
		var a = /* @__PURE__ */ Error(t.source + ":" + n + ":" + r + ": " + i);
		if (a.reason = i, a.filename = t.source, a.line = n, a.column = r, a.source = e, !t.silent) throw a;
	}
	function c(t) {
		var n = t.exec(e);
		if (n) {
			var r = n[0];
			return i(r), e = e.slice(r.length), n;
		}
	}
	function l() {
		c(rl);
	}
	function u(e) {
		var t;
		for (e ||= []; t = d();) t !== !1 && e.push(t);
		return e;
	}
	function d() {
		var t = a();
		if (ul == e.charAt(0) && dl == e.charAt(1)) {
			for (var n = 2; fl != e.charAt(n) && (dl != e.charAt(n) || ul != e.charAt(n + 1));) ++n;
			if (n += 2, fl === e.charAt(n - 1)) return s("End of comment missing");
			var o = e.slice(2, n - 2);
			return r += 2, i(o), e = e.slice(n), r += 2, t({
				type: pl,
				comment: o
			});
		}
	}
	function f() {
		var e = a(), t = c(il);
		if (t) {
			if (d(), !c(al)) return s("property missing ':'");
			var n = c(ol), r = e({
				type: ml,
				property: gl(t[0].replace(tl, fl)),
				value: n ? gl(n[0].replace(tl, fl)) : fl
			});
			return c(sl), r;
		}
	}
	function p() {
		var e = [];
		u(e);
		for (var t; t = f();) t !== !1 && (e.push(t), u(e));
		return e;
	}
	return l(), p();
}
function gl(e) {
	return e ? e.replace(cl, fl) : fl;
}
// node_modules/.pnpm/style-to-object@1.0.14/node_modules/style-to-object/esm/index.mjs
function _l(e, t) {
	let n = null;
	if (!e || typeof e != "string") return n;
	let r = hl(e), i = typeof t == "function";
	return r.forEach((e) => {
		if (e.type !== "declaration") return;
		let { property: r, value: a } = e;
		i ? t(r, a, e) : a && (n ||= {}, n[r] = a);
	}), n;
}
// node_modules/.pnpm/svelte-toolbelt@0.10.7_svelte@5.58.0/node_modules/svelte-toolbelt/dist/utils/strings.js
var vl = /\d/, yl = [
	"-",
	"_",
	"/",
	"."
];
function bl(e = "") {
	if (!vl.test(e)) return e !== e.toLowerCase();
}
function xl(e) {
	let t = [], n = "", r, i;
	for (let a of e) {
		let e = yl.includes(a);
		if (e === !0) {
			t.push(n), n = "", r = void 0;
			continue;
		}
		let o = bl(a);
		if (i === !1) {
			if (r === !1 && o === !0) {
				t.push(n), n = a, r = o;
				continue;
			}
			if (r === !0 && o === !1 && n.length > 1) {
				let e = n.at(-1);
				t.push(n.slice(0, Math.max(0, n.length - 1))), n = e + a, r = o;
				continue;
			}
		}
		n += a, r = o, i = e;
	}
	return t.push(n), t;
}
function Sl(e) {
	return e ? xl(e).map((e) => wl(e)).join("") : "";
}
function Cl(e) {
	return Tl(Sl(e || ""));
}
function wl(e) {
	return e ? e[0].toUpperCase() + e.slice(1) : "";
}
function Tl(e) {
	return e ? e[0].toLowerCase() + e.slice(1) : "";
}
// node_modules/.pnpm/svelte-toolbelt@0.10.7_svelte@5.58.0/node_modules/svelte-toolbelt/dist/utils/css-to-style-obj.js
var El = 1e3, Dl = /* @__PURE__ */ new Map();
function Ol(e) {
	let t = Dl.get(e);
	return t === void 0 && (t = e.startsWith("-moz-") || e.startsWith("-webkit-") || e.startsWith("-ms-") || e.startsWith("-o-") ? Sl(e) : e.startsWith("--") ? e : Cl(e), Dl.size >= El && Dl.clear(), Dl.set(e, t)), t;
}
var kl = /["'\\{}]|\/\*/, Al = /^[-\w]+$/;
function jl(e) {
	if (kl.test(e)) return null;
	let t = [], n = 0, r = 0, i = -1;
	for (let a = 0; a <= e.length; a++) {
		let o = a < e.length ? e.charCodeAt(a) : 59;
		if (o === 40) n++;
		else if (o === 41) {
			if (--n < 0) return null;
		} else if (o === 58) i < 0 && (i = a);
		else if (o === 59) {
			if (n !== 0) return null;
			let o = e.slice(r, a);
			if (i < 0) {
				if (o.trim() || t.length === 0) return null;
			} else {
				let n = e.slice(r, i).trim(), o = e.slice(i + 1, a).trim();
				if (!Al.test(n) || !o) return null;
				t.push(n, o);
			}
			r = a + 1, i = -1;
		}
	}
	return t;
}
function Ml(e, t) {
	let n = jl(t);
	if (n) for (let t = 0; t < n.length; t += 2) e[Ol(n[t])] = n[t + 1];
	else _l(t, (t, n) => {
		e[Ol(t)] = n;
	});
}
function Nl(e) {
	if (!e) return {};
	let t = {};
	return Ml(t, e), t;
}
// node_modules/.pnpm/svelte-toolbelt@0.10.7_svelte@5.58.0/node_modules/svelte-toolbelt/dist/utils/execute-callbacks.js
function Pl(...e) {
	return (...t) => {
		for (let n of e) typeof n == "function" && n(...t);
	};
}
// node_modules/.pnpm/svelte-toolbelt@0.10.7_svelte@5.58.0/node_modules/svelte-toolbelt/dist/utils/style-to-css.js
function Fl(e, t) {
	let n = RegExp(e, "g");
	return (e) => {
		if (typeof e != "string") throw TypeError(`expected an argument of type string, but got ${typeof e}`);
		return e.match(n) ? e.replace(n, t) : e;
	};
}
var Il = Fl(/[A-Z]/, (e) => `-${e.toLowerCase()}`), Ll = /* @__PURE__ */ new Map();
function Rl(e) {
	let t = Ll.get(e);
	return t === void 0 && (t = Il(e), Ll.size >= 1e3 && Ll.clear(), Ll.set(e, t)), t;
}
function zl(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw TypeError(`expected an argument of type object, but got ${typeof e}`);
	let t = "";
	for (let n of Object.keys(e)) {
		let r = e[n];
		r != null && r !== "" && (t += `${t ? "\n" : ""}${Rl(n)}: ${r};`);
	}
	return t;
}
// node_modules/.pnpm/svelte-toolbelt@0.10.7_svelte@5.58.0/node_modules/svelte-toolbelt/dist/utils/style.js
function Bl(e = {}) {
	return zl(e).replace("\n", " ");
}
var Vl = new Set(/* @__PURE__ */ "onabort.onanimationcancel.onanimationend.onanimationiteration.onanimationstart.onauxclick.onbeforeinput.onbeforetoggle.onblur.oncancel.oncanplay.oncanplaythrough.onchange.onclick.onclose.oncompositionend.oncompositionstart.oncompositionupdate.oncontextlost.oncontextmenu.oncontextrestored.oncopy.oncuechange.oncut.ondblclick.ondrag.ondragend.ondragenter.ondragleave.ondragover.ondragstart.ondrop.ondurationchange.onemptied.onended.onerror.onfocus.onfocusin.onfocusout.onformdata.ongotpointercapture.oninput.oninvalid.onkeydown.onkeypress.onkeyup.onload.onloadeddata.onloadedmetadata.onloadstart.onlostpointercapture.onmousedown.onmouseenter.onmouseleave.onmousemove.onmouseout.onmouseover.onmouseup.onpaste.onpause.onplay.onplaying.onpointercancel.onpointerdown.onpointerenter.onpointerleave.onpointermove.onpointerout.onpointerover.onpointerup.onprogress.onratechange.onreset.onresize.onscroll.onscrollend.onsecuritypolicyviolation.onseeked.onseeking.onselect.onselectionchange.onselectstart.onslotchange.onstalled.onsubmit.onsuspend.ontimeupdate.ontoggle.ontouchcancel.ontouchend.ontouchmove.ontouchstart.ontransitioncancel.ontransitionend.ontransitionrun.ontransitionstart.onvolumechange.onwaiting.onwebkitanimationend.onwebkitanimationiteration.onwebkitanimationstart.onwebkittransitionend.onwheel".split("."));
// node_modules/.pnpm/svelte-toolbelt@0.10.7_svelte@5.58.0/node_modules/svelte-toolbelt/dist/utils/merge-props.js
function Hl(e) {
	return Vl.has(e);
}
function U(...e) {
	let t = { ...e[0] };
	for (let n = 1; n < e.length; n++) {
		let r = e[n];
		if (r) {
			for (let e of Object.keys(r)) {
				let n = t[e], i = r[e], a = typeof n == "function", o = typeof i == "function";
				if (a && o && Hl(e)) t[e] = el(n, i);
				else if (a && o) t[e] = Pl(n, i);
				else if (e === "class") {
					let r = Gc(n), a = Gc(i);
					r && a ? t[e] = $n(n, i) : r ? t[e] = $n(n) : a && (t[e] = $n(i));
				} else if (e === "style") {
					let r = typeof n == "object", a = typeof i == "object", o = typeof n == "string", s = typeof i == "string";
					if (r && a) t[e] = {
						...n,
						...i
					};
					else if (r && s) {
						let r = Nl(i);
						t[e] = {
							...n,
							...r
						};
					} else if (o && a) t[e] = {
						...Nl(n),
						...i
					};
					else if (o && s) {
						let r = Nl(n), a = Nl(i);
						t[e] = {
							...r,
							...a
						};
					} else r ? t[e] = n : a ? t[e] = i : o ? t[e] = n : s && (t[e] = i);
				} else t[e] = i === void 0 ? n : i;
			}
			for (let e of Object.getOwnPropertySymbols(r)) {
				let n = t[e], i = r[e];
				t[e] = i === void 0 ? n : i;
			}
		}
	}
	return typeof t.style == "object" && (t.style = Bl(t.style).replaceAll("\n", " ")), t.hidden === !1 && (t.hidden = void 0, delete t.hidden), t.disabled === !1 && (t.disabled = void 0, delete t.disabled), t;
}
// node_modules/.pnpm/svelte-toolbelt@0.10.7_svelte@5.58.0/node_modules/svelte-toolbelt/dist/utils/sr-only-styles.js
var Ul = {
	position: "absolute",
	width: "1px",
	height: "1px",
	padding: "0",
	margin: "-1px",
	overflow: "hidden",
	clip: "rect(0, 0, 0, 0)",
	whiteSpace: "nowrap",
	borderWidth: "0",
	transform: "translateX(-100%)"
};
Bl(Ul);
// node_modules/.pnpm/runed@0.35.1_svelte@5.58.0/node_modules/runed/dist/internal/configurable-globals.js
var Wl = typeof window < "u" ? window : void 0;
typeof window < "u" && window.document, typeof window < "u" && window.navigator, typeof window < "u" && window.location;
// node_modules/.pnpm/runed@0.35.1_svelte@5.58.0/node_modules/runed/dist/internal/utils/dom.js
function Gl(e) {
	let t = e.activeElement;
	for (; t?.shadowRoot;) {
		let e = t.shadowRoot.activeElement;
		if (e === t) break;
		t = e;
	}
	return t;
}
new class {
	#e;
	#t;
	constructor(e = {}) {
		let { window: t = Wl, document: n = t?.document } = e;
		t !== void 0 && (this.#e = n, this.#t = ne((e) => {
			let n = R(t, "focusin", e), r = R(t, "focusout", e);
			return () => {
				n(), r();
			};
		}));
	}
	get current() {
		return this.#t?.(), this.#e ? Gl(this.#e) : null;
	}
}();
// node_modules/.pnpm/runed@0.35.1_svelte@5.58.0/node_modules/runed/dist/internal/utils/is.js
function Kl(e) {
	return typeof e == "function";
}
// node_modules/.pnpm/runed@0.35.1_svelte@5.58.0/node_modules/runed/dist/utilities/context/context.js
var W = class {
	#e;
	#t;
	constructor(e) {
		this.#e = e, this.#t = Symbol(e);
	}
	get key() {
		return this.#t;
	}
	exists() {
		return O(this.#t);
	}
	get() {
		let e = D(this.#t);
		if (e === void 0) throw Error(`Context "${this.#e}" not found`);
		return e;
	}
	getOr(e) {
		let t = D(this.#t);
		return t === void 0 ? e : t;
	}
	set(e) {
		return M(this.#t, e);
	}
};
// node_modules/.pnpm/runed@0.35.1_svelte@5.58.0/node_modules/runed/dist/utilities/watch/watch.svelte.js
function ql(e, t) {
	switch (e) {
		case "post":
			C.user_effect(t);
			break;
		case "pre": C.user_pre_effect(t);
	}
}
function Jl(e, t, n, r = {}) {
	let { lazy: i = !1 } = r, a = !i, o = Array.isArray(e) ? [] : void 0;
	ql(t, () => {
		let t = Array.isArray(e) ? e.map((e) => e()) : e();
		if (!a) {
			a = !0, o = t;
			return;
		}
		let r = P(() => n(t, o));
		return o = t, r;
	});
}
function G(e, t, n) {
	Jl(e, "post", t, n);
}
function Yl(e, t, n) {
	Jl(e, "pre", t, n);
}
G.pre = Yl;
// node_modules/.pnpm/runed@0.35.1_svelte@5.58.0/node_modules/runed/dist/internal/utils/get.js
function Xl(e) {
	return Kl(e) ? e() : e;
}
// node_modules/.pnpm/runed@0.35.1_svelte@5.58.0/node_modules/runed/dist/utilities/element-size/element-size.svelte.js
var Zl = class {
	#e = {
		width: 0,
		height: 0
	};
	#t = !1;
	#n;
	#r;
	#i;
	#a = C.derived(() => (C.get(this.#s)?.(), this.getSize().width));
	#o = C.derived(() => (C.get(this.#s)?.(), this.getSize().height));
	#s = C.derived(() => {
		let e = Xl(this.#r);
		if (e) return ne((t) => {
			if (!this.#i) return;
			let n = new this.#i.ResizeObserver((e) => {
				this.#t = !0;
				for (let t of e) {
					let e = this.#n.box === "content-box" ? t.contentBoxSize : t.borderBoxSize, n = Array.isArray(e) ? e : [e];
					this.#e.width = n.reduce((e, t) => Math.max(e, t.inlineSize), 0), this.#e.height = n.reduce((e, t) => Math.max(e, t.blockSize), 0);
				}
				t();
			});
			return n.observe(e), () => {
				this.#t = !1, n.disconnect();
			};
		});
	});
	constructor(e, t = { box: "border-box" }) {
		this.#i = t.window ?? Wl, this.#n = t, this.#r = e, this.#e = {
			width: 0,
			height: 0
		};
	}
	calculateSize() {
		let e = Xl(this.#r);
		if (!e || !this.#i) return;
		let t = e.offsetWidth, n = e.offsetHeight;
		if (this.#n.box === "border-box") return {
			width: t,
			height: n
		};
		let r = this.#i.getComputedStyle(e), i = parseFloat(r.paddingLeft) + parseFloat(r.paddingRight), a = parseFloat(r.paddingTop) + parseFloat(r.paddingBottom), o = parseFloat(r.borderLeftWidth) + parseFloat(r.borderRightWidth), s = parseFloat(r.borderTopWidth) + parseFloat(r.borderBottomWidth);
		return {
			width: t - i - o,
			height: n - a - s
		};
	}
	getSize() {
		return this.#t ? this.#e : this.calculateSize() ?? this.#e;
	}
	get current() {
		return C.get(this.#s)?.(), this.getSize();
	}
	get width() {
		return C.get(this.#a);
	}
	get height() {
		return C.get(this.#o);
	}
}, Ql = class {
	#e = C.state(!1);
	constructor() {
		C.user_effect(() => (P(() => C.set(this.#e, !0)), () => {
			C.set(this.#e, !1);
		}));
	}
	get current() {
		return C.get(this.#e);
	}
};
// node_modules/.pnpm/svelte-toolbelt@0.10.7_svelte@5.58.0/node_modules/svelte-toolbelt/dist/utils/on-destroy-effect.svelte.js
function $l(e) {
	C.user_effect(() => () => {
		e();
	});
}
// node_modules/.pnpm/svelte-toolbelt@0.10.7_svelte@5.58.0/node_modules/svelte-toolbelt/dist/utils/after-sleep.js
function eu(e, t) {
	return setTimeout(t, e);
}
// node_modules/.pnpm/svelte-toolbelt@0.10.7_svelte@5.58.0/node_modules/svelte-toolbelt/dist/utils/after-tick.js
function tu(e) {
	ee().then(e);
}
// node_modules/.pnpm/svelte-toolbelt@0.10.7_svelte@5.58.0/node_modules/svelte-toolbelt/dist/utils/dom.js
var nu = 1, ru = 9, iu = 11;
function au(e) {
	return Uc(e) && e.nodeType === nu && typeof e.nodeName == "string";
}
function ou(e) {
	return Uc(e) && e.nodeType === ru;
}
function su(e) {
	return Uc(e) && e.constructor?.name === "VisualViewport";
}
function cu(e) {
	return Uc(e) && e.nodeType !== void 0;
}
function lu(e) {
	return cu(e) && e.nodeType === iu && "host" in e;
}
function uu(e, t) {
	if (!e || !t || !au(e) || !au(t)) return !1;
	let n = t.getRootNode?.();
	if (e === t || e.contains(t)) return !0;
	if (n && lu(n)) {
		let n = t;
		for (; n;) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	return !1;
}
function du(e) {
	return ou(e) ? e : su(e) ? e.document : e?.ownerDocument ?? document;
}
function fu(e) {
	return lu(e) ? fu(e.host) : ou(e) ? e.defaultView ?? window : au(e) ? e.ownerDocument?.defaultView ?? window : window;
}
function pu(e) {
	let t = e.activeElement;
	for (; t?.shadowRoot;) {
		let e = t.shadowRoot.activeElement;
		if (e === t) break;
		t = e;
	}
	return t;
}
// node_modules/.pnpm/svelte-toolbelt@0.10.7_svelte@5.58.0/node_modules/svelte-toolbelt/dist/utils/dom-context.svelte.js
var mu = class {
	element;
	#e = C.derived(() => this.element.current ? this.element.current.getRootNode() ?? document : document);
	get root() {
		return C.get(this.#e);
	}
	set root(e) {
		C.set(this.#e, e);
	}
	constructor(e) {
		this.element = typeof e == "function" ? V(e) : e;
	}
	getDocument = () => du(this.root);
	getWindow = () => this.getDocument().defaultView ?? window;
	getActiveElement = () => pu(this.root);
	isActiveElement = (e) => e === this.getActiveElement();
	getElementById(e) {
		return this.root.getElementById(e);
	}
	querySelector = (e) => this.root ? this.root.querySelector(e) : null;
	querySelectorAll = (e) => this.root ? this.root.querySelectorAll(e) : [];
	setTimeout = (e, t) => this.getWindow().setTimeout(e, t);
	clearTimeout = (e) => this.getWindow().clearTimeout(e);
};
// node_modules/.pnpm/svelte-toolbelt@0.10.7_svelte@5.58.0/node_modules/svelte-toolbelt/dist/utils/attach-ref.js
function K(e, t) {
	return { [er()]: (n) => Jc(e) ? (e.current = n, P(() => t?.(n)), () => {
		"isConnected" in n && n.isConnected || (e.current = null, t?.(null));
	}) : (e(n), P(() => t?.(n)), () => {
		"isConnected" in n && n.isConnected || (e(null), t?.(null));
	}) };
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/attrs.js
function hu(e) {
	return e ? "true" : "false";
}
function gu(e) {
	return e ? "" : void 0;
}
function _u(e) {
	return e ? !0 : void 0;
}
function vu(e) {
	return e ? "open" : "closed";
}
function yu(e) {
	return e === "starting" ? { "data-starting-style": "" } : e === "ending" ? { "data-ending-style": "" } : {};
}
function bu(e, t) {
	return t ? "mixed" : e ? "true" : "false";
}
var xu = class {
	#e;
	#t;
	attrs;
	constructor(e) {
		this.#e = e.getVariant ? e.getVariant() : null, this.#t = this.#e ? `data-${this.#e}-` : `data-${e.component}-`, this.getAttr = this.getAttr.bind(this), this.selector = this.selector.bind(this), this.attrs = Object.fromEntries(e.parts.map((e) => [e, this.getAttr(e)]));
	}
	getAttr(e, t) {
		return t ? `data-${t}-${e}` : `${this.#t}${e}`;
	}
	selector(e, t) {
		return `[${this.getAttr(e, t)}]`;
	}
};
function Su(e) {
	let t = new xu(e);
	return {
		...t.attrs,
		selector: t.selector,
		getAttr: t.getAttr
	};
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/kbd-constants.js
var Cu = "ArrowDown", wu = "ArrowLeft", Tu = "ArrowRight", Eu = "ArrowUp", Du = "Enter", Ou = "Home", ku = "PageDown", Au = "PageUp";
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/locale.js
function ju(e) {
	return window.getComputedStyle(e).getPropertyValue("direction");
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/get-directional-keys.js
var Mu = [
	Cu,
	Au,
	Ou
], Nu = [
	Eu,
	ku,
	"End"
];
[...Mu, ...Nu];
function Pu(e = "ltr", t = "horizontal") {
	return {
		horizontal: e === "rtl" ? wu : Tu,
		vertical: Cu
	}[t];
}
function Fu(e = "ltr", t = "horizontal") {
	return {
		horizontal: e === "rtl" ? Tu : wu,
		vertical: Eu
	}[t];
}
function Iu(e = "ltr", t = "horizontal") {
	return ["ltr", "rtl"].includes(e) || (e = "ltr"), ["horizontal", "vertical"].includes(t) || (t = "horizontal"), {
		nextKey: Pu(e, t),
		prevKey: Fu(e, t)
	};
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/is.js
var Lu = typeof document < "u", Ru = zu();
function zu() {
	return Lu && window?.navigator?.userAgent && (/iP(ad|hone|od)/.test(window.navigator.userAgent) || window?.navigator?.maxTouchPoints > 2 && /iPad|Macintosh/.test(window?.navigator.userAgent));
}
function Bu(e) {
	return e instanceof HTMLElement;
}
function Vu(e) {
	return e instanceof Element;
}
function Hu(e) {
	return e instanceof Element || e instanceof SVGElement;
}
function Uu(e) {
	return e !== null;
}
function Wu(e) {
	return e instanceof HTMLInputElement && "select" in e;
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/css-escape.js
function Gu(e) {
	if (typeof CSS < "u" && typeof CSS.escape == "function") return CSS.escape(e);
	let t = e.length, n = -1, r, i = "", a = e.charCodeAt(0);
	if (t === 1 && a === 45) return "\\" + e;
	for (; ++n < t;) r = e.charCodeAt(n), i += r === 0 ? "�" : r >= 1 && r <= 31 || r === 127 || n === 0 && r >= 48 && r <= 57 || n === 1 && r >= 48 && r <= 57 && a === 45 ? "\\" + r.toString(16) + " " : r >= 128 || r === 45 || r === 95 || r >= 48 && r <= 57 || r >= 65 && r <= 90 || r >= 97 && r <= 122 ? e.charAt(n) : "\\" + e.charAt(n);
	return i;
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/roving-focus-group.js
var Ku = class {
	#e;
	#t = $c(null);
	constructor(e) {
		this.#e = e;
	}
	getCandidateNodes() {
		if (!this.#e.rootNode.current) return [];
		if (this.#e.candidateSelector) {
			let e = Array.from(this.#e.rootNode.current.querySelectorAll(this.#e.candidateSelector));
			return this.#n(this.#e.rootNode.current, e);
		}
		if (this.#e.candidateAttr) {
			let e = Array.from(this.#e.rootNode.current.querySelectorAll(`[${this.#e.candidateAttr}]:not([data-disabled])`));
			return this.#n(this.#e.rootNode.current, e);
		}
		return [];
	}
	#n(e, t) {
		let n = this.#e.rootAttr;
		if (!n) return t;
		let r = `[${n}]`;
		return t.filter((t) => t.closest(r) === e);
	}
	focusFirstCandidate() {
		let e = this.getCandidateNodes();
		e.length && e[0]?.focus();
	}
	handleKeydown(e, t, n = !1) {
		let r = this.#e.rootNode.current;
		if (!r || !e) return;
		let i = this.getCandidateNodes();
		if (!i.length) return;
		let a = i.indexOf(e), { nextKey: o, prevKey: s } = Iu(ju(r), this.#e.orientation.current), c = this.#e.loop.current, l = {
			[o]: a + 1,
			[s]: a - 1,
			[Ou]: 0,
			End: i.length - 1
		};
		if (n) {
			let e = o === "ArrowDown" ? Tu : Cu, t = s === "ArrowUp" ? wu : Eu;
			l[e] = a + 1, l[t] = a - 1;
		}
		let u = l[t.key];
		if (u === void 0) return;
		t.preventDefault(), u < 0 && c ? u = i.length - 1 : u === i.length && c && (u = 0);
		let d = i[u];
		if (d) return d.focus(), this.#t.current = d.id, this.#e.onCandidateFocus?.(d), d;
	}
	getTabIndex(e) {
		let t = this.getCandidateNodes(), n = this.#t.current !== null;
		return e && !n && t[0] === e ? (this.#t.current = e.id, 0) : e?.id === this.#t.current ? 0 : -1;
	}
	setCurrentTabStopId(e) {
		this.#t.current = e;
	}
	focusCurrentTabStop() {
		let e = this.#t.current;
		if (!e) return;
		let t = this.#e.rootNode.current?.querySelector(`#${Gu(e)}`);
		t && Bu(t) && t.focus();
	}
}, qu = class {
	#e;
	#t = null;
	#n = null;
	#r = 0;
	constructor(e) {
		this.#e = e, $l(() => this.#i());
	}
	#i() {
		this.#t !== null && (window.cancelAnimationFrame(this.#t), this.#t = null), this.#n?.disconnect(), this.#n = null, this.#r++;
	}
	run(e) {
		this.#i();
		let t = this.#r, n = () => {
			t === this.#r && this.#a(e);
		}, r = () => {
			if (t !== this.#r) return;
			let i = this.#e.ref.current;
			if (!i) return;
			if (typeof i.getAnimations != "function") {
				this.#a(e);
				return;
			}
			let a = i.getAnimations();
			a.length === 0 ? n() : Promise.all(a.map((e) => e.finished)).then(() => {
				n();
			}).catch(() => {
				t === this.#r && (i.getAnimations().some((e) => e.pending || e.playState !== "finished") ? r() : n());
			});
		}, i = () => {
			this.#t = window.requestAnimationFrame(() => {
				this.#t = null, r();
			});
		};
		this.#e.afterTick.current ? this.#t = window.requestAnimationFrame(() => {
			this.#t = null;
			let e = "data-starting-style", n = this.#e.ref.current;
			n && (n.hasAttribute(e) ? (this.#n = new MutationObserver(() => {
				t === this.#r && (n.hasAttribute(e) || (this.#n?.disconnect(), this.#n = null, i()));
			}), this.#n.observe(n, {
				attributes: !0,
				attributeFilter: [e]
			})) : i());
		}) : i();
	}
	#a(e) {
		let t = this.#r, n = () => {
			t === this.#r && e();
		};
		this.#e.afterTick.current ? tu(n) : n();
	}
}, Ju = class {
	#e;
	#t;
	#n;
	#r = C.state(!1);
	#i = C.state(void 0);
	#a = !1;
	#o = null;
	constructor(e) {
		this.#e = e, C.set(this.#r, e.open.current, !0), this.#t = e.enabled ?? !0, this.#n = new qu({
			ref: this.#e.ref,
			afterTick: this.#e.open
		}), $l(() => this.#s()), G(() => this.#e.open.current, (e) => {
			!this.#a && (this.#a = !0, e === C.get(this.#r)) || (this.#s(), !e && this.#e.shouldSkipExitAnimation?.() ? (C.set(this.#r, !1), C.set(this.#i, void 0), this.#e.onComplete?.()) : (e && C.set(this.#r, !0), C.set(this.#i, e ? "starting" : "ending", !0), e && (this.#o = window.requestAnimationFrame(() => {
				this.#o = null, this.#e.open.current && C.set(this.#i, void 0);
			})), this.#t ? this.#n.run(() => {
				e === this.#e.open.current && (this.#e.open.current || C.set(this.#r, !1), C.set(this.#i, void 0), this.#e.onComplete?.());
			}) : (e || C.set(this.#r, !1), C.set(this.#i, void 0), this.#e.onComplete?.())));
		});
	}
	get shouldRender() {
		return C.get(this.#r);
	}
	get transitionStatus() {
		return C.get(this.#i);
	}
	#s() {
		this.#o !== null && (window.cancelAnimationFrame(this.#o), this.#o = null);
	}
};
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/noop.js
function q() {}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/create-id.js
function J(e, t) {
	return t === void 0 ? `bits-${e}` : `bits-${e}-${t}`;
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/dialog/dialog.svelte.js
var Yu = Su({
	component: "dialog",
	parts: [
		"content",
		"trigger",
		"overlay",
		"title",
		"description",
		"close",
		"cancel",
		"action"
	]
}), Xu = new W("Dialog.Root | AlertDialog.Root"), Zu = class e {
	static create(t) {
		let n = Xu.getOr(null);
		return Xu.set(new e(t, n));
	}
	opts;
	#e = C.state(null);
	get triggerNode() {
		return C.get(this.#e);
	}
	set triggerNode(e) {
		C.set(this.#e, e, !0);
	}
	#t = C.state(null);
	get contentNode() {
		return C.get(this.#t);
	}
	set contentNode(e) {
		C.set(this.#t, e, !0);
	}
	#n = C.state(null);
	get overlayNode() {
		return C.get(this.#n);
	}
	set overlayNode(e) {
		C.set(this.#n, e, !0);
	}
	#r = C.state(null);
	get descriptionNode() {
		return C.get(this.#r);
	}
	set descriptionNode(e) {
		C.set(this.#r, e, !0);
	}
	#i = C.state(void 0);
	get contentId() {
		return C.get(this.#i);
	}
	set contentId(e) {
		C.set(this.#i, e, !0);
	}
	#a = C.state(void 0);
	get titleId() {
		return C.get(this.#a);
	}
	set titleId(e) {
		C.set(this.#a, e, !0);
	}
	#o = C.state(void 0);
	get triggerId() {
		return C.get(this.#o);
	}
	set triggerId(e) {
		C.set(this.#o, e, !0);
	}
	#s = C.state(void 0);
	get descriptionId() {
		return C.get(this.#s);
	}
	set descriptionId(e) {
		C.set(this.#s, e, !0);
	}
	#c = C.state(null);
	get cancelNode() {
		return C.get(this.#c);
	}
	set cancelNode(e) {
		C.set(this.#c, e, !0);
	}
	#l = C.state(0);
	get nestedOpenCount() {
		return C.get(this.#l);
	}
	set nestedOpenCount(e) {
		C.set(this.#l, e, !0);
	}
	depth;
	parent;
	contentPresence;
	overlayPresence;
	constructor(e, t) {
		this.opts = e, this.parent = t, this.depth = t ? t.depth + 1 : 0, this.handleOpen = this.handleOpen.bind(this), this.handleClose = this.handleClose.bind(this), this.contentPresence = new Ju({
			ref: V(() => this.contentNode),
			open: this.opts.open,
			enabled: !0,
			onComplete: () => {
				this.opts.onOpenChangeComplete.current(this.opts.open.current);
			}
		}), this.overlayPresence = new Ju({
			ref: V(() => this.overlayNode),
			open: this.opts.open,
			enabled: !0
		}), G(() => this.opts.open.current, (e) => {
			this.parent && (e ? this.parent.incrementNested() : this.parent.decrementNested());
		}, { lazy: !0 }), $l(() => {
			this.opts.open.current && this.parent?.decrementNested();
		});
	}
	handleOpen() {
		this.opts.open.current || (this.opts.open.current = !0);
	}
	handleClose() {
		this.opts.open.current && (this.opts.open.current = !1);
	}
	getBitsAttr = (e) => Yu.getAttr(e, this.opts.variant.current);
	incrementNested() {
		this.nestedOpenCount++, this.parent?.incrementNested();
	}
	decrementNested() {
		this.nestedOpenCount !== 0 && (this.nestedOpenCount--, this.parent?.decrementNested());
	}
	#u = C.derived(() => ({ "data-state": vu(this.opts.open.current) }));
	get sharedProps() {
		return C.get(this.#u);
	}
	set sharedProps(e) {
		C.set(this.#u, e);
	}
}, Qu = class e {
	static create(t) {
		return new e(t, Xu.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = K(this.opts.ref), this.onclick = this.onclick.bind(this), this.onkeydown = this.onkeydown.bind(this);
	}
	onclick(e) {
		this.opts.disabled.current || e.button > 0 || this.root.handleClose();
	}
	onkeydown(e) {
		this.opts.disabled.current || (e.key === " " || e.key === "Enter") && (e.preventDefault(), this.root.handleClose());
	}
	#e = C.derived(() => ({
		id: this.opts.id.current,
		[this.root.getBitsAttr(this.opts.variant.current)]: "",
		onclick: this.onclick,
		onkeydown: this.onkeydown,
		disabled: this.opts.disabled.current ? !0 : void 0,
		tabindex: 0,
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return C.get(this.#e);
	}
	set props(e) {
		C.set(this.#e, e);
	}
}, $u = class e {
	static create(t) {
		return new e(t, Xu.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.root.titleId = this.opts.id.current, this.attachment = K(this.opts.ref), G.pre(() => this.opts.id.current, (e) => {
			this.root.titleId = e;
		});
	}
	#e = C.derived(() => ({
		id: this.opts.id.current,
		role: "heading",
		"aria-level": this.opts.level.current,
		[this.root.getBitsAttr("title")]: "",
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return C.get(this.#e);
	}
	set props(e) {
		C.set(this.#e, e);
	}
}, ed = class e {
	static create(t) {
		return new e(t, Xu.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.root.descriptionId = this.opts.id.current, this.attachment = K(this.opts.ref, (e) => {
			this.root.descriptionNode = e;
		}), G.pre(() => this.opts.id.current, (e) => {
			this.root.descriptionId = e;
		});
	}
	#e = C.derived(() => ({
		id: this.opts.id.current,
		[this.root.getBitsAttr("description")]: "",
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return C.get(this.#e);
	}
	set props(e) {
		C.set(this.#e, e);
	}
}, td = class e {
	static create(t) {
		return new e(t, Xu.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = K(this.opts.ref, (e) => {
			this.root.contentNode = e, this.root.contentId = e?.id;
		});
	}
	#e = C.derived(() => ({ open: this.root.opts.open.current }));
	get snippetProps() {
		return C.get(this.#e);
	}
	set snippetProps(e) {
		C.set(this.#e, e);
	}
	#t = C.derived(() => ({
		id: this.opts.id.current,
		role: this.root.opts.variant.current === "alert-dialog" ? "alertdialog" : "dialog",
		"aria-modal": "true",
		"aria-describedby": this.root.descriptionId,
		"aria-labelledby": this.root.titleId,
		[this.root.getBitsAttr("content")]: "",
		style: {
			pointerEvents: "auto",
			outline: this.root.opts.variant.current === "alert-dialog" ? "none" : void 0,
			"--bits-dialog-depth": this.root.depth,
			"--bits-dialog-nested-count": this.root.nestedOpenCount,
			contain: "layout style"
		},
		tabindex: this.root.opts.variant.current === "alert-dialog" ? -1 : void 0,
		"data-nested-open": gu(this.root.nestedOpenCount > 0),
		"data-nested": gu(this.root.parent !== null),
		...yu(this.root.contentPresence.transitionStatus),
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return C.get(this.#t);
	}
	set props(e) {
		C.set(this.#t, e);
	}
	get shouldRender() {
		return this.root.contentPresence.shouldRender;
	}
}, nd = class e {
	static create(t) {
		return new e(t, Xu.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = K(this.opts.ref, (e) => this.root.overlayNode = e);
	}
	#e = C.derived(() => ({ open: this.root.opts.open.current }));
	get snippetProps() {
		return C.get(this.#e);
	}
	set snippetProps(e) {
		C.set(this.#e, e);
	}
	#t = C.derived(() => ({
		id: this.opts.id.current,
		[this.root.getBitsAttr("overlay")]: "",
		style: {
			pointerEvents: "auto",
			"--bits-dialog-depth": this.root.depth,
			"--bits-dialog-nested-count": this.root.nestedOpenCount
		},
		"data-nested-open": gu(this.root.nestedOpenCount > 0),
		"data-nested": gu(this.root.parent !== null),
		...yu(this.root.overlayPresence.transitionStatus),
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return C.get(this.#t);
	}
	set props(e) {
		C.set(this.#t, e);
	}
	get shouldRender() {
		return this.root.overlayPresence.shouldRender;
	}
}, rd = class e {
	static create(t) {
		return new e(t, Xu.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = K(this.opts.ref, (e) => this.root.cancelNode = e), this.onclick = this.onclick.bind(this), this.onkeydown = this.onkeydown.bind(this);
	}
	onclick(e) {
		this.opts.disabled.current || e.button > 0 || this.root.handleClose();
	}
	onkeydown(e) {
		this.opts.disabled.current || (e.key === " " || e.key === "Enter") && (e.preventDefault(), this.root.handleClose());
	}
	#e = C.derived(() => ({
		id: this.opts.id.current,
		[this.root.getBitsAttr("cancel")]: "",
		onclick: this.onclick,
		onkeydown: this.onkeydown,
		tabindex: 0,
		disabled: this.opts.disabled.current,
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return C.get(this.#e);
	}
	set props(e) {
		C.set(this.#e, e);
	}
};
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/alert-dialog/components/alert-dialog.svelte
function id(e, t) {
	C.push(t, !0);
	let n = C.prop(t, "open", 15, !1), r = C.prop(t, "onOpenChange", 3, q), i = C.prop(t, "onOpenChangeComplete", 3, q);
	Zu.create({
		variant: V(() => "alert-dialog"),
		open: V(() => n(), (e) => {
			n(e), r()(e);
		}),
		onOpenChangeComplete: V(() => i())
	});
	var a = C.comment(), o = C.first_child(a);
	C.snippet(o, () => t.children ?? C.noop), C.append(e, a), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/dialog/components/dialog-title.svelte
var ad = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"child",
	"children",
	"level"
]), od = C.from_html("<div><!></div>");
function sd(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "id", 19, () => J(n)), i = C.prop(t, "ref", 15, null), a = C.prop(t, "level", 3, 2), o = C.rest_props(t, ad), s = $u.create({
		id: V(() => r()),
		level: V(() => a()),
		ref: V(() => i(), (e) => i(e))
	}), c = C.derived(() => U(o, s.props));
	var l = C.comment(), u = C.first_child(l), d = (e) => {
		var n = C.comment(), r = C.first_child(n);
		C.snippet(r, () => t.child, () => ({ props: C.get(c) })), C.append(e, n);
	}, f = (e) => {
		var n = od();
		C.attribute_effect(n, () => ({ ...C.get(c) }));
		var r = C.child(n);
		C.snippet(r, () => t.children ?? C.noop), C.reset(n), C.append(e, n);
	};
	C.if(u, (e) => {
		t.child ? e(d) : e(f, -1);
	}), C.append(e, l), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/alert-dialog/components/alert-dialog-cancel.svelte
var cd = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"children",
	"child",
	"disabled"
]), ld = C.from_html("<button><!></button>");
function ud(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "id", 19, () => J(n)), i = C.prop(t, "ref", 15, null), a = C.prop(t, "disabled", 3, !1), o = C.rest_props(t, cd), s = rd.create({
		id: V(() => r()),
		ref: V(() => i(), (e) => i(e)),
		disabled: V(() => !!a())
	}), c = C.derived(() => U(o, s.props));
	var l = C.comment(), u = C.first_child(l), d = (e) => {
		var n = C.comment(), r = C.first_child(n);
		C.snippet(r, () => t.child, () => ({ props: C.get(c) })), C.append(e, n);
	}, f = (e) => {
		var n = ld();
		C.attribute_effect(n, () => ({ ...C.get(c) }));
		var r = C.child(n);
		C.snippet(r, () => t.children ?? C.noop), C.reset(n), C.append(e, n);
	};
	C.if(u, (e) => {
		t.child ? e(d) : e(f, -1);
	}), C.append(e, l), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/portal/portal-consumer.svelte
function dd(e, t) {
	var n = C.comment(), r = C.first_child(n);
	C.key(r, () => t.children, (e) => {
		var n = C.comment(), r = C.first_child(n);
		C.snippet(r, () => t.children ?? C.noop), C.append(e, n);
	}), C.append(e, n);
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/config/bits-config.js
var fd = new W("BitsConfig");
function pd() {
	let e = new md(null, {});
	return fd.getOr(e).opts;
}
var md = class {
	opts;
	constructor(e, t) {
		let n = hd(e, t);
		this.opts = {
			dir: n((e) => e.dir),
			defaultPortalTo: n((e) => e.defaultPortalTo),
			defaultLocale: n((e) => e.defaultLocale)
		};
	}
};
function hd(e, t) {
	return (n) => V(() => {
		let r = n(t)?.current;
		if (r !== void 0) return r;
		if (e !== null) return n(e.opts)?.current;
	});
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/config/prop-resolvers.js
function gd(e, t) {
	return (n) => {
		let r = pd();
		return V(() => {
			let i = n();
			if (i !== void 0) return i;
			let a = e(r).current;
			return a === void 0 ? t : a;
		});
	};
}
var _d = gd((e) => e.defaultPortalTo, "body"), vd = gd((e) => e.dir, "ltr");
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/portal/portal.svelte
function yd(e, t) {
	C.push(t, !0);
	let n = _d(() => t.to), r = E(), i = C.derived(a);
	function a() {
		if (!Lu || t.disabled) return null;
		let e = null;
		return e = typeof n.current == "string" ? document.querySelector(n.current) : n.current, e;
	}
	let o;
	function s() {
		o &&= (N(o), null);
	}
	G([() => C.get(i), () => t.disabled], ([e, n]) => {
		if (!e || n) s();
		else return o = k(dd, {
			target: e,
			props: { children: t.children },
			context: r
		}), () => {
			s();
		};
	});
	var c = C.comment(), l = C.first_child(c), u = (e) => {
		var n = C.comment(), r = C.first_child(n);
		C.snippet(r, () => t.children ?? C.noop), C.append(e, n);
	};
	C.if(l, (e) => {
		t.disabled && e(u);
	}), C.append(e, c), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/events.js
var bd = class {
	eventName;
	options;
	constructor(e, t = {
		bubbles: !0,
		cancelable: !0
	}) {
		this.eventName = e, this.options = t;
	}
	createEvent(e) {
		return new CustomEvent(this.eventName, {
			...this.options,
			detail: e
		});
	}
	dispatch(e, t) {
		let n = this.createEvent(t);
		return e.dispatchEvent(n), n;
	}
	listen(e, t, n) {
		return R(e, this.eventName, (e) => {
			t(e);
		}, n);
	}
}, xd = /* @__PURE__ */ new WeakMap();
function Sd(e, t = e.composedPath()) {
	xd.set(e, t);
}
function Cd(e) {
	return xd.get(e) ?? e.composedPath();
}
function wd(e, t) {
	return t ? Hu(e.target) && t.contains(e.target) || Cd(e).includes(t) : !1;
}
function Td(e, t) {
	for (let n of Cd(e)) if (Hu(n) && n.matches(t)) return n;
	return Hu(e.target) ? e.target.closest(t) : null;
}
function Ed(e, t) {
	Sd(t, Cd(e));
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/debounce.js
function Dd(e, t = 500) {
	let n = null, r = null, i = (...e) => {
		i.destroy(), r = e, n = setTimeout(i.flush, t);
	};
	return i.flush = () => {
		if (r === null) return;
		let t = r;
		i.destroy(), e(...t);
	}, i.destroy = () => {
		n !== null && (clearTimeout(n), n = null), r = null;
	}, i;
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/elements.js
function Od(e, t) {
	return e === t || e.contains(t);
}
function kd(e) {
	return e?.ownerDocument ?? document;
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/dom.js
function Ad(e, t) {
	let { clientX: n, clientY: r } = e, i = t.getBoundingClientRect();
	return n < i.left || n > i.right || r < i.top || r > i.bottom;
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/menu/context-menu-attributes.js
var jd = "data-context-menu-trigger", Md = "data-context-menu-content";
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/dismissible-layer/use-dismissable-layer.svelte.js
globalThis.bitsDismissableLayers ??= /* @__PURE__ */ new Map();
var Nd = class e {
	static create(t) {
		return new e(t);
	}
	opts;
	#e = q;
	#t = () => !1;
	#n = null;
	#r = H("close");
	#i = { pointerdown: !1 };
	#a = !1;
	#o = null;
	#s = !1;
	#c = void 0;
	#l = q;
	#u = q;
	#d = !1;
	constructor(e) {
		this.opts = e, C.user_pre_effect(() => {
			this.#r.current = e.interactOutsideBehavior.current, this.#e = e.onInteractOutside.current, this.#l = e.onFocusOutside.current, this.#t = e.isValidEvent.current, this.#n = e.ref.current;
		});
		let t = q, n = null, r = () => {
			n = null, this.#x(), globalThis.bitsDismissableLayers.delete(this), this.#g.destroy(), this.#u(), t();
		};
		G([() => this.opts.enabled.current, () => this.opts.ref.current], ([e, i]) => {
			let a = e ? i : null;
			n !== a && (r(), a && (n = a, this.#c = kd(a), globalThis.bitsDismissableLayers.set(this, this.#r), t = this.#p()));
		}), $l(() => {
			this.#d = !0, r();
		});
	}
	#f = (e) => {
		e.defaultPrevented || this.#d || !this.#n || tu(() => {
			this.#d || this.#n && !this.#b(e.target) && e.target && !this.#s && this.#l?.(e);
		});
	};
	#p() {
		let e = this.#c, t = (e) => {
			P(() => {
				this.#g.flush(), this.#_(e), this.#y(e);
			});
		}, n = (e) => {
			e.cancelBubble || e !== this.#o || (this.#v(e), e.pointerType === "touch" ? (this.#g.destroy(), this.#h(e)) : this.#g(e));
		};
		return e.addEventListener("pointerdown", t, !0), e.addEventListener("pointerdown", n), Pl(() => e.removeEventListener("pointerdown", t, !0), () => e.removeEventListener("pointerdown", n), R(e, "focusin", this.#f));
	}
	#m = (e) => {
		let t = e;
		t.defaultPrevented && (t = Ld(e)), this.#e(e);
	};
	#h = (e) => {
		if (!this.#n) {
			this.#u();
			return;
		}
		let t = this.#t(e, this.#n) || Id(e, this.#n);
		if (!this.#a || this.#S() || !t) {
			this.#u();
			return;
		}
		let n = e;
		if (n.defaultPrevented && (n = Ld(n)), this.#r.current !== "close" && this.#r.current !== "defer-otherwise-close") this.#u();
		else if (e.pointerType === "touch") {
			this.#u();
			let e = null, t = q, n = (e) => {
				t(), this.#m(e);
			};
			t = Pl(R(this.#c, "click", n, { once: !0 }), R(this.#c, "click", (t) => {
				Sd(t), e = setTimeout(() => n(t), 0);
			}, {
				once: !0,
				capture: !0
			}), () => {
				e !== null && clearTimeout(e), e = null;
			}), this.#u = t;
		} else this.#e(n);
	};
	#g = Dd(this.#h, 10);
	#_ = (e) => {
		this.#i[e.type] = !0;
	};
	#v = (e) => {
		this.#i[e.type] = !1;
	};
	#y = (e) => {
		this.#o = e, Sd(e), this.#n && (this.#a = Fd(this));
	};
	#b = (e) => this.#n ? Od(this.#n, e) : !1;
	#x = () => {
		for (let e in this.#i) this.#i[e] = !1;
		this.#a = !1, this.#o = null;
	};
	#S() {
		return Object.values(this.#i).some(Boolean);
	}
	#C = () => {
		this.#s = !0;
	};
	#w = () => {
		this.#s = !1;
	};
	props = {
		onfocuscapture: this.#C,
		onblurcapture: this.#w
	};
};
function Pd(e = [...globalThis.bitsDismissableLayers]) {
	return e.findLast(([e, { current: t }]) => t === "close" || t === "ignore");
}
function Fd(e) {
	let t = [...globalThis.bitsDismissableLayers], n = Pd(t);
	if (n) return n[0] === e;
	let [r] = t[0];
	return r === e;
}
function Id(e, t) {
	let n = e.target;
	if (!Hu(n)) return !1;
	let r = !!Td(e, `[${jd}]`), i = !!t.closest(`[${Md}]`);
	return "button" in e && e.button > 0 && !r ? !1 : "button" in e && e.button === 0 && r && i ? !0 : r && i ? !1 : kd(n).documentElement.contains(n) && !wd(e, t) && Ad(e, t);
}
function Ld(e) {
	let t = e.currentTarget, n = e.target, r;
	r = e instanceof PointerEvent ? new PointerEvent(e.type, e) : new PointerEvent("pointerdown", e);
	let i = !1, a = new Proxy(r, { get: (r, a) => {
		if (a === "currentTarget") return t;
		if (a === "target") return n;
		if (a === "preventDefault") return () => {
			i = !0, typeof r.preventDefault == "function" && r.preventDefault();
		};
		if (a === "defaultPrevented") return i;
		if (a in r) {
			let e = r[a];
			return typeof e == "function" ? e.bind(r) : e;
		}
		let o = e[a];
		return typeof o == "function" ? o.bind(e) : o;
	} });
	return Ed(e, a), a;
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/dismissible-layer/dismissible-layer.svelte
function Rd(e, t) {
	C.push(t, !0);
	let n = C.prop(t, "interactOutsideBehavior", 3, "close"), r = C.prop(t, "onInteractOutside", 3, q), i = C.prop(t, "onFocusOutside", 3, q), a = C.prop(t, "isValidEvent", 3, () => !1), o = Nd.create({
		id: V(() => t.id),
		interactOutsideBehavior: V(() => n()),
		onInteractOutside: V(() => r()),
		enabled: V(() => t.enabled),
		onFocusOutside: V(() => i()),
		isValidEvent: V(() => a()),
		ref: P(() => t.ref)
	});
	var s = C.comment(), c = C.first_child(s);
	C.snippet(c, () => t.children ?? C.noop, () => ({ props: o.props })), C.append(e, s), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/escape-layer/use-escape-layer.svelte.js
globalThis.bitsEscapeLayers ??= /* @__PURE__ */ new Map();
var zd = class e {
	static create(t) {
		return new e(t);
	}
	opts;
	domContext;
	constructor(e) {
		this.opts = e, this.domContext = new mu(this.opts.ref);
		let t = q;
		G(() => e.enabled.current, (n) => (n && (globalThis.bitsEscapeLayers.set(this, e.escapeKeydownBehavior), t = this.#e()), () => {
			t(), globalThis.bitsEscapeLayers.delete(this);
		}));
	}
	#e = () => R(this.domContext.getDocument(), "keydown", this.#t, { passive: !1 });
	#t = (e) => {
		if (e.key !== "Escape" || !Bd(this)) return;
		let t = new KeyboardEvent(e.type, e);
		e.preventDefault();
		let n = this.opts.escapeKeydownBehavior.current;
		(n === "close" || n === "defer-otherwise-close") && this.opts.onEscapeKeydown.current(t);
	};
};
function Bd(e) {
	let t = [...globalThis.bitsEscapeLayers], n = t.findLast(([e, { current: t }]) => t === "close" || t === "ignore");
	if (n) return n[0] === e;
	let [r] = t[0];
	return r === e;
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/escape-layer/escape-layer.svelte
function Vd(e, t) {
	C.push(t, !0);
	let n = C.prop(t, "escapeKeydownBehavior", 3, "close"), r = C.prop(t, "onEscapeKeydown", 3, q);
	zd.create({
		escapeKeydownBehavior: V(() => n()),
		onEscapeKeydown: V(() => r()),
		enabled: V(() => t.enabled),
		ref: P(() => t.ref)
	});
	var i = C.comment(), a = C.first_child(i);
	C.snippet(a, () => t.children ?? C.noop), C.append(e, i), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/focus-scope/focus-scope-manager.js
var Hd = class e {
	static instance;
	#e = H([]);
	#t = /* @__PURE__ */ new WeakMap();
	#n = /* @__PURE__ */ new WeakMap();
	static getInstance() {
		return this.instance ||= new e(), this.instance;
	}
	register(e) {
		let t = this.getActive();
		t && t !== e && t.pause();
		let n = pu(document);
		n && n !== document.body && this.#n.set(e, n), this.#e.current = this.#e.current.filter((t) => t !== e), this.#e.current.unshift(e), e.resume();
	}
	unregister(e) {
		this.#e.current = this.#e.current.filter((t) => t !== e);
		let t = this.getActive();
		t && t.resume();
	}
	getActive() {
		return this.#e.current[0];
	}
	setFocusMemory(e, t) {
		this.#t.set(e, t);
	}
	getFocusMemory(e) {
		return this.#t.get(e);
	}
	isActiveScope(e) {
		return this.getActive() === e;
	}
	setPreFocusMemory(e, t) {
		this.#n.set(e, t);
	}
	getPreFocusMemory(e) {
		return this.#n.get(e);
	}
	clearPreFocusMemory(e) {
		this.#n.delete(e);
	}
}, Ud = [
	"input:not([inert]):not([inert] *)",
	"select:not([inert]):not([inert] *)",
	"textarea:not([inert]):not([inert] *)",
	"a[href]:not([inert]):not([inert] *)",
	"area[href]:not([inert]):not([inert] *)",
	"button:not([inert]):not([inert] *)",
	"[tabindex]:not(slot):not([inert]):not([inert] *)",
	"audio[controls]:not([inert]):not([inert] *)",
	"video[controls]:not([inert]):not([inert] *)",
	"[contenteditable]:not([contenteditable=\"false\"]):not([inert]):not([inert] *)",
	"details>summary:first-of-type:not([inert]):not([inert] *)",
	"details:not([inert]):not([inert] *)"
], Wd = /* #__PURE__ */ Ud.join(","), Gd = typeof Element > "u", Kd = Gd ? function() {} : Element.prototype.matches || Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector, qd = !Gd && Element.prototype.getRootNode ? function(e) {
	return e == null || e.getRootNode == null ? void 0 : e.getRootNode();
} : function(e) {
	return e?.ownerDocument;
}, Jd = function(e, t) {
	t === void 0 && (t = !0);
	var n = e == null || e.getAttribute == null ? void 0 : e.getAttribute("inert");
	return n === "" || n === "true" || t && e && (typeof e.closest == "function" ? e.closest("[inert]") : Jd(e.parentNode));
}, Yd = function(e) {
	var t, n = e == null || e.getAttribute == null || (t = e.getAttribute("contenteditable")) == null ? void 0 : t.toLowerCase();
	return n === "" || n === "true" || n === "plaintext-only";
}, Xd = function(e, t, n) {
	if (Jd(e)) return [];
	var r = Array.prototype.slice.apply(e.querySelectorAll(Wd));
	return t && Kd.call(e, Wd) && r.unshift(e), r = r.filter(n), r;
}, Zd = function(e, t, n) {
	for (var r = [], i = Array.from(e); i.length;) {
		var a = i.shift();
		if (!Jd(a, !1)) {
			if (a.tagName === "SLOT") {
				var o = a.assignedElements(), s = Zd(o.length ? o : a.children, !0, n);
				n.flatten ? r.push.apply(r, s) : r.push({
					scopeParent: a,
					candidates: s
				});
			} else {
				Kd.call(a, Wd) && n.filter(a) && (t || !e.includes(a)) && r.push(a);
				var c = a.shadowRoot || typeof n.getShadowRoot == "function" && n.getShadowRoot(a), l = !Jd(c, !1) && (!n.shadowRootFilter || n.shadowRootFilter(a));
				if (c && l) {
					var u = Zd(c === !0 ? a.children : c.children, !0, n);
					n.flatten ? r.push.apply(r, u) : r.push({
						scopeParent: a,
						candidates: u
					});
				} else i.unshift.apply(i, a.children);
			}
		}
	}
	return r;
}, Qd = function(e) {
	return !isNaN(parseInt(e.getAttribute("tabindex"), 10));
}, $d = function(e) {
	if (!e) throw Error("No node provided");
	return e.tabIndex < 0 && (/^(AUDIO|VIDEO|DETAILS)$/.test(e.tagName) || Yd(e)) && !Qd(e) ? 0 : e.tabIndex;
}, ef = function(e, t) {
	var n = $d(e);
	return n < 0 && t && !Qd(e) ? 0 : n;
}, tf = function(e, t) {
	return e.tabIndex === t.tabIndex ? e.documentOrder - t.documentOrder : e.tabIndex - t.tabIndex;
}, nf = function(e) {
	return e.tagName === "INPUT";
}, rf = function(e) {
	return nf(e) && e.type === "hidden";
}, af = function(e) {
	return e.tagName === "DETAILS" && Array.prototype.slice.apply(e.children).some(function(e) {
		return e.tagName === "SUMMARY";
	});
}, of = function(e, t) {
	for (var n = 0; n < e.length; n++) if (e[n].checked && e[n].form === t) return e[n];
}, sf = function(e) {
	if (!e.name) return !0;
	var t = e.form || qd(e), n = function(e) {
		return t.querySelectorAll("input[type=\"radio\"][name=\"" + e + "\"]");
	}, r;
	if (typeof window < "u" && window.CSS !== void 0 && typeof window.CSS.escape == "function") r = n(window.CSS.escape(e.name));
	else try {
		r = n(e.name);
	} catch (e) {
		return console.error("Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s", e.message), !1;
	}
	var i = of(r, e.form);
	return !i || i === e;
}, cf = function(e) {
	return nf(e) && e.type === "radio";
}, lf = function(e) {
	return cf(e) && !sf(e);
}, uf = function(e) {
	var t = e.getBoundingClientRect(), n = t.width, r = t.height;
	return n === 0 && r === 0;
}, df = function(e, t) {
	var n = t.displayCheck, r = t.getShadowRoot;
	if (n === "full-native" && "checkVisibility" in e) return !e.checkVisibility({
		checkOpacity: !1,
		opacityProperty: !1,
		contentVisibilityAuto: !0,
		visibilityProperty: !0,
		checkVisibilityCSS: !0
	});
	var i = getComputedStyle(e).visibility;
	if (i === "hidden" || i === "collapse") return !0;
	var a = Kd.call(e, "details>summary:first-of-type") ? e.parentElement : e;
	if (Kd.call(a, "details:not([open]) *")) return !0;
	if (!n || n === "full" || n === "full-native" || n === "legacy-full") {
		if (typeof r == "function") {
			for (var o = e; e;) {
				var s = e.parentElement, c = qd(e);
				if (s && !s.shadowRoot && r(s) === !0) return uf(e);
				e = e.assignedSlot ? e.assignedSlot : !s && c !== e.ownerDocument ? c.host : s;
			}
			e = o;
		}
		if (e.isConnected) return !e.getClientRects().length;
		if (n !== "legacy-full") return !0;
	} else if (n === "non-zero-area") return uf(e);
	return !1;
}, ff = function(e) {
	if (/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName)) for (var t = e.parentElement; t;) {
		if (t.tagName === "FIELDSET" && t.disabled) {
			for (var n = 0; n < t.children.length; n++) {
				var r = t.children.item(n);
				if (r.tagName === "LEGEND") return Kd.call(t, "fieldset[disabled] *") ? !0 : !r.contains(e);
			}
			return !0;
		}
		t = t.parentElement;
	}
	return !1;
}, pf = function(e, t) {
	return !(t.disabled || rf(t) || df(t, e) || af(t) || ff(t));
}, mf = function(e, t) {
	return !(lf(t) || $d(t) < 0 || !pf(e, t));
}, hf = function(e) {
	var t = parseInt(e.getAttribute("tabindex"), 10);
	return !!(isNaN(t) || t >= 0);
}, gf = function(e) {
	var t = [], n = [];
	return e.forEach(function(e, r) {
		var i = !!e.scopeParent, a = i ? e.scopeParent : e, o = ef(a, i), s = i ? gf(e.candidates) : a;
		o === 0 ? i ? t.push.apply(t, s) : t.push(a) : n.push({
			documentOrder: r,
			tabIndex: o,
			item: e,
			isScope: i,
			content: s
		});
	}), n.sort(tf).reduce(function(e, t) {
		return t.isScope ? e.push.apply(e, t.content) : e.push(t.content), e;
	}, []).concat(t);
}, _f = function(e, t) {
	return t ||= {}, gf(t.getShadowRoot ? Zd([e], t.includeContainer, {
		filter: mf.bind(null, t),
		flatten: !1,
		getShadowRoot: t.getShadowRoot,
		shadowRootFilter: hf
	}) : Xd(e, t.includeContainer, mf.bind(null, t)));
}, vf = function(e, t) {
	return t ||= {}, t.getShadowRoot ? Zd([e], t.includeContainer, {
		filter: pf.bind(null, t),
		flatten: !0,
		getShadowRoot: t.getShadowRoot
	}) : Xd(e, t.includeContainer, pf.bind(null, t));
}, yf = function(e, t) {
	if (t ||= {}, !e) throw Error("No node provided");
	return Kd.call(e, Wd) !== !1 && mf(t, e);
}, bf = /* #__PURE__ */ Ud.concat("iframe:not([inert]):not([inert] *)").join(","), xf = function(e, t) {
	if (t ||= {}, !e) throw Error("No node provided");
	return Kd.call(e, bf) !== !1 && pf(t, e);
};
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/focus-scope/focus-scope.svelte.js
function Sf(e, t) {
	let n = t.getRootNode();
	for (; e;) {
		let t = e.getRootNode();
		if (t === n) return e;
		e = t !== e && "host" in t ? t.host : null;
	}
	return null;
}
var Cf = class e {
	#e = !1;
	#t = null;
	#n = Hd.getInstance();
	#r = [];
	#i;
	constructor(e) {
		this.#i = e;
	}
	get paused() {
		return this.#e;
	}
	pause() {
		this.#e = !0;
	}
	resume() {
		this.#e = !1;
	}
	#a() {
		for (let e of this.#r) e();
		this.#r = [];
	}
	mount(e) {
		this.#t !== e && (this.#t && this.unmount(), this.#t = e, this.#n.register(this), this.#c(), this.#o());
	}
	unmount() {
		this.#t &&= (this.#a(), this.#s(), this.#n.unregister(this), this.#n.clearPreFocusMemory(this), null);
	}
	#o() {
		if (!this.#t) return;
		let e = new CustomEvent("focusScope.onOpenAutoFocus", {
			bubbles: !1,
			cancelable: !0
		});
		this.#i.onOpenAutoFocus.current(e), e.defaultPrevented || requestAnimationFrame(() => {
			if (!this.#t || this.#e || !this.#n.isActiveScope(this) || this.#t.contains(Sf(pu(this.#t.ownerDocument), this.#t))) return;
			let e = this.#u();
			e ? (e.focus({ preventScroll: !0 }), this.#n.setFocusMemory(this, e)) : this.#t.focus({ preventScroll: !0 });
		});
	}
	#s() {
		let e = new CustomEvent("focusScope.onCloseAutoFocus", {
			bubbles: !1,
			cancelable: !0
		});
		if (this.#i.onCloseAutoFocus.current?.(e), !e.defaultPrevented) {
			let e = this.#n.getPreFocusMemory(this);
			if (e && e.isConnected) try {
				e.focus({ preventScroll: !0 });
			} catch {
				document.body.focus();
			}
		}
	}
	#c() {
		if (!this.#t || !this.#i.trap.current) return;
		let e = this.#t, t = e.ownerDocument;
		this.#r.push(R(t, "focusin", (t) => {
			if (this.#e || !this.#n.isActiveScope(this)) return;
			let n = Sf(t.composedPath()[0], e);
			if (n !== null && e.contains(n)) this.#n.setFocusMemory(this, n);
			else {
				let n = this.#n.getFocusMemory(this);
				if (n && e.contains(n) && xf(n)) t.preventDefault(), n.focus({ preventScroll: !0 });
				else {
					let t = this.#u(), n = this.#d()[0];
					(t || n || e).focus({ preventScroll: !0 });
				}
			}
		}, { capture: !0 }), R(e, "keydown", (e) => {
			if (!this.#i.loop || this.#e || e.key !== "Tab" || !this.#n.isActiveScope(this)) return;
			let n = this.#l();
			if (n.length === 0) return;
			let r = n[0], i = n[n.length - 1];
			!e.shiftKey && pu(t) === i ? (e.preventDefault(), r.focus()) : e.shiftKey && pu(t) === r && (e.preventDefault(), i.focus());
		}));
		let n = new MutationObserver(() => {
			let t = this.#n.getFocusMemory(this);
			if (t && !e.contains(t)) {
				let t = this.#u(), n = this.#d()[0], r = t || n;
				r ? (r.focus({ preventScroll: !0 }), this.#n.setFocusMemory(this, r)) : e.focus({ preventScroll: !0 });
			}
		});
		n.observe(e, {
			childList: !0,
			subtree: !0
		}), this.#r.push(() => n.disconnect());
	}
	#l() {
		return this.#t ? _f(this.#t, {
			includeContainer: !1,
			getShadowRoot: !0
		}) : [];
	}
	#u() {
		return this.#l()[0] || null;
	}
	#d() {
		return this.#t ? vf(this.#t, {
			includeContainer: !1,
			getShadowRoot: !0
		}) : [];
	}
	static use(t) {
		let n = null;
		return G([() => t.ref.current, () => t.enabled.current], ([r, i]) => {
			r && i ? (n ||= new e(t), n.mount(r)) : n &&= (n.unmount(), null);
		}), $l(() => {
			n?.unmount();
		}), { get props() {
			return { tabindex: -1 };
		} };
	}
};
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/focus-scope/focus-scope.svelte
function wf(e, t) {
	C.push(t, !0);
	let n = C.prop(t, "enabled", 3, !1), r = C.prop(t, "trapFocus", 3, !1), i = C.prop(t, "loop", 3, !1), a = C.prop(t, "onCloseAutoFocus", 3, q), o = C.prop(t, "onOpenAutoFocus", 3, q), s = Cf.use({
		enabled: V(() => n()),
		trap: V(() => r()),
		loop: P(() => i()),
		onCloseAutoFocus: V(() => a()),
		onOpenAutoFocus: V(() => o()),
		ref: P(() => t.ref)
	});
	var c = C.comment(), l = C.first_child(c);
	C.snippet(l, () => t.focusScope ?? C.noop, () => ({ props: s.props })), C.append(e, c), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/text-selection-layer/use-text-selection-layer.svelte.js
var Tf = () => {};
globalThis.bitsTextSelectionLayers ??= /* @__PURE__ */ new Map();
var Ef = class e {
	static create(t) {
		return new e(t);
	}
	opts;
	domContext;
	#e = q;
	#t = !1;
	#n = Tf;
	#r = Tf;
	constructor(e) {
		this.opts = e, this.domContext = new mu(e.ref);
		let t = q;
		G(() => [
			this.opts.enabled.current,
			this.opts.onPointerDown.current,
			this.opts.onPointerUp.current
		], ([e, n, r]) => (this.#t = e, this.#n = n, this.#r = r, e && (globalThis.bitsTextSelectionLayers.set(this, this.opts.enabled), t(), t = this.#i()), () => {
			this.#t = !1, t(), this.#s(), globalThis.bitsTextSelectionLayers.delete(this);
		}));
	}
	#i() {
		return Pl(R(this.domContext.getDocument(), "pointerdown", this.#o), R(this.domContext.getDocument(), "pointerup", this.#a));
	}
	#a = (e) => {
		this.#s(), e.defaultPrevented || this.#r(e);
	};
	#o = (e) => {
		if (!this.#t) return;
		this.#s();
		let t = this.opts.ref.current, n = e.target;
		Bu(t) && Bu(n) && Af(this) && uu(t, n) && (this.#n(e), e.defaultPrevented || (this.#e = Of(t, this.domContext.getDocument().body)));
	};
	#s = () => {
		this.#e(), this.#e = q;
	};
}, Df = (e) => e.style.userSelect || e.style.webkitUserSelect;
function Of(e, t) {
	let n = Df(t), r = Df(e);
	return kf(t, "none"), kf(e, "text"), () => {
		kf(t, n), kf(e, r);
	};
}
function kf(e, t) {
	e.style.userSelect = t, e.style.webkitUserSelect = t;
}
function Af(e) {
	let t = [...globalThis.bitsTextSelectionLayers];
	if (!t.length) return !1;
	let n = t.at(-1);
	return n ? n[0] === e : !1;
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/text-selection-layer/text-selection-layer.svelte
function jf(e, t) {
	C.push(t, !0);
	let n = C.prop(t, "preventOverflowTextSelection", 3, !0), r = C.prop(t, "onPointerDown", 3, q), i = C.prop(t, "onPointerUp", 3, q);
	Ef.create({
		id: V(() => t.id),
		onPointerDown: V(() => r()),
		onPointerUp: V(() => i()),
		enabled: V(() => t.enabled && n()),
		ref: P(() => t.ref)
	});
	var a = C.comment(), o = C.first_child(a);
	C.snippet(o, () => t.children ?? C.noop), C.append(e, a), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/use-id.js
globalThis.bitsIdCounter ??= { current: 0 };
function Mf(e = "bits") {
	return globalThis.bitsIdCounter.current++, `${e}-${globalThis.bitsIdCounter.current}`;
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/shared-state.svelte.js
var Nf = class {
	#e;
	#t = 0;
	#n = C.state();
	#r;
	constructor(e) {
		this.#e = e;
	}
	#i() {
		--this.#t, this.#r && this.#t <= 0 && (this.#r(), C.set(this.#n, void 0), this.#r = void 0);
	}
	get(...e) {
		return this.#t += 1, C.get(this.#n) === void 0 && (this.#r = C.effect_root(() => {
			C.set(this.#n, this.#e(...e), !0);
		})), C.user_effect(() => () => {
			this.#i();
		}), C.get(this.#n);
	}
}, Pf = new te(), Ff = /* @__PURE__ */ new Map(), If = [
	"padding-right",
	"margin-right",
	"overflow",
	"overflow-x",
	"overflow-y",
	"pointer-events",
	"--scrollbar-width"
], Lf = null, Rf = !1, zf = /* @__PURE__ */ new Set(), Bf = null, Vf = null, Hf = !1;
function Uf(e, t, n) {
	e.setProperty(t, n), zf.add(t), t === "overflow" && (zf.add("overflow-x"), zf.add("overflow-y"));
}
var Wf = V(() => {
	for (let e of Pf.values()) if (e) return !0;
	return !1;
}), Gf = V(() => {
	for (let [e, t] of Pf) if (t && (Ff.get(e)?.() ?? !0)) return !0;
	return !1;
}), Kf = null, qf = new Nf(() => {
	function e(e, t) {
		let n = Lf?.get(t);
		n?.value ? e.body.style.setProperty(t, n.value, n.priority) : e.body.style.removeProperty(t);
	}
	function t(t) {
		for (let n of If) zf.has(n) && e(t, n);
		!Rf && t.body.style.length === 0 && t.body.removeAttribute("style"), Lf = null, zf.clear(), Ru && Bf?.();
	}
	function n(t) {
		zf.delete("pointer-events") && e(t, "pointer-events");
	}
	function r() {
		Vf !== null && (window.clearTimeout(Vf), Vf = null);
	}
	function i(e, t) {
		r(), Hf = !0, Kf = Date.now();
		let n = Kf, i = () => {
			Vf = null, Kf === n && (Yf(Pf) ? Hf = !1 : (Hf = !1, t()));
		}, a = e === null ? 24 : e;
		Vf = window.setTimeout(i, a);
	}
	function a() {
		if (Lf === null && Pf.size === 0 && !Hf) {
			Rf = document.body.hasAttribute("style"), Lf = /* @__PURE__ */ new Map();
			for (let e of If) Lf.set(e, {
				value: document.body.style.getPropertyValue(e),
				priority: document.body.style.getPropertyPriority(e)
			});
		}
	}
	return G(() => Wf.current, () => {
		if (!Wf.current) return;
		a(), Hf = !1;
		let e = getComputedStyle(document.documentElement), t = getComputedStyle(document.body), n = e.scrollbarGutter?.includes("stable") || t.scrollbarGutter?.includes("stable"), r = window.innerWidth - document.documentElement.clientWidth, i = {
			padding: Number.parseInt(t.paddingRight ?? "0", 10) + r,
			margin: Number.parseInt(t.marginRight ?? "0", 10)
		};
		r > 0 && !n && (Uf(document.body.style, "padding-right", `${i.padding}px`), Uf(document.body.style, "margin-right", `${i.margin}px`), Uf(document.body.style, "--scrollbar-width", `${r}px`)), Uf(document.body.style, "overflow", "hidden"), Ru && (Bf = R(document, "touchmove", (e) => {
			e.target === document.documentElement && (e.touches.length > 1 || e.preventDefault());
		}, { passive: !1 })), tu(() => {
			Gf.current && Uf(document.body.style, "pointer-events", "none"), Uf(document.body.style, "overflow", "hidden");
		});
	}), G(() => Gf.current, () => {
		Wf.current && tu(() => {
			Wf.current && (Gf.current ? Uf(document.body.style, "pointer-events", "none") : n(document));
		});
	}, { lazy: !0 }), $l(() => () => {
		Bf?.();
	}), {
		get lockMap() {
			return Pf;
		},
		resetBodyStyle: t,
		restorePointerEvents: n,
		scheduleCleanupIfNoNewLocks: i,
		cancelPendingCleanup: r,
		ensureInitialStyleCaptured: a
	};
}), Jf = class {
	#e = Mf();
	#t;
	#n = () => null;
	#r;
	locked;
	constructor(e, t = () => null, n = () => !0) {
		this.#t = e, this.#n = t, this.#r = qf.get(), this.#r && (this.#r.cancelPendingCleanup(), this.#r.ensureInitialStyleCaptured(), Ff.set(this.#e, n), this.#r.lockMap.set(this.#e, this.#t ?? !1), this.locked = V(() => this.#r.lockMap.get(this.#e) ?? !1, (e) => this.#r.lockMap.set(this.#e, e)), $l(() => {
			if (this.#r.lockMap.delete(this.#e), Ff.delete(this.#e), Yf(this.#r.lockMap)) return;
			let e = this.#n(), t = document;
			this.#r.restorePointerEvents(t), this.#r.scheduleCleanupIfNoNewLocks(e, () => {
				this.#r.resetBodyStyle(t);
			});
		}));
	}
};
function Yf(e) {
	for (let [t, n] of e) if (n) return !0;
	return !1;
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/scroll-lock/scroll-lock.svelte
function Xf(e, t) {
	C.push(t, !0);
	let n = C.prop(t, "preventScroll", 3, !0), r = C.prop(t, "restoreScrollDelay", 3, null), i = C.prop(t, "blockPointer", 3, () => !0);
	P(() => {
		n() && new Jf(n(), () => r(), i());
	}), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/alert-dialog/components/alert-dialog-content.svelte
var Zf = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"children",
	"child",
	"ref",
	"forceMount",
	"interactOutsideBehavior",
	"onCloseAutoFocus",
	"onEscapeKeydown",
	"onOpenAutoFocus",
	"onInteractOutside",
	"preventScroll",
	"preventOverflowTextSelection",
	"trapFocus",
	"restoreScrollDelay",
	"preventBodyPointerEvents"
]), Qf = C.from_html("<!> <!>", 1), $f = C.from_html("<!> <div><!></div>", 1);
function ep(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "id", 19, () => J(n)), i = C.prop(t, "ref", 15, null), a = C.prop(t, "forceMount", 3, !1), o = C.prop(t, "interactOutsideBehavior", 3, "ignore"), s = C.prop(t, "onCloseAutoFocus", 3, q), c = C.prop(t, "onEscapeKeydown", 3, q), l = C.prop(t, "onOpenAutoFocus", 3, q), u = C.prop(t, "onInteractOutside", 3, q), d = C.prop(t, "preventScroll", 3, !0), f = C.prop(t, "preventOverflowTextSelection", 3, !0), p = C.prop(t, "trapFocus", 3, !0), m = C.prop(t, "restoreScrollDelay", 3, null), h = C.prop(t, "preventBodyPointerEvents", 3, !0), g = C.rest_props(t, Zf), _ = td.create({
		id: V(() => r()),
		ref: V(() => i(), (e) => i(e))
	}), v = () => h() || !_.root.overlayNode, y = C.derived(() => U(g, _.props));
	var b = C.comment(), x = C.first_child(b), S = (e) => {
		wf(e, {
			get ref() {
				return _.opts.ref;
			},
			loop: !0,
			get trapFocus() {
				return p();
			},
			get enabled() {
				return _.root.opts.open.current;
			},
			get onCloseAutoFocus() {
				return s();
			},
			onOpenAutoFocus: (e) => {
				if (l()(e), e.defaultPrevented) return;
				e.preventDefault();
				let t = _.opts.ref.current;
				eu(0, () => {
					t?.isConnected && t.focus();
				});
			},
			focusScope: (e, n) => {
				let r = () => (n?.()).props;
				Vd(e, C.spread_props(() => C.get(y), {
					get enabled() {
						return _.root.opts.open.current;
					},
					get ref() {
						return _.opts.ref;
					},
					onEscapeKeydown: (e) => {
						c()(e), e.defaultPrevented || _.root.handleClose();
					},
					children: (e, n) => {
						Rd(e, C.spread_props(() => C.get(y), {
							get ref() {
								return _.opts.ref;
							},
							get enabled() {
								return _.root.opts.open.current;
							},
							get interactOutsideBehavior() {
								return o();
							},
							onInteractOutside: (e) => {
								u()(e), e.defaultPrevented || _.root.handleClose();
							},
							children: (e, n) => {
								jf(e, C.spread_props(() => C.get(y), {
									get preventOverflowTextSelection() {
										return f();
									},
									get ref() {
										return _.opts.ref;
									},
									get enabled() {
										return _.root.opts.open.current;
									},
									children: (e, n) => {
										var i = C.comment(), a = C.first_child(i), o = (e) => {
											var n = Qf(), i = C.first_child(n), a = (e) => {
												Xf(e, {
													get preventScroll() {
														return d();
													},
													get restoreScrollDelay() {
														return m();
													},
													blockPointer: v
												});
											};
											C.if(i, (e) => {
												_.root.opts.open.current && e(a);
											});
											var o = C.sibling(i, 2);
											{
												let e = C.derived(() => ({
													props: U(C.get(y), r()),
													..._.snippetProps
												}));
												C.snippet(o, () => t.child, () => C.get(e));
											}
											C.append(e, n);
										}, s = (e) => {
											var n = $f(), i = C.first_child(n);
											Xf(i, {
												get preventScroll() {
													return d();
												},
												blockPointer: v
											});
											var a = C.sibling(i, 2);
											C.attribute_effect(a, (e) => ({ ...e }), [() => U(C.get(y), r())]);
											var o = C.child(a);
											C.snippet(o, () => t.children ?? C.noop), C.reset(a), C.append(e, n);
										};
										C.if(a, (e) => {
											t.child ? e(o) : e(s, -1);
										}), C.append(e, i);
									},
									$$slots: { default: !0 }
								}));
							},
							$$slots: { default: !0 }
						}));
					},
					$$slots: { default: !0 }
				}));
			},
			$$slots: { focusScope: !0 }
		});
	};
	C.if(x, (e) => {
		(_.shouldRender || a()) && e(S);
	}), C.append(e, b), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/dialog/components/dialog-overlay.svelte
var tp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"forceMount",
	"child",
	"children",
	"ref"
]), np = C.from_html("<div><!></div>");
function rp(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "id", 19, () => J(n)), i = C.prop(t, "forceMount", 3, !1), a = C.prop(t, "ref", 15, null), o = C.rest_props(t, tp), s = nd.create({
		id: V(() => r()),
		ref: V(() => a(), (e) => a(e))
	}), c = C.derived(() => U(o, s.props));
	var l = C.comment(), u = C.first_child(l), d = (e) => {
		var n = C.comment(), r = C.first_child(n), i = (e) => {
			var n = C.comment(), r = C.first_child(n);
			{
				let e = C.derived(() => ({
					props: U(C.get(c)),
					...s.snippetProps
				}));
				C.snippet(r, () => t.child, () => C.get(e));
			}
			C.append(e, n);
		}, a = (e) => {
			var n = np();
			C.attribute_effect(n, (e) => ({ ...e }), [() => U(C.get(c))]);
			var r = C.child(n);
			C.snippet(r, () => t.children ?? C.noop, () => s.snippetProps), C.reset(n), C.append(e, n);
		};
		C.if(r, (e) => {
			t.child ? e(i) : e(a, -1);
		}), C.append(e, n);
	};
	C.if(u, (e) => {
		(s.shouldRender || i()) && e(d);
	}), C.append(e, l), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/dialog/components/dialog-description.svelte
var ip = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"children",
	"child",
	"ref"
]), ap = C.from_html("<div><!></div>");
function op(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "id", 19, () => J(n)), i = C.prop(t, "ref", 15, null), a = C.rest_props(t, ip), o = ed.create({
		id: V(() => r()),
		ref: V(() => i(), (e) => i(e))
	}), s = C.derived(() => U(a, o.props));
	var c = C.comment(), l = C.first_child(c), u = (e) => {
		var n = C.comment(), r = C.first_child(n);
		C.snippet(r, () => t.child, () => ({ props: C.get(s) })), C.append(e, n);
	}, d = (e) => {
		var n = ap();
		C.attribute_effect(n, () => ({ ...C.get(s) }));
		var r = C.child(n);
		C.snippet(r, () => t.children ?? C.noop), C.reset(n), C.append(e, n);
	};
	C.if(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), C.append(e, c), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/arrays.js
function sp(e, t, n) {
	let r = t.toLowerCase();
	if (r.endsWith(" ")) {
		let i = r.slice(0, -1);
		if (e.filter((e) => e.toLowerCase().startsWith(i)).length <= 1) return sp(e, i, n);
		let a = n?.toLowerCase();
		if (a && a.startsWith(i) && a.charAt(i.length) === " " && t.trim() === i) return n;
		let o = e.filter((e) => e.toLowerCase().startsWith(r));
		if (o.length > 0) {
			let t = n ? e.indexOf(n) : -1;
			return cp(o, Math.max(t, 0)).find((e) => e !== n) || n;
		}
	}
	let i = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t, a = i.toLowerCase(), o = n ? e.indexOf(n) : -1, s = cp(e, Math.max(o, 0));
	i.length === 1 && (s = s.filter((e) => e !== n));
	let c = s.find((e) => e?.toLowerCase().startsWith(a));
	return c === n ? void 0 : c;
}
function cp(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/checkbox/checkbox.svelte.js
var lp = Su({
	component: "checkbox",
	parts: [
		"root",
		"group",
		"group-label",
		"input"
	]
}), up = new W("Checkbox.Group"), dp = new W("Checkbox.Root"), fp = class e {
	static create(t, n = null) {
		return dp.set(new e(t, n));
	}
	opts;
	group;
	#e = C.derived(() => this.group && this.group.opts.name.current ? this.group.opts.name.current : this.opts.name.current);
	get trueName() {
		return C.get(this.#e);
	}
	set trueName(e) {
		C.set(this.#e, e);
	}
	#t = C.derived(() => this.group && this.group.opts.required.current ? !0 : this.opts.required.current);
	get trueRequired() {
		return C.get(this.#t);
	}
	set trueRequired(e) {
		C.set(this.#t, e);
	}
	#n = C.derived(() => this.group && this.group.opts.disabled.current ? !0 : this.opts.disabled.current);
	get trueDisabled() {
		return C.get(this.#n);
	}
	set trueDisabled(e) {
		C.set(this.#n, e);
	}
	#r = C.derived(() => this.group && this.group.opts.readonly.current ? !0 : this.opts.readonly.current);
	get trueReadonly() {
		return C.get(this.#r);
	}
	set trueReadonly(e) {
		C.set(this.#r, e);
	}
	attachment;
	constructor(e, t) {
		this.opts = e, this.group = t, this.attachment = K(this.opts.ref), this.onkeydown = this.onkeydown.bind(this), this.onclick = this.onclick.bind(this), G.pre([() => C.snapshot(this.group?.opts.value.current), () => this.opts.value.current], ([e, t]) => {
			e && t && (this.opts.checked.current = e.includes(t));
		}), G.pre(() => this.opts.checked.current, (e) => {
			this.group && (e ? this.group?.addValue(this.opts.value.current) : this.group?.removeValue(this.opts.value.current));
		});
	}
	onkeydown(e) {
		this.trueDisabled || this.trueReadonly || (e.key === "Enter" ? (e.preventDefault(), this.opts.type.current === "submit" && (e.currentTarget.form ?? e.currentTarget.closest("form"))?.requestSubmit()) : e.key === " " && (e.preventDefault(), this.#i()));
	}
	#i() {
		this.opts.indeterminate.current ? (this.opts.indeterminate.current = !1, this.opts.checked.current = !0) : this.opts.checked.current = !this.opts.checked.current;
	}
	onclick(e) {
		this.trueDisabled || this.trueReadonly || (this.opts.type.current === "submit" || e.preventDefault(), this.#i());
	}
	#a = C.derived(() => ({
		checked: this.opts.checked.current,
		indeterminate: this.opts.indeterminate.current
	}));
	get snippetProps() {
		return C.get(this.#a);
	}
	set snippetProps(e) {
		C.set(this.#a, e);
	}
	#o = C.derived(() => ({
		id: this.opts.id.current,
		role: "checkbox",
		type: this.opts.type.current,
		form: this.opts.form.current,
		disabled: this.trueDisabled,
		"aria-checked": bu(this.opts.checked.current, this.opts.indeterminate.current),
		"aria-required": hu(this.trueRequired),
		"aria-readonly": hu(this.trueReadonly),
		"data-disabled": gu(this.trueDisabled),
		"data-readonly": gu(this.trueReadonly),
		"data-state": mp(this.opts.checked.current, this.opts.indeterminate.current),
		[lp.root]: "",
		onclick: this.onclick,
		onkeydown: this.onkeydown,
		...this.attachment
	}));
	get props() {
		return C.get(this.#o);
	}
	set props(e) {
		C.set(this.#o, e);
	}
}, pp = class e {
	static create() {
		return new e(dp.get());
	}
	root;
	#e = C.derived(() => this.root.group ? !!(this.root.opts.value.current !== void 0 && this.root.group.opts.value.current.includes(this.root.opts.value.current)) : this.root.opts.checked.current);
	get trueChecked() {
		return C.get(this.#e);
	}
	set trueChecked(e) {
		C.set(this.#e, e);
	}
	#t = C.derived(() => !!this.root.trueName);
	get shouldRender() {
		return C.get(this.#t);
	}
	set shouldRender(e) {
		C.set(this.#t, e);
	}
	constructor(e) {
		this.root = e, this.onfocus = this.onfocus.bind(this);
	}
	onfocus(e) {
		Bu(this.root.opts.ref.current) && this.root.opts.ref.current.focus();
	}
	#n = C.derived(() => ({
		type: "checkbox",
		checked: this.root.opts.checked.current === !0,
		disabled: this.root.trueDisabled,
		required: this.root.trueRequired,
		name: this.root.trueName,
		form: this.root.opts.form.current,
		value: this.root.opts.value.current,
		readonly: this.root.trueReadonly,
		onfocus: this.onfocus
	}));
	get props() {
		return C.get(this.#n);
	}
	set props(e) {
		C.set(this.#n, e);
	}
};
function mp(e, t) {
	return t ? "indeterminate" : e ? "checked" : "unchecked";
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/hidden-input.svelte
var hp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"value"
]), gp = C.from_html("<input/>");
function _p(e, t) {
	C.push(t, !0);
	let n = C.prop(t, "value", 15), r = C.rest_props(t, hp), i = C.derived(() => U(r, {
		"aria-hidden": "true",
		tabindex: -1,
		style: {
			...Ul,
			position: "absolute",
			top: "0",
			left: "0"
		}
	}));
	var a = C.comment(), o = C.first_child(a), s = (e) => {
		var t = gp();
		C.attribute_effect(t, () => ({
			...C.get(i),
			value: n(),
			defaultChecked: C.get(i).checked
		})), C.append(e, t);
	}, c = (e) => {
		var t = gp(), r = (e) => n(e.currentTarget.value);
		C.attribute_effect(t, () => ({
			...C.get(i),
			value: n(),
			defaultValue: n() ?? "",
			oninput: r
		})), C.append(e, t);
	};
	C.if(o, (e) => {
		C.get(i).type === "checkbox" ? e(s) : e(c, -1);
	}), C.append(e, a), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/checkbox/components/checkbox-input.svelte
function vp(e, t) {
	C.push(t, !0);
	let n = pp.create();
	var r = C.comment(), i = C.first_child(r), a = (e) => {
		_p(e, C.spread_props(() => n.props));
	};
	C.if(i, (e) => {
		n.shouldRender && e(a);
	}), C.append(e, r), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/checkbox/components/checkbox.svelte
var yp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"checked",
	"ref",
	"onCheckedChange",
	"children",
	"disabled",
	"required",
	"name",
	"form",
	"value",
	"id",
	"indeterminate",
	"onIndeterminateChange",
	"child",
	"type",
	"readonly"
]), bp = C.from_html("<button><!></button>"), xp = C.from_html("<!> <!>", 1);
function Sp(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "checked", 15, !1), i = C.prop(t, "ref", 15, null), a = C.prop(t, "disabled", 3, !1), o = C.prop(t, "required", 3, !1), s = C.prop(t, "name", 3, void 0), c = C.prop(t, "form", 3, void 0), l = C.prop(t, "value", 3, "on"), u = C.prop(t, "id", 19, () => J(n)), d = C.prop(t, "indeterminate", 15, !1), f = C.prop(t, "type", 3, "button"), p = C.rest_props(t, yp), m = up.getOr(null);
	P(() => {
		m && l() && (m.opts.value.current.includes(l()) ? r(!0) : r(!1));
	}), G.pre(() => l(), () => {
		m && l() && (m.opts.value.current.includes(l()) ? r(!0) : r(!1));
	});
	let h = fp.create({
		checked: V(() => r(), (e) => {
			r(e), t.onCheckedChange?.(e);
		}),
		disabled: V(() => a() ?? !1),
		required: V(() => o()),
		name: V(() => s()),
		form: V(() => c()),
		value: V(() => l()),
		id: V(() => u()),
		ref: V(() => i(), (e) => i(e)),
		indeterminate: V(() => d(), (e) => {
			d(e), t.onIndeterminateChange?.(e);
		}),
		type: V(() => f()),
		readonly: V(() => !!t.readonly)
	}, m), g = C.derived(() => U({ ...p }, h.props));
	var _ = xp(), v = C.first_child(_), y = (e) => {
		var n = C.comment(), r = C.first_child(n);
		{
			let e = C.derived(() => ({
				props: C.get(g),
				...h.snippetProps
			}));
			C.snippet(r, () => t.child, () => C.get(e));
		}
		C.append(e, n);
	}, b = (e) => {
		var n = bp();
		C.attribute_effect(n, () => ({ ...C.get(g) }));
		var r = C.child(n);
		C.snippet(r, () => t.children ?? C.noop, () => h.snippetProps), C.reset(n), C.append(e, n);
	};
	C.if(v, (e) => {
		t.child ? e(y) : e(b, -1);
	}), vp(C.sibling(v, 2), {}), C.append(e, _), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/floating-layer/floating-root.svelte.js
var Cp = new W("Floating.Root"), wp = new W("Floating.Root"), Tp = class e {
	static create(t = !1) {
		return t ? wp.set(new e()) : Cp.set(new e());
	}
	anchorNode = H(null);
	customAnchorNode = H(null);
	triggerNode = H(null);
	constructor() {
		C.user_effect(() => {
			this.customAnchorNode.current ? typeof this.customAnchorNode.current == "string" ? this.anchorNode.current = document.querySelector(this.customAnchorNode.current) : this.anchorNode.current = this.customAnchorNode.current : this.anchorNode.current = this.triggerNode.current;
		});
	}
}, Ep = class e {
	static create(t, n = !1) {
		return n ? new e(t, wp.get()) : new e(t, Cp.get());
	}
	opts;
	root;
	constructor(e, t) {
		this.opts = e, this.root = t, t.triggerNode = e.virtualEl && e.virtualEl.current ? Xc(e.virtualEl.current) : e.ref;
	}
};
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/floating-layer/components/floating-layer.svelte
function Dp(e, t) {
	C.push(t, !0);
	let n = C.prop(t, "tooltip", 3, !1);
	Tp.create(P(() => n()));
	var r = C.comment(), i = C.first_child(r);
	C.snippet(i, () => t.children ?? C.noop), C.append(e, r), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/floating-svelte/floating-utils.svelte.js
function Op(e) {
	return typeof e == "function" ? e() : e;
}
function kp(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Ap(e, t) {
	let n = kp(e);
	return Math.round(t * n) / n;
}
function jp(e) {
	return {
		[`--bits-${e}-content-transform-origin`]: "var(--bits-floating-transform-origin)",
		[`--bits-${e}-content-available-width`]: "var(--bits-floating-available-width)",
		[`--bits-${e}-content-available-height`]: "var(--bits-floating-available-height)",
		[`--bits-${e}-anchor-width`]: "var(--bits-floating-anchor-width)",
		[`--bits-${e}-anchor-height`]: "var(--bits-floating-anchor-height)"
	};
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/box-auto-reset.svelte.js
var Mp = {
	afterMs: 1e4,
	onChange: q
};
function Np(e, t) {
	let { afterMs: n, onChange: r, getWindow: i } = {
		...Mp,
		...t
	}, a = null, o = C.state(C.proxy(e));
	function s() {
		return i().setTimeout(() => {
			C.set(o, e, !0), r?.(e);
		}, n);
	}
	return C.user_effect(() => () => {
		a && i().clearTimeout(a);
	}), V(() => C.get(o), (e) => {
		C.set(o, e, !0), r?.(e), a && i().clearTimeout(a), a = s();
	});
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/dom-typeahead.svelte.js
var Pp = class {
	#e;
	#t;
	#n = C.derived(() => this.#e.onMatch ? this.#e.onMatch : (e) => e.focus());
	#r = C.derived(() => this.#e.getCurrentItem ? this.#e.getCurrentItem : this.#e.getActiveElement);
	constructor(e) {
		this.#e = e, this.#t = Np("", {
			afterMs: 1e3,
			getWindow: e.getWindow
		}), this.handleTypeaheadSearch = this.handleTypeaheadSearch.bind(this), this.resetTypeahead = this.resetTypeahead.bind(this);
	}
	handleTypeaheadSearch(e, t) {
		if (!t.length) return;
		this.#t.current = this.#t.current + e;
		let n = C.get(this.#r)(), r = t.find((e) => e === n)?.textContent?.trim() ?? "", i = sp(t.map((e) => e.textContent?.trim() ?? ""), this.#t.current, r), a = t.find((e) => e.textContent?.trim() === i);
		return a && C.get(this.#n)(a), a;
	}
	resetTypeahead() {
		this.#t.current = "";
	}
	get search() {
		return this.#t.current;
	}
};
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/floating-layer/components/floating-layer-anchor.svelte
function Fp(e, t) {
	C.push(t, !0);
	let n = C.prop(t, "tooltip", 3, !1);
	Ep.create({
		id: V(() => t.id),
		virtualEl: V(() => t.virtualEl),
		ref: P(() => t.ref)
	}, P(() => n()));
	var r = C.comment(), i = C.first_child(r);
	C.snippet(i, () => t.children ?? C.noop), C.append(e, r), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/floating-svelte/use-floating.svelte.js
function Ip(e) {
	let t = e.whileElementsMounted, n = C.derived(() => Op(e.open) ?? !0), r = C.derived(() => Op(e.middleware)), i = C.derived(() => Op(e.transform) ?? !0), a = C.derived(() => Op(e.placement) ?? "bottom"), o = C.derived(() => Op(e.strategy) ?? "absolute"), s = C.derived(() => Op(e.sideOffset) ?? 0), c = C.derived(() => Op(e.alignOffset) ?? 0), l = e.reference, u;
	C.user_pre_effect(() => {
		u = {
			middleware: C.get(r),
			placement: C.get(a),
			strategy: C.get(o),
			open: C.get(n),
			sideOffset: C.get(s),
			alignOffset: C.get(c)
		};
	});
	let d = C.state(0), f = C.state(0), p = H(null), m = C.state(C.proxy(C.get(o))), h = C.state(C.proxy(C.get(a))), g = C.state(C.proxy({})), _ = C.state(!1), v = !1, y = 0, b = !1, x = C.derived(() => {
		let e = p.current ? Ap(p.current, C.get(d)) : C.get(d), t = p.current ? Ap(p.current, C.get(f)) : C.get(f);
		return C.get(i) ? {
			position: C.get(m),
			left: "0",
			top: "0",
			transform: `translate(${e}px, ${t}px)`,
			...p.current && kp(p.current) >= 1.5 && { willChange: "transform" }
		} : {
			position: C.get(m),
			left: `${e}px`,
			top: `${t}px`
		};
	}), S;
	function w() {
		if (b || l.current === null || p.current === null) return;
		let e = l.current, t = p.current, n = ++y;
		so(e, t, {
			middleware: u.middleware,
			placement: u.placement,
			strategy: u.strategy
		}).then((r) => {
			if (n === y && l.current === e && p.current === t) {
				if (Lp(e)) C.set(g, {
					...C.get(g),
					hide: {
						...C.get(g).hide,
						referenceHidden: !0
					}
				}, !0);
				else {
					if (!u.open && C.get(d) !== 0 && C.get(f) !== 0) {
						let e = Math.max(Math.abs(u.sideOffset), Math.abs(u.alignOffset), 15);
						if (r.x <= e && r.y <= e) return;
					}
					C.set(d, r.x, !0), C.set(f, r.y, !0), C.set(m, r.strategy, !0), C.set(h, r.placement, !0), C.set(g, r.middlewareData, !0), C.set(_, !0);
				}
			}
		});
	}
	function T() {
		typeof S == "function" && (S(), S = void 0), y++;
	}
	function E() {
		T(), t === void 0 ? (D(), w()) : C.get(n) && l.current !== null && p.current !== null && (D(), S = t(l.current, p.current, w));
	}
	function D() {
		return [
			C.get(r),
			C.get(a),
			C.get(o)
		];
	}
	function O() {
		!C.get(n) && p.current === null && C.set(_, !1);
	}
	function k() {
		return [
			C.get(r),
			C.get(a),
			C.get(o),
			C.get(s),
			C.get(c),
			C.get(n)
		];
	}
	return C.user_effect(() => {
		t === void 0 && C.get(n) && (D(), w());
	}), C.user_effect(E), C.user_effect(() => {
		t !== void 0 && (k(), C.get(n) && C.get(_) ? v ? w() : v = !0 : v = !1);
	}), C.user_effect(O), C.user_effect(() => () => {
		b = !0, T();
	}), {
		floating: p,
		reference: l,
		get strategy() {
			return C.get(m);
		},
		get placement() {
			return C.get(h);
		},
		get middlewareData() {
			return C.get(g);
		},
		get isPositioned() {
			return C.get(_);
		},
		get floatingStyles() {
			return C.get(x);
		},
		get update() {
			return w;
		}
	};
}
function Lp(e) {
	return e instanceof Element ? !e.isConnected || e instanceof HTMLElement && e.hidden ? !0 : e.getClientRects().length === 0 : !1;
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/floating-layer/use-floating-layer.svelte.js
var Rp = {
	top: "bottom",
	right: "left",
	bottom: "top",
	left: "right"
}, zp = new W("Floating.Content"), Bp = class e {
	static create(t, n = !1) {
		return n ? zp.set(new e(t, wp.get())) : zp.set(new e(t, Cp.get()));
	}
	opts;
	root;
	contentRef = H(null);
	wrapperRef = H(null);
	arrowRef = H(null);
	contentAttachment = K(this.contentRef);
	wrapperAttachment = K(this.wrapperRef);
	arrowAttachment = K(this.arrowRef);
	arrowId = H(Mf());
	#e = C.derived(() => {
		if (typeof this.opts.style == "string") return Nl(this.opts.style);
		if (!this.opts.style) return {};
	});
	#t = void 0;
	#n = new Zl(() => this.arrowRef.current ?? void 0);
	#r = C.derived(() => this.#n?.width ?? 0);
	#i = C.derived(() => this.#n?.height ?? 0);
	#a = C.derived(() => this.opts.side?.current + (this.opts.align.current === "center" ? "" : `-${this.opts.align.current}`));
	#o = C.derived(() => (Array.isArray(this.opts.collisionBoundary.current) ? this.opts.collisionBoundary.current : [this.opts.collisionBoundary.current]).filter(Uu));
	#s = C.derived(() => C.get(this.#o).length > 0);
	get hasExplicitBoundaries() {
		return C.get(this.#s);
	}
	set hasExplicitBoundaries(e) {
		C.set(this.#s, e);
	}
	#c = C.derived(() => ({
		padding: this.opts.collisionPadding.current,
		boundary: C.get(this.#o),
		altBoundary: this.hasExplicitBoundaries
	}));
	get detectOverflowOptions() {
		return C.get(this.#c);
	}
	set detectOverflowOptions(e) {
		C.set(this.#c, e);
	}
	#l = C.state(void 0);
	#u = C.state(void 0);
	#d = C.state(void 0);
	#f = C.state(void 0);
	#p = C.derived(() => [
		eo({
			mainAxis: this.opts.sideOffset.current + C.get(this.#i),
			alignmentAxis: this.opts.alignOffset.current
		}),
		this.opts.avoidCollisions.current && to({
			mainAxis: !0,
			crossAxis: !1,
			limiter: this.opts.sticky.current === "partial" ? oo() : void 0,
			...this.detectOverflowOptions
		}),
		this.opts.avoidCollisions.current && no({ ...this.detectOverflowOptions }),
		ro({
			...this.detectOverflowOptions,
			apply: ({ rects: e, availableWidth: t, availableHeight: n }) => {
				let { width: r, height: i } = e.reference;
				C.set(this.#l, t, !0), C.set(this.#u, n, !0), C.set(this.#d, r, !0), C.set(this.#f, i, !0);
			}
		}),
		this.arrowRef.current && ao({
			element: this.arrowRef.current,
			padding: this.opts.arrowPadding.current
		}),
		Vp({
			arrowWidth: C.get(this.#r),
			arrowHeight: C.get(this.#i)
		}),
		this.opts.hideWhenDetached.current && io({
			strategy: "referenceHidden",
			...this.detectOverflowOptions
		}),
		this.opts.hideWhenDetached.current && !this.hasExplicitBoundaries && {
			...io({
				strategy: "referenceHidden",
				boundary: "clippingAncestors"
			}),
			name: "hideClipping"
		}
	].filter(Boolean));
	get middleware() {
		return C.get(this.#p);
	}
	set middleware(e) {
		C.set(this.#p, e);
	}
	floating;
	#m = C.derived(() => Up(this.floating.placement));
	get placedSide() {
		return C.get(this.#m);
	}
	set placedSide(e) {
		C.set(this.#m, e);
	}
	#h = C.derived(() => Wp(this.floating.placement));
	get placedAlign() {
		return C.get(this.#h);
	}
	set placedAlign(e) {
		C.set(this.#h, e);
	}
	#g = C.derived(() => this.floating.middlewareData.arrow?.x ?? 0);
	get arrowX() {
		return C.get(this.#g);
	}
	set arrowX(e) {
		C.set(this.#g, e);
	}
	#_ = C.derived(() => this.floating.middlewareData.arrow?.y ?? 0);
	get arrowY() {
		return C.get(this.#_);
	}
	set arrowY(e) {
		C.set(this.#_, e);
	}
	#v = C.derived(() => this.floating.middlewareData.arrow?.centerOffset !== 0);
	get cannotCenterArrow() {
		return C.get(this.#v);
	}
	set cannotCenterArrow(e) {
		C.set(this.#v, e);
	}
	#y = C.state("auto");
	get contentZIndex() {
		return C.get(this.#y);
	}
	set contentZIndex(e) {
		C.set(this.#y, e, !0);
	}
	#b = C.derived(() => Rp[this.placedSide]);
	get arrowBaseSide() {
		return C.get(this.#b);
	}
	set arrowBaseSide(e) {
		C.set(this.#b, e);
	}
	#x = C.derived(() => ({
		id: this.opts.wrapperId.current,
		"data-bits-floating-content-wrapper": "",
		style: {
			...this.floating.floatingStyles,
			transform: this.floating.isPositioned ? this.floating.floatingStyles.transform : "translate(0, -200%)",
			minWidth: "max-content",
			zIndex: this.contentZIndex,
			"--bits-floating-transform-origin": `${this.floating.middlewareData.transformOrigin?.x} ${this.floating.middlewareData.transformOrigin?.y}`,
			"--bits-floating-available-width": `${C.get(this.#l)}px`,
			"--bits-floating-available-height": `${C.get(this.#u)}px`,
			"--bits-floating-anchor-width": `${C.get(this.#d)}px`,
			"--bits-floating-anchor-height": `${C.get(this.#f)}px`,
			...(this.floating.middlewareData.hide?.referenceHidden || this.floating.middlewareData.hideClipping?.referenceHidden) && {
				visibility: "hidden",
				"pointer-events": "none"
			},
			...C.get(this.#e)
		},
		dir: this.opts.dir.current,
		...this.wrapperAttachment
	}));
	get wrapperProps() {
		return C.get(this.#x);
	}
	set wrapperProps(e) {
		C.set(this.#x, e);
	}
	#S = C.derived(() => ({
		"data-side": this.placedSide,
		"data-align": this.placedAlign,
		style: Bl({ ...C.get(this.#e) }),
		...this.contentAttachment
	}));
	get props() {
		return C.get(this.#S);
	}
	set props(e) {
		C.set(this.#S, e);
	}
	#C = C.derived(() => ({
		position: "absolute",
		left: this.arrowX ? `${this.arrowX}px` : void 0,
		top: this.arrowY ? `${this.arrowY}px` : void 0,
		[this.arrowBaseSide]: 0,
		"transform-origin": {
			top: "",
			right: "0 0",
			bottom: "center 0",
			left: "100% 0"
		}[this.placedSide],
		transform: {
			top: "translateY(100%)",
			right: "translateY(50%) rotate(90deg) translateX(-50%)",
			bottom: "rotate(180deg)",
			left: "translateY(50%) rotate(-90deg) translateX(50%)"
		}[this.placedSide],
		visibility: this.cannotCenterArrow ? "hidden" : void 0
	}));
	get arrowStyle() {
		return C.get(this.#C);
	}
	set arrowStyle(e) {
		C.set(this.#C, e);
	}
	constructor(e, t) {
		this.opts = e, this.root = t, this.#t = e.updatePositionStrategy, e.customAnchor && (this.root.customAnchorNode.current = e.customAnchor.current), G(() => e.customAnchor.current, (e) => {
			this.root.customAnchorNode.current = e;
		}), this.floating = Ip({
			strategy: () => this.opts.strategy.current,
			placement: () => C.get(this.#a),
			middleware: () => this.middleware,
			reference: this.root.anchorNode,
			whileElementsMounted: (...e) => $a(...e, { animationFrame: this.#t?.current === "always" }),
			open: () => this.opts.enabled.current,
			sideOffset: () => this.opts.sideOffset.current,
			alignOffset: () => this.opts.alignOffset.current
		}), C.user_effect(() => {
			this.floating.isPositioned && this.opts.onPlaced?.current();
		}), G([() => this.contentRef.current, () => this.opts.enabled.current], ([e, t]) => {
			if (!e || !t) return;
			let n = fu(e), r = n.requestAnimationFrame(() => {
				if (this.contentRef.current !== e || !this.opts.enabled.current) return;
				let t = n.getComputedStyle(e).zIndex;
				t !== this.contentZIndex && (this.contentZIndex = t);
			});
			return () => {
				n.cancelAnimationFrame(r);
			};
		}), C.user_effect(() => {
			this.floating.floating.current = this.wrapperRef.current;
		});
	}
};
function Vp(e) {
	return {
		name: "transformOrigin",
		options: e,
		fn(t) {
			let { placement: n, rects: r, middlewareData: i } = t, a = i.arrow?.centerOffset !== 0, o = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, l] = Hp(n), u = {
				start: "0%",
				center: "50%",
				end: "100%"
			}[l], d = (i.arrow?.x ?? 0) + o / 2, f = (i.arrow?.y ?? 0) + s / 2, p = "", m = "";
			return c === "bottom" ? (p = a ? u : `${d}px`, m = `${-s}px`) : c === "top" ? (p = a ? u : `${d}px`, m = `${r.floating.height + s}px`) : c === "right" ? (p = `${-s}px`, m = a ? u : `${f}px`) : c === "left" && (p = `${r.floating.width + s}px`, m = a ? u : `${f}px`), { data: {
				x: p,
				y: m
			} };
		}
	};
}
function Hp(e) {
	let [t, n = "center"] = e.split("-");
	return [t, n];
}
function Up(e) {
	return Hp(e)[0];
}
function Wp(e) {
	return Hp(e)[1];
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/floating-layer/components/floating-layer-content.svelte
function Gp(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "side", 3, "bottom"), i = C.prop(t, "sideOffset", 3, 0), a = C.prop(t, "align", 3, "center"), o = C.prop(t, "alignOffset", 3, 0), s = C.prop(t, "arrowPadding", 3, 0), c = C.prop(t, "avoidCollisions", 3, !0), l = C.prop(t, "collisionBoundary", 19, () => []), u = C.prop(t, "collisionPadding", 3, 0), d = C.prop(t, "hideWhenDetached", 3, !1), f = C.prop(t, "onPlaced", 3, () => {}), p = C.prop(t, "sticky", 3, "partial"), m = C.prop(t, "updatePositionStrategy", 3, "optimized"), h = C.prop(t, "strategy", 3, "fixed"), g = C.prop(t, "style", 19, () => ({})), _ = C.prop(t, "wrapperId", 19, () => J(n)), v = C.prop(t, "customAnchor", 3, null), y = C.prop(t, "tooltip", 3, !1), b = Bp.create({
		side: V(() => r()),
		sideOffset: V(() => i()),
		align: V(() => a()),
		alignOffset: V(() => o()),
		id: V(() => t.id),
		arrowPadding: V(() => s()),
		avoidCollisions: V(() => c()),
		collisionBoundary: V(() => l()),
		collisionPadding: V(() => u()),
		hideWhenDetached: V(() => d()),
		onPlaced: V(() => f()),
		sticky: V(() => p()),
		updatePositionStrategy: V(() => m()),
		strategy: V(() => h()),
		dir: vd(() => t.dir),
		style: V(() => g()),
		enabled: V(() => t.enabled),
		wrapperId: V(() => _()),
		customAnchor: V(() => v())
	}, P(() => y())), x = C.derived(() => U(b.wrapperProps, { style: { pointerEvents: "auto" } }));
	var S = C.comment(), w = C.first_child(S);
	C.snippet(w, () => t.content ?? C.noop, () => ({
		props: b.props,
		wrapperProps: C.get(x)
	})), C.append(e, S), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/floating-layer/components/floating-layer-content-static.svelte
function Kp(e, t) {
	C.push(t, !0), j(() => {
		t.onPlaced?.();
	});
	var n = C.comment(), r = C.first_child(n);
	C.snippet(r, () => t.content ?? C.noop, () => ({
		props: {},
		wrapperProps: {}
	})), C.append(e, n), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/popper-layer/popper-content.svelte
var qp = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"content",
	"isStatic",
	"onPlaced"
]);
function Jp(e, t) {
	let n = C.prop(t, "isStatic", 3, !1), r = C.rest_props(t, qp);
	var i = C.comment(), a = C.first_child(i), o = (e) => {
		Kp(e, {
			get content() {
				return t.content;
			},
			get onPlaced() {
				return t.onPlaced;
			}
		});
	}, s = (e) => {
		Gp(e, C.spread_props({
			get content() {
				return t.content;
			},
			get onPlaced() {
				return t.onPlaced;
			}
		}, () => r));
	};
	C.if(a, (e) => {
		n() ? e(o) : e(s, -1);
	}), C.append(e, i);
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/popper-layer/popper-layer-inner.svelte
var Yp = /* @__PURE__ */ new Set(/* @__PURE__ */ "$$slots.$$events.$$legacy.popper.onEscapeKeydown.escapeKeydownBehavior.preventOverflowTextSelection.id.onPointerDown.onPointerUp.side.sideOffset.align.alignOffset.arrowPadding.avoidCollisions.collisionBoundary.collisionPadding.sticky.hideWhenDetached.updatePositionStrategy.strategy.dir.preventScroll.wrapperId.style.onPlaced.onInteractOutside.onCloseAutoFocus.onOpenAutoFocus.onFocusOutside.interactOutsideBehavior.loop.trapFocus.isValidEvent.customAnchor.isStatic.enabled.forceMount.ref.tooltip.contentPointerEvents".split(".")), Xp = C.from_html("<!> <!>", 1);
function Zp(e, t) {
	C.push(t, !0);
	let n = C.prop(t, "interactOutsideBehavior", 3, "close"), r = C.prop(t, "trapFocus", 3, !0), i = C.prop(t, "isValidEvent", 3, () => !1), a = C.prop(t, "customAnchor", 3, null), o = C.prop(t, "isStatic", 3, !1), s = C.prop(t, "tooltip", 3, !1), c = C.prop(t, "contentPointerEvents", 3, "auto"), l = C.rest_props(t, Yp), u = C.derived(() => t.preventScroll ?? !0), d = C.derived(() => t.strategy ?? (C.get(u) ? "fixed" : "absolute"));
	Jp(e, {
		get isStatic() {
			return o();
		},
		get id() {
			return t.id;
		},
		get side() {
			return t.side;
		},
		get sideOffset() {
			return t.sideOffset;
		},
		get align() {
			return t.align;
		},
		get alignOffset() {
			return t.alignOffset;
		},
		get arrowPadding() {
			return t.arrowPadding;
		},
		get avoidCollisions() {
			return t.avoidCollisions;
		},
		get collisionBoundary() {
			return t.collisionBoundary;
		},
		get collisionPadding() {
			return t.collisionPadding;
		},
		get sticky() {
			return t.sticky;
		},
		get hideWhenDetached() {
			return t.hideWhenDetached;
		},
		get updatePositionStrategy() {
			return t.updatePositionStrategy;
		},
		get strategy() {
			return C.get(d);
		},
		get dir() {
			return t.dir;
		},
		get wrapperId() {
			return t.wrapperId;
		},
		get style() {
			return t.style;
		},
		get onPlaced() {
			return t.onPlaced;
		},
		get customAnchor() {
			return a();
		},
		get enabled() {
			return t.enabled;
		},
		get tooltip() {
			return s();
		},
		content: (e, a) => {
			let o = () => (a?.()).props, s = () => (a?.()).wrapperProps;
			var d = Xp(), f = C.first_child(d), p = (e) => {
				Xf(e, { get preventScroll() {
					return C.get(u);
				} });
			}, m = (e) => {
				Xf(e, { get preventScroll() {
					return C.get(u);
				} });
			};
			C.if(f, (e) => {
				t.forceMount && t.enabled ? e(p) : t.forceMount || e(m, 1);
			}), wf(C.sibling(f, 2), {
				get onOpenAutoFocus() {
					return t.onOpenAutoFocus;
				},
				get onCloseAutoFocus() {
					return t.onCloseAutoFocus;
				},
				get loop() {
					return t.loop;
				},
				get enabled() {
					return t.enabled;
				},
				get trapFocus() {
					return r();
				},
				get forceMount() {
					return t.forceMount;
				},
				get ref() {
					return t.ref;
				},
				focusScope: (e, r) => {
					let a = () => (r?.()).props;
					Vd(e, {
						get onEscapeKeydown() {
							return t.onEscapeKeydown;
						},
						get escapeKeydownBehavior() {
							return t.escapeKeydownBehavior;
						},
						get enabled() {
							return t.enabled;
						},
						get ref() {
							return t.ref;
						},
						children: (e, r) => {
							Rd(e, {
								get id() {
									return t.id;
								},
								get onInteractOutside() {
									return t.onInteractOutside;
								},
								get onFocusOutside() {
									return t.onFocusOutside;
								},
								get interactOutsideBehavior() {
									return n();
								},
								get isValidEvent() {
									return i();
								},
								get enabled() {
									return t.enabled;
								},
								get ref() {
									return t.ref;
								},
								children: (e, n) => {
									let r = () => (n?.()).props;
									jf(e, {
										get id() {
											return t.id;
										},
										get preventOverflowTextSelection() {
											return t.preventOverflowTextSelection;
										},
										get onPointerDown() {
											return t.onPointerDown;
										},
										get onPointerUp() {
											return t.onPointerUp;
										},
										get enabled() {
											return t.enabled;
										},
										get ref() {
											return t.ref;
										},
										children: (e, n) => {
											var i = C.comment(), u = C.first_child(i);
											{
												let e = C.derived(() => ({
													props: U(l, o(), r(), a(), {
														id: t.id,
														style: { pointerEvents: c() }
													}),
													wrapperProps: s()
												}));
												C.snippet(u, () => t.popper ?? C.noop, () => C.get(e));
											}
											C.append(e, i);
										},
										$$slots: { default: !0 }
									});
								},
								$$slots: { default: !0 }
							});
						},
						$$slots: { default: !0 }
					});
				},
				$$slots: { focusScope: !0 }
			}), C.append(e, d);
		},
		$$slots: { content: !0 }
	}), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/popper-layer/popper-layer.svelte
var Qp = /* @__PURE__ */ new Set(/* @__PURE__ */ "$$slots.$$events.$$legacy.popper.open.onEscapeKeydown.escapeKeydownBehavior.preventOverflowTextSelection.id.onPointerDown.onPointerUp.side.sideOffset.align.alignOffset.arrowPadding.avoidCollisions.collisionBoundary.collisionPadding.sticky.hideWhenDetached.updatePositionStrategy.strategy.dir.preventScroll.wrapperId.style.onPlaced.onInteractOutside.onCloseAutoFocus.onOpenAutoFocus.onFocusOutside.interactOutsideBehavior.loop.trapFocus.isValidEvent.customAnchor.isStatic.ref.shouldRender".split("."));
function $p(e, t) {
	let n = C.prop(t, "interactOutsideBehavior", 3, "close"), r = C.prop(t, "trapFocus", 3, !0), i = C.prop(t, "isValidEvent", 3, () => !1), a = C.prop(t, "customAnchor", 3, null), o = C.prop(t, "isStatic", 3, !1), s = C.rest_props(t, Qp);
	var c = C.comment(), l = C.first_child(c), u = (e) => {
		Zp(e, C.spread_props({
			get popper() {
				return t.popper;
			},
			get onEscapeKeydown() {
				return t.onEscapeKeydown;
			},
			get escapeKeydownBehavior() {
				return t.escapeKeydownBehavior;
			},
			get preventOverflowTextSelection() {
				return t.preventOverflowTextSelection;
			},
			get id() {
				return t.id;
			},
			get onPointerDown() {
				return t.onPointerDown;
			},
			get onPointerUp() {
				return t.onPointerUp;
			},
			get side() {
				return t.side;
			},
			get sideOffset() {
				return t.sideOffset;
			},
			get align() {
				return t.align;
			},
			get alignOffset() {
				return t.alignOffset;
			},
			get arrowPadding() {
				return t.arrowPadding;
			},
			get avoidCollisions() {
				return t.avoidCollisions;
			},
			get collisionBoundary() {
				return t.collisionBoundary;
			},
			get collisionPadding() {
				return t.collisionPadding;
			},
			get sticky() {
				return t.sticky;
			},
			get hideWhenDetached() {
				return t.hideWhenDetached;
			},
			get updatePositionStrategy() {
				return t.updatePositionStrategy;
			},
			get strategy() {
				return t.strategy;
			},
			get dir() {
				return t.dir;
			},
			get preventScroll() {
				return t.preventScroll;
			},
			get wrapperId() {
				return t.wrapperId;
			},
			get style() {
				return t.style;
			},
			get onPlaced() {
				return t.onPlaced;
			},
			get customAnchor() {
				return a();
			},
			get isStatic() {
				return o();
			},
			get enabled() {
				return t.open;
			},
			get onInteractOutside() {
				return t.onInteractOutside;
			},
			get onCloseAutoFocus() {
				return t.onCloseAutoFocus;
			},
			get onOpenAutoFocus() {
				return t.onOpenAutoFocus;
			},
			get interactOutsideBehavior() {
				return n();
			},
			get loop() {
				return t.loop;
			},
			get trapFocus() {
				return r();
			},
			get isValidEvent() {
				return i();
			},
			get onFocusOutside() {
				return t.onFocusOutside;
			},
			forceMount: !1,
			get ref() {
				return t.ref;
			}
		}, () => s));
	};
	C.if(l, (e) => {
		t.shouldRender && e(u);
	}), C.append(e, c);
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/popper-layer/popper-layer-force-mount.svelte
var em = /* @__PURE__ */ new Set(/* @__PURE__ */ "$$slots.$$events.$$legacy.popper.onEscapeKeydown.escapeKeydownBehavior.preventOverflowTextSelection.id.onPointerDown.onPointerUp.side.sideOffset.align.alignOffset.arrowPadding.avoidCollisions.collisionBoundary.collisionPadding.sticky.hideWhenDetached.updatePositionStrategy.strategy.dir.preventScroll.wrapperId.style.onPlaced.onInteractOutside.onCloseAutoFocus.onOpenAutoFocus.onFocusOutside.interactOutsideBehavior.loop.trapFocus.isValidEvent.customAnchor.isStatic.enabled".split("."));
function tm(e, t) {
	let n = C.prop(t, "interactOutsideBehavior", 3, "close"), r = C.prop(t, "trapFocus", 3, !0), i = C.prop(t, "isValidEvent", 3, () => !1), a = C.prop(t, "customAnchor", 3, null), o = C.prop(t, "isStatic", 3, !1), s = C.rest_props(t, em);
	Zp(e, C.spread_props({
		get popper() {
			return t.popper;
		},
		get onEscapeKeydown() {
			return t.onEscapeKeydown;
		},
		get escapeKeydownBehavior() {
			return t.escapeKeydownBehavior;
		},
		get preventOverflowTextSelection() {
			return t.preventOverflowTextSelection;
		},
		get id() {
			return t.id;
		},
		get onPointerDown() {
			return t.onPointerDown;
		},
		get onPointerUp() {
			return t.onPointerUp;
		},
		get side() {
			return t.side;
		},
		get sideOffset() {
			return t.sideOffset;
		},
		get align() {
			return t.align;
		},
		get alignOffset() {
			return t.alignOffset;
		},
		get arrowPadding() {
			return t.arrowPadding;
		},
		get avoidCollisions() {
			return t.avoidCollisions;
		},
		get collisionBoundary() {
			return t.collisionBoundary;
		},
		get collisionPadding() {
			return t.collisionPadding;
		},
		get sticky() {
			return t.sticky;
		},
		get hideWhenDetached() {
			return t.hideWhenDetached;
		},
		get updatePositionStrategy() {
			return t.updatePositionStrategy;
		},
		get strategy() {
			return t.strategy;
		},
		get dir() {
			return t.dir;
		},
		get preventScroll() {
			return t.preventScroll;
		},
		get wrapperId() {
			return t.wrapperId;
		},
		get style() {
			return t.style;
		},
		get onPlaced() {
			return t.onPlaced;
		},
		get customAnchor() {
			return a();
		},
		get isStatic() {
			return o();
		},
		get enabled() {
			return t.enabled;
		},
		get onInteractOutside() {
			return t.onInteractOutside;
		},
		get onCloseAutoFocus() {
			return t.onCloseAutoFocus;
		},
		get onOpenAutoFocus() {
			return t.onOpenAutoFocus;
		},
		get interactOutsideBehavior() {
			return n();
		},
		get loop() {
			return t.loop;
		},
		get trapFocus() {
			return r();
		},
		get isValidEvent() {
			return i();
		},
		get onFocusOutside() {
			return t.onFocusOutside;
		}
	}, () => s, { forceMount: !0 }));
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/menu/utils.js
var nm = [Du, " "], rm = [
	Cu,
	Au,
	Ou
], im = [
	Eu,
	ku,
	"End"
], am = [...rm, ...im];
[...nm], [...nm];
function om(e) {
	return e === "indeterminate";
}
function sm(e) {
	return om(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function cm(e) {
	return e.pointerType === "mouse";
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/focus.js
function lm(e, { select: t = !1 } = {}) {
	if (!e || !e.focus) return;
	let n = du(e);
	if (n.activeElement === e) return;
	let r = n.activeElement;
	e.focus({ preventScroll: !0 }), e !== r && Wu(e) && t && e.select();
}
function um(e, { select: t = !1 } = {}, n) {
	let r = n();
	for (let i of e) if (lm(i, { select: t }), n() !== r) return !0;
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/is-using-keyboard/is-using-keyboard.svelte.js
var dm = C.state(!1), fm = class e {
	static _refs = 0;
	static _cleanup;
	constructor() {
		C.user_effect(() => (e._refs === 0 && (e._cleanup = C.effect_root(() => {
			let e = [], t = (e) => {
				C.set(dm, !1);
			};
			return e.push(R(document, "pointerdown", t, { capture: !0 }), R(document, "keydown", (e) => {
				C.set(dm, !0);
			}, { capture: !0 })), C.user_effect(() => {
				if (C.get(dm)) return R(document, "pointermove", t, { capture: !0 });
			}), Pl(...e);
		})), e._refs++, () => {
			e._refs--, e._refs === 0 && (C.set(dm, !1), e._cleanup?.());
		}));
	}
	get current() {
		return C.get(dm);
	}
	set current(e) {
		C.set(dm, e, !0);
	}
};
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/tabbable.js
function pm() {
	return {
		getShadowRoot: !0,
		displayCheck: typeof ResizeObserver == "function" && ResizeObserver.toString().includes("[native code]") ? "full" : "none"
	};
}
function mm(e, t) {
	if (!yf(e, pm())) return hm(e, t);
	let n = du(e), r = _f(n.body, pm());
	t === "prev" && r.reverse();
	let i = r.indexOf(e);
	return i === -1 ? n.body : r.slice(i + 1)[0];
}
function hm(e, t) {
	let n = du(e);
	if (!xf(e, pm())) return n.body;
	let r = vf(n.body, pm());
	t === "prev" && r.reverse();
	let i = r.indexOf(e);
	return i === -1 ? n.body : r.slice(i + 1).find((e) => yf(e, pm())) ?? n.body;
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/menu/menu.svelte.js
var gm = new W("Menu.Root"), _m = new W("Menu.Root | Menu.Sub"), vm = new W("Menu.Content"), ym = new W("Menu.Group | Menu.RadioGroup"), bm = new W("Menu.RadioGroup"), xm = new W("Menu.CheckboxGroup"), Sm = new bd("bitsmenuopen", {
	bubbles: !1,
	cancelable: !0
}), Cm = Su({
	component: "menu",
	parts: [
		"trigger",
		"content",
		"sub-trigger",
		"item",
		"group",
		"group-heading",
		"checkbox-group",
		"checkbox-item",
		"radio-group",
		"radio-item",
		"separator",
		"sub-content",
		"arrow"
	]
}), wm = 100, Tm = 1, Em = class {
	#e;
	#t = null;
	#n = null;
	#r = !1;
	#i = null;
	#a = null;
	#o = null;
	#s = null;
	#c = null;
	constructor(e) {
		this.#e = e, G([
			e.triggerNode,
			e.contentNode,
			e.enabled
		], ([e, t, n]) => {
			if (this.#y(), !e || !t || !n) return;
			let r = (e) => {
				cm(e) && (this.#s = {
					x: e.clientX,
					y: e.clientY
				}, this.#r || this.#p(e, "content"));
			}, i = (e) => {
				cm(e) && this.#m(e, "content");
			}, a = (e) => {
				cm(e) && (this.#r || this.#p(e, "trigger"));
			}, o = (e) => {
				if (cm(e)) {
					if (Vu(e.relatedTarget)) {
						let n = this.#e.subContentSelector(), r = e.relatedTarget.closest(n);
						if (r && r !== t && r.id && t.querySelector(`[aria-controls="${r.id}"]`)) return;
					}
					this.#m(e, "trigger");
				}
			}, s = (e) => {
				cm(e) && this.#g();
			}, c = (e) => {
				cm(e) && this.#g();
			};
			return e.addEventListener("pointermove", r), e.addEventListener("pointerleave", i), e.addEventListener("pointerenter", s), t.addEventListener("pointermove", a), t.addEventListener("pointerleave", o), t.addEventListener("pointerenter", c), () => {
				e.removeEventListener("pointermove", r), e.removeEventListener("pointerleave", i), e.removeEventListener("pointerenter", s), t.removeEventListener("pointermove", a), t.removeEventListener("pointerleave", o), t.removeEventListener("pointerenter", c), this.#y();
			};
		}), $l(() => {
			this.#y();
		});
	}
	#l() {
		let e = this.#e.parentContentNode();
		return e ? e.getBoundingClientRect() : this.#e.triggerNode()?.getBoundingClientRect() ?? null;
	}
	#u(e, t) {
		let n = this.#e.triggerNode(), r = this.#e.contentNode();
		if (!n || !r) return null;
		let i = n.getBoundingClientRect(), a = r.getBoundingClientRect(), o = jm(i, a), s, c, l;
		return t === "content" ? (s = this.#r ? this.#a ?? e : e, c = a) : (s = this.#s ?? e, c = this.#l() ?? i, l = a), this.#a = s, {
			corridor: Mm(i, a, o),
			intent: Nm(s, c, o, t, l),
			targetRect: c,
			side: o
		};
	}
	#d(e, t, n) {
		return Dm(e, t) || Dm(e, n);
	}
	#f(e, t) {
		let n = Am(e, t);
		return this.#c !== null && n > this.#c - Tm ? !1 : (this.#c = n, !0);
	}
	#p(e, t) {
		let n = {
			x: e.clientX,
			y: e.clientY
		};
		this.#u(n, t) && (this.#i = t, this.#o = n);
	}
	#m(e, t) {
		if (!this.#e.enabled()) return;
		let n = this.#e.triggerNode(), r = this.#e.contentNode();
		if (!n || !r) return;
		let i = e.relatedTarget;
		if (Vu(i) && (t === "content" && r.contains(i) || t === "trigger" && n.contains(i))) return;
		let a = {
			x: e.clientX,
			y: e.clientY
		}, o = this.#u(a, t);
		o && (!Om(a, o.targetRect) && !this.#d(a, o.corridor, o.intent) ? this.#E() : (this.#r = !0, this.#i = t, this.#o = a, this.#c = Am(a, o.targetRect), this.#e.setIsPointerInTransit(!0), this.#S(), this.#w()));
	}
	#h = null;
	#g() {
		if (!this.#r) return;
		let e = this.#i === "trigger";
		this.#C(), this.#T(), this.#r = !1, this.#E(), e ? (this.#_(), this.#h = setTimeout(() => {
			this.#h = null, this.#e.setIsPointerInTransit(!1);
		}, 100)) : this.#e.setIsPointerInTransit(!1);
	}
	#_() {
		this.#h !== null && (clearTimeout(this.#h), this.#h = null);
	}
	#v() {
		let e = this.#o;
		this.#C(), this.#T(), this.#_(), this.#r = !1, this.#e.setIsPointerInTransit(!1), this.#E(), this.#e.onIntentExit(e);
	}
	#y() {
		this.#C(), this.#T(), this.#_(), this.#r && this.#e.setIsPointerInTransit(!1), this.#r = !1, this.#i = null, this.#a = null, this.#o = null, this.#s = null, this.#c = null;
	}
	#b(e) {
		let t = this.#e.contentNode();
		if (!t) return !1;
		let n = t.ownerDocument.elementFromPoint(e.x, e.y);
		if (!n) return !1;
		let r = this.#e.subContentSelector(), i = n.closest(r);
		return !i || i === t ? !1 : i.id ? !!t.querySelector(`[aria-controls="${i.id}"]`) : !1;
	}
	#x = (e) => {
		if (!this.#r || !this.#i || !cm(e)) return;
		let t = this.#e.triggerNode(), n = this.#e.contentNode();
		if (!t || !n) {
			this.#v();
			return;
		}
		let r = {
			x: e.clientX,
			y: e.clientY
		};
		this.#o = r;
		let i = t.getBoundingClientRect(), a = n.getBoundingClientRect();
		if (this.#i === "content" && Om(r, a) || this.#i === "trigger" && km(r, i, 4)) {
			this.#g();
			return;
		}
		if (this.#b(r)) {
			this.#w();
			return;
		}
		let o = this.#u(r, this.#i);
		o && this.#d(r, o.corridor, o.intent) ? this.#f(r, o.targetRect) && this.#w() : this.#v();
	};
	#S() {
		if (this.#t) return;
		let e = du(this.#e.triggerNode() ?? this.#e.contentNode());
		e && (e.addEventListener("pointermove", this.#x, !0), this.#t = () => {
			e.removeEventListener("pointermove", this.#x, !0), this.#t = null;
		});
	}
	#C() {
		this.#t?.();
	}
	#w() {
		this.#T(), this.#n = setTimeout(() => {
			this.#n = null, this.#r && this.#v();
		}, wm);
	}
	#T() {
		this.#n !== null && (clearTimeout(this.#n), this.#n = null);
	}
	#E() {
		this.#i = null, this.#a = null, this.#o = null, this.#c = null;
	}
};
function Dm(e, t) {
	let { x: n, y: r } = e, i = !1;
	for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
		let o = t[e].x, s = t[e].y, c = t[a].x, l = t[a].y;
		s > r != l > r && n < (c - o) * (r - s) / (l - s) + o && (i = !i);
	}
	return i;
}
function Om(e, t) {
	return e.x >= t.left && e.x <= t.right && e.y >= t.top && e.y <= t.bottom;
}
function km(e, t, n) {
	return e.x >= t.left + n && e.x <= t.right - n && e.y >= t.top + n && e.y <= t.bottom - n;
}
function Am(e, t) {
	let n = Math.max(t.left - e.x, 0, e.x - t.right), r = Math.max(t.top - e.y, 0, e.y - t.bottom);
	return Math.hypot(n, r);
}
function jm(e, t) {
	let n = e.left + e.width / 2, r = e.top + e.height / 2, i = t.left + t.width / 2, a = t.top + t.height / 2, o = i - n, s = a - r;
	return Math.abs(o) > Math.abs(s) ? o > 0 ? "right" : "left" : s > 0 ? "bottom" : "top";
}
function Mm(e, t, n) {
	switch (n) {
		case "top": return [
			{
				x: Math.min(e.left, t.left) - 2,
				y: e.top
			},
			{
				x: Math.min(e.left, t.left) - 2,
				y: t.bottom
			},
			{
				x: Math.max(e.right, t.right) + 2,
				y: t.bottom
			},
			{
				x: Math.max(e.right, t.right) + 2,
				y: e.top
			}
		];
		case "bottom": return [
			{
				x: Math.min(e.left, t.left) - 2,
				y: e.bottom
			},
			{
				x: Math.min(e.left, t.left) - 2,
				y: t.top
			},
			{
				x: Math.max(e.right, t.right) + 2,
				y: t.top
			},
			{
				x: Math.max(e.right, t.right) + 2,
				y: e.bottom
			}
		];
		case "left": return [
			{
				x: e.left,
				y: Math.min(e.top, t.top) - 2
			},
			{
				x: t.right,
				y: Math.min(e.top, t.top) - 2
			},
			{
				x: t.right,
				y: Math.max(e.bottom, t.bottom) + 2
			},
			{
				x: e.left,
				y: Math.max(e.bottom, t.bottom) + 2
			}
		];
		case "right": return [
			{
				x: e.right,
				y: Math.min(e.top, t.top) - 2
			},
			{
				x: t.left,
				y: Math.min(e.top, t.top) - 2
			},
			{
				x: t.left,
				y: Math.max(e.bottom, t.bottom) + 2
			},
			{
				x: e.right,
				y: Math.max(e.bottom, t.bottom) + 2
			}
		];
	}
}
function Nm(e, t, n, r, i) {
	let a = r === "trigger" ? Pm(n) : n, o = i ? Math.min(t.top, i.top) - 8 : t.top - 8, s = i ? Math.max(t.bottom, i.bottom) + 8 : t.bottom + 8, c = i ? Math.min(t.left, i.left) - 8 : t.left - 8, l = i ? Math.max(t.right, i.right) + 8 : t.right + 8;
	switch (a) {
		case "right": return [
			e,
			{
				x: t.left,
				y: o
			},
			{
				x: t.left,
				y: s
			}
		];
		case "left": return [
			e,
			{
				x: t.right,
				y: o
			},
			{
				x: t.right,
				y: s
			}
		];
		case "bottom": return [
			e,
			{
				x: c,
				y: t.top
			},
			{
				x: l,
				y: t.top
			}
		];
		case "top": return [
			e,
			{
				x: c,
				y: t.bottom
			},
			{
				x: l,
				y: t.bottom
			}
		];
	}
}
function Pm(e) {
	switch (e) {
		case "top": return "bottom";
		case "bottom": return "top";
		case "left": return "right";
		case "right": return "left";
	}
}
var Fm = class e {
	static create(t) {
		let n = new e(t);
		return gm.set(n);
	}
	opts;
	isUsingKeyboard = new fm();
	#e = C.state(!1);
	get ignoreCloseAutoFocus() {
		return C.get(this.#e);
	}
	set ignoreCloseAutoFocus(e) {
		C.set(this.#e, e, !0);
	}
	#t = C.state(!1);
	get isPointerInTransit() {
		return C.get(this.#t);
	}
	set isPointerInTransit(e) {
		C.set(this.#t, e, !0);
	}
	constructor(e) {
		this.opts = e;
	}
	getBitsAttr = (e) => Cm.getAttr(e, this.opts.variant.current);
}, Im = class e {
	static create(t, n) {
		return _m.set(new e(t, n, null));
	}
	opts;
	root;
	parentMenu;
	#e = C.state(V(() => ""));
	get contentId() {
		return C.get(this.#e);
	}
	set contentId(e) {
		C.set(this.#e, e);
	}
	#t = C.state(null);
	get contentNode() {
		return C.get(this.#t);
	}
	set contentNode(e) {
		C.set(this.#t, e, !0);
	}
	contentPresence;
	#n = C.state(null);
	get triggerNode() {
		return C.get(this.#n);
	}
	set triggerNode(e) {
		C.set(this.#n, e, !0);
	}
	constructor(e, t, n) {
		this.opts = e, this.root = t, this.parentMenu = n, this.contentPresence = new Ju({
			ref: V(() => this.contentNode),
			open: this.opts.open,
			onComplete: () => {
				this.opts.onOpenChangeComplete.current(this.opts.open.current);
			},
			shouldSkipExitAnimation: () => this.root.opts.variant.current !== "menubar" || this.parentMenu !== null ? !1 : this.root.opts.shouldSkipExitAnimation?.() ?? !1
		}), n && G(() => n.opts.open.current, () => {
			n.opts.open.current || (this.opts.open.current = !1);
		});
	}
	toggleOpen() {
		this.opts.open.current = !this.opts.open.current;
	}
	onOpen() {
		this.opts.open.current = !0;
	}
	onClose() {
		this.opts.open.current = !1;
	}
}, Lm = class e {
	static create(t) {
		return vm.set(new e(t, _m.get()));
	}
	opts;
	parentMenu;
	rovingFocusGroup;
	domContext;
	attachment;
	#e = C.state("");
	get search() {
		return C.get(this.#e);
	}
	set search(e) {
		C.set(this.#e, e, !0);
	}
	#t = 0;
	#n;
	#r = C.state(!1);
	get mounted() {
		return C.get(this.#r);
	}
	set mounted(e) {
		C.set(this.#r, e, !0);
	}
	pressedItem = null;
	#i;
	constructor(e, t) {
		this.opts = e, this.parentMenu = t, this.domContext = new mu(e.ref), this.attachment = K(this.opts.ref, (e) => {
			this.parentMenu.contentNode !== e && (this.parentMenu.contentNode = e);
		}), t.contentId = e.id, this.#i = e.isSub ?? !1, this.onkeydown = this.onkeydown.bind(this), this.onblur = this.onblur.bind(this), this.onfocus = this.onfocus.bind(this), this.handleInteractOutside = this.handleInteractOutside.bind(this), new Em({
			contentNode: () => this.parentMenu.contentNode,
			triggerNode: () => this.parentMenu.triggerNode,
			parentContentNode: () => this.parentMenu.parentMenu?.contentNode ?? null,
			subContentSelector: () => `[${this.parentMenu.root.getBitsAttr("sub-content")}]`,
			enabled: () => this.parentMenu.opts.open.current && !!this.parentMenu.triggerNode?.hasAttribute(this.parentMenu.root.getBitsAttr("sub-trigger")),
			onIntentExit: (e) => {
				this.parentMenu.opts.open.current = !1, this.#s(e);
			},
			setIsPointerInTransit: (e) => {
				this.parentMenu.root.isPointerInTransit = e;
			}
		}), this.#n = new Pp({
			getActiveElement: () => this.domContext.getActiveElement(),
			getWindow: () => this.domContext.getWindow()
		}).handleTypeaheadSearch, this.rovingFocusGroup = new Ku({
			rootNode: V(() => this.parentMenu.contentNode),
			candidateAttr: this.parentMenu.root.getBitsAttr("item"),
			loop: this.opts.loop,
			orientation: V(() => "vertical")
		}), G(() => this.parentMenu.contentNode, (e) => e ? Sm.listen(e, () => {
			tu(() => {
				this.parentMenu.root.isUsingKeyboard.current && this.rovingFocusGroup.focusFirstCandidate();
			});
		}) : void 0), C.user_effect(() => {
			this.parentMenu.opts.open.current || (this.domContext.getWindow().clearTimeout(this.#t), this.clearPressedItem());
		});
	}
	#a() {
		let e = this.parentMenu.contentNode;
		return e ? Array.from(e.querySelectorAll(`[${this.parentMenu.root.getBitsAttr("item")}]:not([data-disabled])`)) : [];
	}
	#o() {
		return this.parentMenu.root.isPointerInTransit;
	}
	#s(e) {
		if (!e) return;
		let t = this.parentMenu.parentMenu?.contentNode;
		if (!t) return;
		let n = this.domContext.getDocument().elementFromPoint(e.x, e.y);
		if (!Vu(n)) return;
		let r = n.closest(`[${this.parentMenu.root.getBitsAttr("sub-trigger")}]`);
		r && t.contains(r) && r !== this.parentMenu.triggerNode && r.dispatchEvent(new PointerEvent("pointermove", {
			bubbles: !0,
			cancelable: !0,
			pointerType: "mouse",
			clientX: e.x,
			clientY: e.y
		}));
	}
	onCloseAutoFocus = (e) => {
		this.opts.onCloseAutoFocus.current?.(e), e.defaultPrevented || this.#i || (this.parentMenu.root.ignoreCloseAutoFocus ? e.preventDefault() : this.parentMenu.triggerNode && yf(this.parentMenu.triggerNode) && (e.preventDefault(), this.parentMenu.triggerNode.focus()));
	};
	handleTabKeyDown(e) {
		let t = this.parentMenu;
		for (; t.parentMenu !== null;) t = t.parentMenu;
		if (!t.triggerNode) return;
		e.preventDefault();
		let n = mm(t.triggerNode, e.shiftKey ? "prev" : "next");
		n ? (this.parentMenu.root.ignoreCloseAutoFocus = !0, t.onClose(), tu(() => {
			n.focus(), tu(() => {
				this.parentMenu.root.ignoreCloseAutoFocus = !1;
			});
		})) : this.domContext.getDocument().body.focus();
	}
	onkeydown(e) {
		if (e.defaultPrevented) return;
		if (e.key === "Tab") {
			this.handleTabKeyDown(e);
			return;
		}
		let t = e.target, n = e.currentTarget;
		if (!Bu(t) || !Bu(n)) return;
		let r = t.closest(`[${this.parentMenu.root.getBitsAttr("content")}]`)?.id === this.parentMenu.contentId.current, i = e.ctrlKey || e.altKey || e.metaKey, a = e.key.length === 1;
		if (this.rovingFocusGroup.handleKeydown(t, e) || e.code === "Space") return;
		let o = this.#a();
		r && !i && a && this.#n(e.key, o), e.target?.id === this.parentMenu.contentId.current && am.includes(e.key) && (e.preventDefault(), im.includes(e.key) && o.reverse(), um(o, { select: !1 }, () => this.domContext.getActiveElement()));
	}
	onblur(e) {
		Vu(e.currentTarget) && Vu(e.target) && (e.currentTarget.contains?.(e.target) || (this.domContext.getWindow().clearTimeout(this.#t), this.search = ""));
	}
	onfocus(e) {
		this.parentMenu.root.isUsingKeyboard.current && tu(() => this.rovingFocusGroup.focusFirstCandidate());
	}
	onItemEnter() {
		return this.#o();
	}
	onItemLeave(e) {
		e.currentTarget.hasAttribute(this.parentMenu.root.getBitsAttr("sub-trigger")) || this.#o() || this.parentMenu.root.isUsingKeyboard.current || this.parentMenu.opts.open.current && (this.parentMenu.contentNode?.focus({ preventScroll: !0 }), this.rovingFocusGroup.setCurrentTabStopId(""));
	}
	onTriggerLeave() {
		return !!this.#o();
	}
	handleInteractOutside(e) {
		Hu(e.target) && (wd(e, this.parentMenu.triggerNode) ? e.preventDefault() : (this.parentMenu.root.ignoreCloseAutoFocus = !0, tu(() => {
			this.parentMenu.root.ignoreCloseAutoFocus = !1;
		})));
	}
	clearPressedItem = () => {
		this.pressedItem = null;
	};
	get shouldRender() {
		return this.parentMenu.contentPresence.shouldRender;
	}
	#c = C.derived(() => ({ open: this.parentMenu.opts.open.current }));
	get snippetProps() {
		return C.get(this.#c);
	}
	set snippetProps(e) {
		C.set(this.#c, e);
	}
	#l = C.derived(() => ({
		id: this.opts.id.current,
		role: "menu",
		"aria-orientation": "vertical",
		[this.parentMenu.root.getBitsAttr("content")]: "",
		"data-state": vu(this.parentMenu.opts.open.current),
		...yu(this.parentMenu.contentPresence.transitionStatus),
		onkeydown: this.onkeydown,
		onblur: this.onblur,
		onfocus: this.onfocus,
		onpointerdowncapture: this.clearPressedItem,
		dir: this.parentMenu.root.opts.dir.current,
		style: {
			pointerEvents: "auto",
			contain: "layout style"
		},
		...this.attachment
	}));
	get props() {
		return C.get(this.#l);
	}
	set props(e) {
		C.set(this.#l, e);
	}
	popperProps = { onCloseAutoFocus: (e) => this.onCloseAutoFocus(e) };
}, Rm = class {
	opts;
	content;
	attachment;
	#e = C.state(!1);
	constructor(e, t) {
		this.opts = e, this.content = t, this.attachment = K(this.opts.ref), this.onpointermove = this.onpointermove.bind(this), this.onpointerleave = this.onpointerleave.bind(this), this.onfocus = this.onfocus.bind(this), this.onblur = this.onblur.bind(this);
	}
	onpointermove(e) {
		if (!e.defaultPrevented && cm(e)) {
			if (this.opts.disabled.current) this.content.onItemLeave(e);
			else {
				if (this.content.onItemEnter()) return;
				let t = e.currentTarget;
				if (!Bu(t)) return;
				t.focus({ preventScroll: !0 });
			}
		}
	}
	onpointerleave(e) {
		e.defaultPrevented || cm(e) && this.content.onItemLeave(e);
	}
	onfocus(e) {
		tu(() => {
			e.defaultPrevented || this.opts.disabled.current || C.set(this.#e, !0);
		});
	}
	onblur(e) {
		tu(() => {
			e.defaultPrevented || C.set(this.#e, !1);
		});
	}
	#t = C.derived(() => ({
		id: this.opts.id.current,
		tabindex: -1,
		role: "menuitem",
		"aria-disabled": hu(this.opts.disabled.current),
		"data-disabled": gu(this.opts.disabled.current),
		"data-highlighted": C.get(this.#e) ? "" : void 0,
		[this.content.parentMenu.root.getBitsAttr("item")]: "",
		onpointermove: this.onpointermove,
		onpointerleave: this.onpointerleave,
		onfocus: this.onfocus,
		onblur: this.onblur,
		...this.attachment
	}));
	get props() {
		return C.get(this.#t);
	}
	set props(e) {
		C.set(this.#t, e);
	}
}, zm = class e {
	static create(t) {
		let n = new Rm(t, vm.get());
		return new e(t, n);
	}
	opts;
	item;
	root;
	constructor(e, t) {
		this.opts = e, this.item = t, this.root = t.content.parentMenu.root, this.onkeydown = this.onkeydown.bind(this), this.onclick = this.onclick.bind(this), this.onpointerdown = this.onpointerdown.bind(this), this.onpointerup = this.onpointerup.bind(this);
	}
	#e() {
		if (this.item.opts.disabled.current) return;
		let e = new CustomEvent("menuitemselect", {
			bubbles: !0,
			cancelable: !0
		});
		this.opts.onSelect.current(e), e.defaultPrevented ? this.item.content.parentMenu.root.isUsingKeyboard.current = !1 : this.opts.closeOnSelect.current && this.item.content.parentMenu.root.opts.onClose();
	}
	onkeydown(e) {
		let t = this.item.content.search !== "";
		if (!(this.item.opts.disabled.current || t && e.key === " ") && nm.includes(e.key)) {
			if (!Bu(e.currentTarget)) return;
			e.currentTarget.click(), e.preventDefault();
		}
	}
	onclick(e) {
		this.item.opts.disabled.current || this.#e();
	}
	onpointerup(e) {
		let t = this.item.content, n = t.pressedItem;
		if (t.pressedItem = null, e.defaultPrevented || n?.item === this) return;
		let r = n && Math.hypot(e.clientX - n.x, e.clientY - n.y) < 4 ? n.item.item.opts.ref.current : e.currentTarget;
		Bu(r) && r.click();
	}
	onpointerdown(e) {
		this.item.content.pressedItem = {
			item: this,
			x: e.clientX,
			y: e.clientY
		};
	}
	#t = C.derived(() => U(this.item.props, {
		onclick: this.onclick,
		onpointerdown: this.onpointerdown,
		onpointerup: this.onpointerup,
		onkeydown: this.onkeydown
	}));
	get props() {
		return C.get(this.#t);
	}
	set props(e) {
		C.set(this.#t, e);
	}
}, Bm = class e {
	static create(t, n) {
		let r = new zm(t, new Rm(t, vm.get()));
		return new e(t, r, n);
	}
	opts;
	item;
	group;
	constructor(e, t, n = null) {
		this.opts = e, this.item = t, this.group = n, this.group && (G(() => this.group.opts.value.current, (e) => {
			this.opts.checked.current = e.includes(this.opts.value.current);
		}), G(() => this.opts.checked.current, (e) => {
			e ? this.group.addValue(this.opts.value.current) : this.group.removeValue(this.opts.value.current);
		}));
	}
	toggleChecked() {
		this.opts.indeterminate.current ? (this.opts.indeterminate.current = !1, this.opts.checked.current = !0) : this.opts.checked.current = !this.opts.checked.current;
	}
	#e = C.derived(() => ({
		checked: this.opts.checked.current,
		indeterminate: this.opts.indeterminate.current
	}));
	get snippetProps() {
		return C.get(this.#e);
	}
	set snippetProps(e) {
		C.set(this.#e, e);
	}
	#t = C.derived(() => ({
		...this.item.props,
		role: "menuitemcheckbox",
		"aria-checked": bu(this.opts.checked.current, this.opts.indeterminate.current),
		"data-state": sm(this.opts.checked.current),
		[this.item.root.getBitsAttr("checkbox-item")]: ""
	}));
	get props() {
		return C.get(this.#t);
	}
	set props(e) {
		C.set(this.#t, e);
	}
}, Vm = class e {
	static create(t) {
		return ym.set(new e(t, gm.get()));
	}
	opts;
	root;
	attachment;
	#e = C.state(void 0);
	get groupHeadingId() {
		return C.get(this.#e);
	}
	set groupHeadingId(e) {
		C.set(this.#e, e, !0);
	}
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = K(this.opts.ref);
	}
	#t = C.derived(() => ({
		id: this.opts.id.current,
		role: "group",
		"aria-labelledby": this.groupHeadingId,
		[this.root.getBitsAttr("group")]: "",
		...this.attachment
	}));
	get props() {
		return C.get(this.#t);
	}
	set props(e) {
		C.set(this.#t, e);
	}
}, Hm = class e {
	static create(t) {
		let n = xm.getOr(null);
		if (n) return new e(t, n);
		let r = bm.getOr(null);
		return r ? new e(t, r) : new e(t, ym.get());
	}
	opts;
	group;
	attachment;
	constructor(e, t) {
		this.opts = e, this.group = t, this.attachment = K(this.opts.ref, (e) => this.group.groupHeadingId = e?.id);
	}
	#e = C.derived(() => ({
		id: this.opts.id.current,
		[this.group.root.getBitsAttr("group-heading")]: "",
		...this.attachment
	}));
	get props() {
		return C.get(this.#e);
	}
	set props(e) {
		C.set(this.#e, e);
	}
}, Um = class e {
	static create(t) {
		return new e(t, gm.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = K(this.opts.ref);
	}
	#e = C.derived(() => ({
		id: this.opts.id.current,
		role: "separator",
		[this.root.getBitsAttr("separator")]: "",
		...this.attachment
	}));
	get props() {
		return C.get(this.#e);
	}
	set props(e) {
		C.set(this.#e, e);
	}
}, Wm = class e {
	static create(t) {
		return new e(t, _m.get());
	}
	opts;
	parentMenu;
	attachment;
	#e = C.state(C.proxy({
		x: 0,
		y: 0
	}));
	virtualElement = H({ getBoundingClientRect: () => DOMRect.fromRect({
		width: 0,
		height: 0,
		...C.get(this.#e)
	}) });
	#t = null;
	constructor(e, t) {
		this.opts = e, this.parentMenu = t, this.attachment = K(this.opts.ref, (e) => this.parentMenu.triggerNode = e), this.oncontextmenu = this.oncontextmenu.bind(this), this.onpointerdown = this.onpointerdown.bind(this), this.onpointermove = this.onpointermove.bind(this), this.onpointercancel = this.onpointercancel.bind(this), this.onpointerup = this.onpointerup.bind(this), G(() => C.get(this.#e), (e) => {
			this.virtualElement.current = { getBoundingClientRect: () => DOMRect.fromRect({
				width: 0,
				height: 0,
				...e
			}) };
		}), G(() => this.opts.disabled.current, (e) => {
			e && this.#n();
		}), $l(() => this.#n());
	}
	#n() {
		this.#t !== null && fu(this.opts.ref.current).clearTimeout(this.#t);
	}
	#r(e) {
		C.set(this.#e, {
			x: e.clientX,
			y: e.clientY
		}, !0), this.parentMenu.onOpen();
	}
	oncontextmenu(e) {
		e.defaultPrevented || this.opts.disabled.current || (this.#n(), this.#r(e), e.preventDefault(), this.parentMenu.contentNode?.focus());
	}
	onpointerdown(e) {
		this.opts.disabled.current || cm(e) || (this.#n(), this.#t = fu(this.opts.ref.current).setTimeout(() => this.#r(e), 700));
	}
	onpointermove(e) {
		this.opts.disabled.current || cm(e) || this.#n();
	}
	onpointercancel(e) {
		this.opts.disabled.current || cm(e) || this.#n();
	}
	onpointerup(e) {
		this.opts.disabled.current || cm(e) || this.#n();
	}
	#i = C.derived(() => ({
		id: this.opts.id.current,
		disabled: this.opts.disabled.current,
		"data-disabled": gu(this.opts.disabled.current),
		"data-state": vu(this.parentMenu.opts.open.current),
		[jd]: "",
		tabindex: -1,
		onpointerdown: this.onpointerdown,
		onpointermove: this.onpointermove,
		onpointercancel: this.onpointercancel,
		onpointerup: this.onpointerup,
		oncontextmenu: this.oncontextmenu,
		...this.attachment
	}));
	get props() {
		return C.get(this.#i);
	}
	set props(e) {
		C.set(this.#i, e);
	}
};
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/context-menu/components/context-menu.svelte
function Gm(e, t) {
	C.push(t, !0);
	let n = C.prop(t, "open", 15, !1), r = C.prop(t, "onOpenChange", 3, q), i = C.prop(t, "onOpenChangeComplete", 3, q), a = Fm.create({
		variant: V(() => "context-menu"),
		dir: vd(() => t.dir),
		onClose: () => {
			n(!1), r()?.(!1);
		}
	});
	Im.create({
		open: V(() => n(), (e) => {
			n(e), r()(e);
		}),
		onOpenChangeComplete: V(() => i())
	}, a), Dp(e, {
		children: (e, n) => {
			var r = C.comment(), i = C.first_child(r);
			C.snippet(i, () => t.children ?? C.noop), C.append(e, r);
		},
		$$slots: { default: !0 }
	}), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/menu/components/menu-item.svelte
var Km = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children",
	"ref",
	"id",
	"disabled",
	"onSelect",
	"closeOnSelect"
]), qm = C.from_html("<div><!></div>");
function Jm(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "ref", 15, null), i = C.prop(t, "id", 19, () => J(n)), a = C.prop(t, "disabled", 3, !1), o = C.prop(t, "onSelect", 3, q), s = C.prop(t, "closeOnSelect", 3, !0), c = C.rest_props(t, Km), l = zm.create({
		id: V(() => i()),
		disabled: V(() => a()),
		onSelect: V(() => o()),
		ref: V(() => r(), (e) => r(e)),
		closeOnSelect: V(() => s())
	}), u = C.derived(() => U(c, l.props));
	var d = C.comment(), f = C.first_child(d), p = (e) => {
		var n = C.comment(), r = C.first_child(n);
		C.snippet(r, () => t.child, () => ({ props: C.get(u) })), C.append(e, n);
	}, m = (e) => {
		var n = qm();
		C.attribute_effect(n, () => ({ ...C.get(u) }));
		var r = C.child(n);
		C.snippet(r, () => t.children ?? C.noop), C.reset(n), C.append(e, n);
	};
	C.if(f, (e) => {
		t.child ? e(p) : e(m, -1);
	}), C.append(e, d), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/menu/components/menu-group.svelte
var Ym = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), Xm = C.from_html("<div><!></div>");
function Zm(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "ref", 15, null), i = C.prop(t, "id", 19, () => J(n)), a = C.rest_props(t, Ym), o = Vm.create({
		id: V(() => i()),
		ref: V(() => r(), (e) => r(e))
	}), s = C.derived(() => U(a, o.props));
	var c = C.comment(), l = C.first_child(c), u = (e) => {
		var n = C.comment(), r = C.first_child(n);
		C.snippet(r, () => t.child, () => ({ props: C.get(s) })), C.append(e, n);
	}, d = (e) => {
		var n = Xm();
		C.attribute_effect(n, () => ({ ...C.get(s) }));
		var r = C.child(n);
		C.snippet(r, () => t.children ?? C.noop), C.reset(n), C.append(e, n);
	};
	C.if(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), C.append(e, c), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/menu/components/menu-group-heading.svelte
var Qm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), $m = C.from_html("<div><!></div>");
function eh(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "ref", 15, null), i = C.prop(t, "id", 19, () => J(n)), a = C.rest_props(t, Qm), o = Hm.create({
		id: V(() => i()),
		ref: V(() => r(), (e) => r(e))
	}), s = C.derived(() => U(a, o.props));
	var c = C.comment(), l = C.first_child(c), u = (e) => {
		var n = C.comment(), r = C.first_child(n);
		C.snippet(r, () => t.child, () => ({ props: C.get(s) })), C.append(e, n);
	}, d = (e) => {
		var n = $m();
		C.attribute_effect(n, () => ({ ...C.get(s) }));
		var r = C.child(n);
		C.snippet(r, () => t.children ?? C.noop), C.reset(n), C.append(e, n);
	};
	C.if(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), C.append(e, c), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/context-menu/components/context-menu-content.svelte
var th = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"child",
	"children",
	"ref",
	"loop",
	"onInteractOutside",
	"onCloseAutoFocus",
	"onOpenAutoFocus",
	"preventScroll",
	"side",
	"sideOffset",
	"align",
	"onEscapeKeydown",
	"forceMount",
	"trapFocus",
	"style"
]), nh = C.from_html("<div><div><!></div></div>");
function rh(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "id", 19, () => J(n)), i = C.prop(t, "ref", 15, null), a = C.prop(t, "loop", 3, !0), o = C.prop(t, "onInteractOutside", 3, q), s = C.prop(t, "onCloseAutoFocus", 3, q), c = C.prop(t, "onOpenAutoFocus", 3, q), l = C.prop(t, "preventScroll", 3, !0), u = C.prop(t, "side", 3, "right"), d = C.prop(t, "sideOffset", 3, 2), f = C.prop(t, "align", 3, "start"), p = C.prop(t, "onEscapeKeydown", 3, q), m = C.prop(t, "forceMount", 3, !1), h = C.prop(t, "trapFocus", 3, !1), g = C.rest_props(t, th), _ = Lm.create({
		id: V(() => r()),
		loop: V(() => a()),
		ref: V(() => i(), (e) => i(e)),
		onCloseAutoFocus: V(() => s())
	}), v = C.derived(() => U(g, _.props, {
		side: u(),
		sideOffset: d(),
		align: f(),
		onOpenAutoFocus: c(),
		isValidEvent: x,
		trapFocus: h(),
		loop: a(),
		id: r(),
		ref: _.opts.ref,
		preventScroll: l(),
		onInteractOutside: y,
		onEscapeKeydown: b,
		shouldRender: _.shouldRender
	}));
	function y(e) {
		o()(e), e.defaultPrevented || e.target && e.target instanceof Element && Td(e, `[${_.parentMenu.root.getBitsAttr("sub-content")}]`) || _.parentMenu.onClose();
	}
	function b(e) {
		p()(e), e.defaultPrevented || _.parentMenu.onClose();
	}
	function x(e) {
		if ("button" in e && e.button === 2) {
			let t = e.target;
			return t ? t.closest(`[${jd}]`) !== _.parentMenu.triggerNode : !1;
		}
		return !1;
	}
	var S = C.comment(), w = C.first_child(S), T = (e) => {
		tm(e, C.spread_props(() => C.get(v), () => _.popperProps, {
			get enabled() {
				return _.parentMenu.opts.open.current;
			},
			popper: (e, n) => {
				let r = () => (n?.()).props, i = () => (n?.()).wrapperProps, a = C.derived(() => U(r(), { style: jp("context-menu") }, { style: t.style }));
				var o = C.comment(), s = C.first_child(o), c = (e) => {
					var n = C.comment(), r = C.first_child(n);
					{
						let e = C.derived(() => ({
							props: C.get(a),
							wrapperProps: i(),
							..._.snippetProps
						}));
						C.snippet(r, () => t.child, () => C.get(e));
					}
					C.append(e, n);
				}, l = (e) => {
					var n = nh();
					C.attribute_effect(n, () => ({ ...i() }));
					var r = C.child(n);
					C.attribute_effect(r, () => ({ ...C.get(a) }));
					var o = C.child(r);
					C.snippet(o, () => t.children ?? C.noop), C.reset(r), C.reset(n), C.append(e, n);
				};
				C.if(s, (e) => {
					t.child ? e(c) : e(l, -1);
				}), C.append(e, o);
			},
			$$slots: { popper: !0 }
		}));
	}, E = (e) => {
		$p(e, C.spread_props(() => C.get(v), () => _.popperProps, {
			get open() {
				return _.parentMenu.opts.open.current;
			},
			popper: (e, n) => {
				let r = () => (n?.()).props, i = () => (n?.()).wrapperProps, a = C.derived(() => U(r(), { style: jp("context-menu") }, { style: t.style }));
				var o = C.comment(), s = C.first_child(o), c = (e) => {
					var n = C.comment(), r = C.first_child(n);
					{
						let e = C.derived(() => ({
							props: C.get(a),
							wrapperProps: i(),
							..._.snippetProps
						}));
						C.snippet(r, () => t.child, () => C.get(e));
					}
					C.append(e, n);
				}, l = (e) => {
					var n = nh();
					C.attribute_effect(n, () => ({ ...i() }));
					var r = C.child(n);
					C.attribute_effect(r, () => ({ ...C.get(a) }));
					var o = C.child(r);
					C.snippet(o, () => t.children ?? C.noop), C.reset(r), C.reset(n), C.append(e, n);
				};
				C.if(s, (e) => {
					t.child ? e(c) : e(l, -1);
				}), C.append(e, o);
			},
			$$slots: { popper: !0 }
		}));
	};
	C.if(w, (e) => {
		m() ? e(T) : m() || e(E, 1);
	}), C.append(e, S), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/context-menu/components/context-menu-trigger.svelte
var ih = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"child",
	"children",
	"disabled"
]), ah = C.from_html("<div><!></div>");
function oh(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "id", 19, () => J(n)), i = C.prop(t, "ref", 15, null), a = C.prop(t, "disabled", 3, !1), o = C.rest_props(t, ih), s = Wm.create({
		id: V(() => r()),
		disabled: V(() => a()),
		ref: V(() => i(), (e) => i(e))
	}), c = C.derived(() => U(o, s.props, { style: { pointerEvents: "auto" } }, {
		style: t.style,
		tabindex: t.tabindex
	}));
	var l = C.comment(), u = C.first_child(l);
	C.component(u, () => Fp, (e, n) => {
		n(e, {
			get id() {
				return r();
			},
			get virtualEl() {
				return s.virtualElement;
			},
			get ref() {
				return s.opts.ref;
			},
			children: (e, n) => {
				var r = C.comment(), i = C.first_child(r), a = (e) => {
					var n = C.comment(), r = C.first_child(n);
					C.snippet(r, () => t.child, () => ({ props: C.get(c) })), C.append(e, n);
				}, o = (e) => {
					var n = ah();
					C.attribute_effect(n, () => ({ ...C.get(c) }));
					var r = C.child(n);
					C.snippet(r, () => t.children ?? C.noop), C.reset(n), C.append(e, n);
				};
				C.if(i, (e) => {
					t.child ? e(a) : e(o, -1);
				}), C.append(e, r);
			},
			$$slots: { default: !0 }
		});
	}), C.append(e, l), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/menu/components/menu-separator.svelte
var sh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"child",
	"children"
]), ch = C.from_html("<div><!></div>");
function lh(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "ref", 15, null), i = C.prop(t, "id", 19, () => J(n)), a = C.rest_props(t, sh), o = Um.create({
		id: V(() => i()),
		ref: V(() => r(), (e) => r(e))
	}), s = C.derived(() => U(a, o.props));
	var c = C.comment(), l = C.first_child(c), u = (e) => {
		var n = C.comment(), r = C.first_child(n);
		C.snippet(r, () => t.child, () => ({ props: C.get(s) })), C.append(e, n);
	}, d = (e) => {
		var n = ch();
		C.attribute_effect(n, () => ({ ...C.get(s) }));
		var r = C.child(n);
		C.snippet(r, () => t.children ?? C.noop), C.reset(n), C.append(e, n);
	};
	C.if(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), C.append(e, c), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/menu/components/menu-checkbox-item.svelte
var uh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children",
	"ref",
	"checked",
	"id",
	"onCheckedChange",
	"disabled",
	"onSelect",
	"closeOnSelect",
	"indeterminate",
	"onIndeterminateChange",
	"value"
]), dh = C.from_html("<div><!></div>");
function fh(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "ref", 15, null), i = C.prop(t, "checked", 15, !1), a = C.prop(t, "id", 19, () => J(n)), o = C.prop(t, "onCheckedChange", 3, q), s = C.prop(t, "disabled", 3, !1), c = C.prop(t, "onSelect", 3, q), l = C.prop(t, "closeOnSelect", 3, !0), u = C.prop(t, "indeterminate", 15, !1), d = C.prop(t, "onIndeterminateChange", 3, q), f = C.prop(t, "value", 3, ""), p = C.rest_props(t, uh), m = xm.getOr(null);
	P(() => {
		m && f() && (m.opts.value.current.includes(f()) ? i(!0) : i(!1));
	}), G.pre(() => f(), () => {
		m && f() && (m.opts.value.current.includes(f()) ? i(!0) : i(!1));
	});
	let h = Bm.create({
		checked: V(() => i(), (e) => {
			e !== i() && (i(e), o()(e));
		}),
		id: V(() => a()),
		disabled: V(() => s()),
		onSelect: V(() => g),
		ref: V(() => r(), (e) => r(e)),
		closeOnSelect: V(() => l()),
		indeterminate: V(() => u(), (e) => {
			e !== u() && (u(e), d()(e));
		}),
		value: V(() => f())
	}, m);
	function g(e) {
		c()(e), e.defaultPrevented || h.toggleChecked();
	}
	let _ = C.derived(() => U(p, h.props));
	var v = C.comment(), y = C.first_child(v), b = (e) => {
		var n = C.comment(), r = C.first_child(n);
		C.snippet(r, () => t.child, () => ({
			checked: i(),
			indeterminate: u(),
			props: C.get(_)
		})), C.append(e, n);
	}, x = (e) => {
		var n = dh();
		C.attribute_effect(n, () => ({ ...C.get(_) }));
		var r = C.child(n);
		C.snippet(r, () => t.children ?? C.noop, () => ({
			checked: i(),
			indeterminate: u()
		})), C.reset(n), C.append(e, n);
	};
	C.if(y, (e) => {
		t.child ? e(b) : e(x, -1);
	}), C.append(e, v), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/dialog/components/dialog.svelte
function ph(e, t) {
	C.push(t, !0);
	let n = C.prop(t, "open", 15, !1), r = C.prop(t, "onOpenChange", 3, q), i = C.prop(t, "onOpenChangeComplete", 3, q);
	Zu.create({
		variant: V(() => "dialog"),
		open: V(() => n(), (e) => {
			n(e), r()(e);
		}),
		onOpenChangeComplete: V(() => i())
	});
	var a = C.comment(), o = C.first_child(a);
	C.snippet(o, () => t.children ?? C.noop), C.append(e, a), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/dialog/components/dialog-close.svelte
var mh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"id",
	"ref",
	"disabled"
]), hh = C.from_html("<button><!></button>");
function gh(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "id", 19, () => J(n)), i = C.prop(t, "ref", 15, null), a = C.prop(t, "disabled", 3, !1), o = C.rest_props(t, mh), s = Qu.create({
		variant: V(() => "close"),
		id: V(() => r()),
		ref: V(() => i(), (e) => i(e)),
		disabled: V(() => !!a())
	}), c = C.derived(() => U(o, s.props));
	var l = C.comment(), u = C.first_child(l), d = (e) => {
		var n = C.comment(), r = C.first_child(n);
		C.snippet(r, () => t.child, () => ({ props: C.get(c) })), C.append(e, n);
	}, f = (e) => {
		var n = hh();
		C.attribute_effect(n, () => ({ ...C.get(c) }));
		var r = C.child(n);
		C.snippet(r, () => t.children ?? C.noop), C.reset(n), C.append(e, n);
	};
	C.if(u, (e) => {
		t.child ? e(d) : e(f, -1);
	}), C.append(e, l), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/dialog/components/dialog-content.svelte
var _h = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"children",
	"child",
	"ref",
	"forceMount",
	"onCloseAutoFocus",
	"onOpenAutoFocus",
	"onEscapeKeydown",
	"onInteractOutside",
	"trapFocus",
	"preventScroll",
	"preventOverflowTextSelection",
	"restoreScrollDelay",
	"preventBodyPointerEvents"
]), vh = C.from_html("<!> <!>", 1), yh = C.from_html("<!> <div><!></div>", 1);
function bh(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "id", 19, () => J(n)), i = C.prop(t, "ref", 15, null), a = C.prop(t, "forceMount", 3, !1), o = C.prop(t, "onCloseAutoFocus", 3, q), s = C.prop(t, "onOpenAutoFocus", 3, q), c = C.prop(t, "onEscapeKeydown", 3, q), l = C.prop(t, "onInteractOutside", 3, q), u = C.prop(t, "trapFocus", 3, !0), d = C.prop(t, "preventScroll", 3, !0), f = C.prop(t, "preventOverflowTextSelection", 3, !0), p = C.prop(t, "restoreScrollDelay", 3, null), m = C.prop(t, "preventBodyPointerEvents", 3, !0), h = C.rest_props(t, _h), g = td.create({
		id: V(() => r()),
		ref: V(() => i(), (e) => i(e))
	}), _ = () => m() || !g.root.overlayNode, v = C.derived(() => U(h, g.props));
	var y = C.comment(), b = C.first_child(y), x = (e) => {
		wf(e, {
			get ref() {
				return g.opts.ref;
			},
			loop: !0,
			get trapFocus() {
				return u();
			},
			get enabled() {
				return g.root.opts.open.current;
			},
			get onOpenAutoFocus() {
				return s();
			},
			get onCloseAutoFocus() {
				return o();
			},
			focusScope: (e, n) => {
				let r = () => (n?.()).props;
				Vd(e, C.spread_props(() => C.get(v), {
					get enabled() {
						return g.root.opts.open.current;
					},
					get ref() {
						return g.opts.ref;
					},
					onEscapeKeydown: (e) => {
						c()(e), e.defaultPrevented || g.root.handleClose();
					},
					children: (e, n) => {
						Rd(e, C.spread_props(() => C.get(v), {
							get ref() {
								return g.opts.ref;
							},
							get enabled() {
								return g.root.opts.open.current;
							},
							onInteractOutside: (e) => {
								l()(e), e.defaultPrevented || g.root.handleClose();
							},
							children: (e, n) => {
								jf(e, C.spread_props(() => C.get(v), {
									get preventOverflowTextSelection() {
										return f();
									},
									get ref() {
										return g.opts.ref;
									},
									get enabled() {
										return g.root.opts.open.current;
									},
									children: (e, n) => {
										var i = C.comment(), a = C.first_child(i), o = (e) => {
											var n = vh(), i = C.first_child(n), a = (e) => {
												Xf(e, {
													get preventScroll() {
														return d();
													},
													get restoreScrollDelay() {
														return p();
													},
													blockPointer: _
												});
											};
											C.if(i, (e) => {
												g.root.opts.open.current && e(a);
											});
											var o = C.sibling(i, 2);
											{
												let e = C.derived(() => ({
													props: U(C.get(v), r()),
													...g.snippetProps
												}));
												C.snippet(o, () => t.child, () => C.get(e));
											}
											C.append(e, n);
										}, s = (e) => {
											var n = yh(), i = C.first_child(n);
											Xf(i, {
												get preventScroll() {
													return d();
												},
												blockPointer: _
											});
											var a = C.sibling(i, 2);
											C.attribute_effect(a, (e) => ({ ...e }), [() => U(C.get(v), r())]);
											var o = C.child(a);
											C.snippet(o, () => t.children ?? C.noop), C.reset(a), C.append(e, n);
										};
										C.if(a, (e) => {
											t.child ? e(o) : e(s, -1);
										}), C.append(e, i);
									},
									$$slots: { default: !0 }
								}));
							},
							$$slots: { default: !0 }
						}));
					},
					$$slots: { default: !0 }
				}));
			},
			$$slots: { focusScope: !0 }
		});
	};
	C.if(b, (e) => {
		(g.shouldRender || a()) && e(x);
	}), C.append(e, y), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/svelte-resize-observer.svelte.js
var xh = /* @__PURE__ */ new WeakMap();
function Sh(e) {
	let t = xh.get(e);
	if (t) return t;
	let n = /* @__PURE__ */ new WeakMap();
	return t = {
		observer: new e.ResizeObserver((e) => {
			for (let t of e) {
				let e = n.get(t.target);
				if (e) for (let t of [...e]) t();
			}
		}),
		callbacksByNode: n,
		targetCount: 0
	}, xh.set(e, t), t;
}
function Ch(e, t) {
	let n = fu(e), r = Sh(n), i = r.callbacksByNode.get(e);
	return i === void 0 ? (i = /* @__PURE__ */ new Set(), r.callbacksByNode.set(e, i), r.targetCount++) : r.observer.unobserve(e), i.add(t), r.observer.observe(e), () => {
		let i = r.callbacksByNode.get(e);
		i && (i.delete(t), i.size || (r.callbacksByNode.delete(e), r.observer.unobserve(e), --r.targetCount > 0 || (r.observer.disconnect(), xh.delete(n))));
	};
}
var wh = class {
	#e;
	#t;
	#n;
	constructor(e, t, n) {
		this.#e = e, this.#t = t, this.#n = n, this.handler = this.handler.bind(this), C.user_effect(this.handler);
	}
	handler() {
		let e = 0, t = this.#e();
		if (!t) return;
		let n = fu(t), r = Ch(t, () => {
			this.#n?.(), n.cancelAnimationFrame(e), e = n.requestAnimationFrame(this.#t);
		});
		return () => {
			n.cancelAnimationFrame(e), r();
		};
	}
}, Th = class {
	opts;
	present;
	#e;
	#t = C.state(!1);
	#n = !1;
	#r = C.state(void 0);
	#i = null;
	constructor(e) {
		this.opts = e, this.present = this.opts.open, C.set(this.#t, e.open.current, !0), this.#e = new qu({
			ref: this.opts.ref,
			afterTick: this.opts.open
		}), $l(() => this.#o()), G(() => this.present.current, (e) => {
			this.#n ? (this.#o(), e && C.set(this.#t, !0), C.set(this.#r, e ? "starting" : "ending", !0), e && (this.#i = window.requestAnimationFrame(() => {
				this.#i = null, this.present.current && C.set(this.#r, void 0);
			})), this.#e.run(() => {
				e === this.present.current && (e || C.set(this.#t, !1), C.set(this.#r, void 0));
			})) : this.#n = !0;
		});
	}
	#a = C.derived(() => C.get(this.#t));
	get isPresent() {
		return C.get(this.#a);
	}
	set isPresent(e) {
		C.set(this.#a, e);
	}
	get transitionStatus() {
		return C.get(this.#r);
	}
	#o() {
		this.#i !== null && (window.cancelAnimationFrame(this.#i), this.#i = null);
	}
};
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/utilities/presence-layer/presence-layer.svelte
function Eh(e, t) {
	C.push(t, !0);
	let n = new Th({
		open: V(() => t.open),
		ref: P(() => t.ref)
	});
	var r = C.comment(), i = C.first_child(r), a = (e) => {
		var r = C.comment(), i = C.first_child(r);
		C.snippet(i, () => t.presence ?? C.noop, () => ({
			present: n.isPresent,
			transitionStatus: n.transitionStatus
		})), C.append(e, r);
	};
	C.if(i, (e) => {
		(t.forceMount || t.open || n.isPresent) && e(a);
	}), C.append(e, r), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/clamp.js
function Dh(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/internal/state-machine.js
var Oh = class {
	state;
	#e;
	constructor(e, t) {
		this.state = H(e), this.#e = t, this.dispatch = this.dispatch.bind(this);
	}
	#t(e) {
		return this.#e[this.state.current][e] ?? this.state.current;
	}
	dispatch(e) {
		this.state.current = this.#t(e);
	}
}, kh = Su({
	component: "scroll-area",
	parts: [
		"root",
		"viewport",
		"corner",
		"thumb",
		"scrollbar"
	]
}), Ah = new W("ScrollArea.Root"), jh = new W("ScrollArea.Scrollbar"), Mh = new W("ScrollArea.ScrollbarVisible"), Nh = new W("ScrollArea.ScrollbarAxis"), Ph = new W("ScrollArea.ScrollbarShared"), Fh = class e {
	static create(t) {
		return Ah.set(new e(t));
	}
	opts;
	attachment;
	#e = C.state(null);
	get scrollAreaNode() {
		return C.get(this.#e);
	}
	set scrollAreaNode(e) {
		C.set(this.#e, e, !0);
	}
	#t = C.state(null);
	get viewportNode() {
		return C.get(this.#t);
	}
	set viewportNode(e) {
		C.set(this.#t, e, !0);
	}
	#n = C.state(null);
	get contentNode() {
		return C.get(this.#n);
	}
	set contentNode(e) {
		C.set(this.#n, e, !0);
	}
	#r = C.state(null);
	get scrollbarXNode() {
		return C.get(this.#r);
	}
	set scrollbarXNode(e) {
		C.set(this.#r, e, !0);
	}
	#i = C.state(null);
	get scrollbarYNode() {
		return C.get(this.#i);
	}
	set scrollbarYNode(e) {
		C.set(this.#i, e, !0);
	}
	#a = C.state(0);
	get cornerWidth() {
		return C.get(this.#a);
	}
	set cornerWidth(e) {
		C.set(this.#a, e, !0);
	}
	#o = C.state(0);
	get cornerHeight() {
		return C.get(this.#o);
	}
	set cornerHeight(e) {
		C.set(this.#o, e, !0);
	}
	#s = C.state(!1);
	get scrollbarXEnabled() {
		return C.get(this.#s);
	}
	set scrollbarXEnabled(e) {
		C.set(this.#s, e, !0);
	}
	#c = C.state(!1);
	get scrollbarYEnabled() {
		return C.get(this.#c);
	}
	set scrollbarYEnabled(e) {
		C.set(this.#c, e, !0);
	}
	domContext;
	constructor(e) {
		this.opts = e, this.attachment = K(e.ref, (e) => this.scrollAreaNode = e), this.domContext = new mu(e.ref);
	}
	#l = C.derived(() => ({
		id: this.opts.id.current,
		dir: this.opts.dir.current,
		style: {
			position: "relative",
			"--bits-scroll-area-corner-height": `${this.cornerHeight}px`,
			"--bits-scroll-area-corner-width": `${this.cornerWidth}px`
		},
		[kh.root]: "",
		...this.attachment
	}));
	get props() {
		return C.get(this.#l);
	}
	set props(e) {
		C.set(this.#l, e);
	}
}, Ih = class e {
	static create(t) {
		return new e(t, Ah.get());
	}
	opts;
	root;
	attachment;
	#e = H(null);
	contentAttachment = K(this.#e, (e) => this.root.contentNode = e);
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = K(e.ref, (e) => this.root.viewportNode = e);
	}
	#t = C.derived(() => ({
		id: this.opts.id.current,
		style: {
			overflowX: this.root.scrollbarXEnabled ? "scroll" : "hidden",
			overflowY: this.root.scrollbarYEnabled ? "scroll" : "hidden"
		},
		[kh.viewport]: "",
		...this.attachment
	}));
	get props() {
		return C.get(this.#t);
	}
	set props(e) {
		C.set(this.#t, e);
	}
	#n = C.derived(() => ({
		id: `${this.opts.id.current}-content`,
		"data-scroll-area-content": "",
		style: { minWidth: this.root.scrollbarXEnabled ? "fit-content" : void 0 },
		...this.contentAttachment
	}));
	get contentProps() {
		return C.get(this.#n);
	}
	set contentProps(e) {
		C.set(this.#n, e);
	}
}, Lh = class e {
	static create(t) {
		return jh.set(new e(t, Ah.get()));
	}
	opts;
	root;
	#e = C.derived(() => this.opts.orientation.current === "horizontal");
	get isHorizontal() {
		return C.get(this.#e);
	}
	set isHorizontal(e) {
		C.set(this.#e, e);
	}
	#t = C.state(!1);
	get hasThumb() {
		return C.get(this.#t);
	}
	set hasThumb(e) {
		C.set(this.#t, e, !0);
	}
	constructor(e, t) {
		this.opts = e, this.root = t, G(() => this.isHorizontal, (e) => e ? (this.root.scrollbarXEnabled = !0, () => {
			this.root.scrollbarXEnabled = !1;
		}) : (this.root.scrollbarYEnabled = !0, () => {
			this.root.scrollbarYEnabled = !1;
		}));
	}
}, Rh = class e {
	static create() {
		return new e(jh.get());
	}
	scrollbar;
	root;
	#e = C.state(!1);
	get isVisible() {
		return C.get(this.#e);
	}
	set isVisible(e) {
		C.set(this.#e, e, !0);
	}
	constructor(e) {
		this.scrollbar = e, this.root = e.root, C.user_effect(() => {
			let e = this.root.scrollAreaNode, t = this.root.opts.scrollHideDelay.current, n = 0;
			if (!e) return;
			let r = Pl(R(e, "pointerenter", () => {
				this.root.domContext.clearTimeout(n), P(() => this.isVisible = !0);
			}), R(e, "pointerleave", () => {
				n && this.root.domContext.clearTimeout(n), n = this.root.domContext.setTimeout(() => {
					P(() => {
						this.scrollbar.hasThumb = !1, this.isVisible = !1;
					});
				}, t);
			}));
			return () => {
				this.root.domContext.getWindow().clearTimeout(n), r();
			};
		});
	}
	#t = C.derived(() => ({ "data-state": this.isVisible ? "visible" : "hidden" }));
	get props() {
		return C.get(this.#t);
	}
	set props(e) {
		C.set(this.#t, e);
	}
}, zh = class e {
	static create() {
		return new e(jh.get());
	}
	scrollbar;
	root;
	machine = new Oh("hidden", {
		hidden: { SCROLL: "scrolling" },
		scrolling: {
			SCROLL_END: "idle",
			POINTER_ENTER: "interacting"
		},
		interacting: {
			SCROLL: "interacting",
			POINTER_LEAVE: "idle"
		},
		idle: {
			HIDE: "hidden",
			SCROLL: "scrolling",
			POINTER_ENTER: "interacting"
		}
	});
	#e = C.derived(() => this.machine.state.current === "hidden");
	get isHidden() {
		return C.get(this.#e);
	}
	set isHidden(e) {
		C.set(this.#e, e);
	}
	constructor(e) {
		this.scrollbar = e, this.root = e.root;
		let t = Dd(() => this.machine.dispatch("SCROLL_END"), 100);
		C.user_effect(() => {
			let e = this.machine.state.current, t = this.root.opts.scrollHideDelay.current;
			if (e === "idle") {
				let e = this.root.domContext.setTimeout(() => this.machine.dispatch("HIDE"), t);
				return () => this.root.domContext.clearTimeout(e);
			}
		}), C.user_effect(() => {
			let e = this.root.viewportNode;
			if (!e) return;
			let n = this.scrollbar.isHorizontal ? "scrollLeft" : "scrollTop", r = e[n], i = R(e, "scroll", () => {
				let i = e[n];
				r !== i && (this.machine.dispatch("SCROLL"), t()), r = i;
			});
			return () => {
				i(), t.destroy();
			};
		}), this.onpointerenter = this.onpointerenter.bind(this), this.onpointerleave = this.onpointerleave.bind(this);
	}
	onpointerenter(e) {
		this.machine.dispatch("POINTER_ENTER");
	}
	onpointerleave(e) {
		this.machine.dispatch("POINTER_LEAVE");
	}
	#t = C.derived(() => ({
		"data-state": this.machine.state.current === "hidden" ? "hidden" : "visible",
		onpointerenter: this.onpointerenter,
		onpointerleave: this.onpointerleave
	}));
	get props() {
		return C.get(this.#t);
	}
	set props(e) {
		C.set(this.#t, e);
	}
}, Bh = class e {
	static create() {
		return new e(jh.get());
	}
	scrollbar;
	root;
	#e = C.state(!1);
	get isVisible() {
		return C.get(this.#e);
	}
	set isVisible(e) {
		C.set(this.#e, e, !0);
	}
	constructor(e) {
		this.scrollbar = e, this.root = e.root;
		let t = !1, n = () => {
			let e = this.root.viewportNode;
			e && (t = this.scrollbar.isHorizontal ? e.offsetWidth < e.scrollWidth : e.offsetHeight < e.scrollHeight);
		}, r = () => {
			this.isVisible = t;
		};
		new wh(() => this.root.viewportNode, r, n), new wh(() => this.root.contentNode, r, n);
	}
	#t = C.derived(() => ({ "data-state": this.isVisible ? "visible" : "hidden" }));
	get props() {
		return C.get(this.#t);
	}
	set props(e) {
		C.set(this.#t, e);
	}
}, Vh = class e {
	static create() {
		return Mh.set(new e(jh.get()));
	}
	scrollbar;
	root;
	#e = C.state(null);
	get thumbNode() {
		return C.get(this.#e);
	}
	set thumbNode(e) {
		C.set(this.#e, e, !0);
	}
	#t = C.state(0);
	get pointerOffset() {
		return C.get(this.#t);
	}
	set pointerOffset(e) {
		C.set(this.#t, e, !0);
	}
	#n = C.state({
		content: 0,
		viewport: 0,
		scrollbar: {
			size: 0,
			paddingStart: 0,
			paddingEnd: 0
		}
	});
	get sizes() {
		return C.get(this.#n);
	}
	set sizes(e) {
		C.set(this.#n, e);
	}
	#r = C.derived(() => qh(this.sizes.viewport, this.sizes.content));
	get thumbRatio() {
		return C.get(this.#r);
	}
	set thumbRatio(e) {
		C.set(this.#r, e);
	}
	#i = C.derived(() => this.thumbRatio > 0 && this.thumbRatio < 1);
	get hasThumb() {
		return C.get(this.#i);
	}
	set hasThumb(e) {
		C.set(this.#i, e);
	}
	#a = C.state("");
	get prevTransformStyle() {
		return C.get(this.#a);
	}
	set prevTransformStyle(e) {
		C.set(this.#a, e, !0);
	}
	constructor(e) {
		this.scrollbar = e, this.root = e.root, C.user_effect(() => {
			this.scrollbar.hasThumb = this.hasThumb;
		}), C.user_effect(() => {
			!this.scrollbar.hasThumb && this.thumbNode && (this.prevTransformStyle = this.thumbNode.style.transform);
		});
	}
	setSizes(e) {
		this.sizes = e;
	}
	getScrollPosition(e, t) {
		return Yh({
			pointerPos: e,
			pointerOffset: this.pointerOffset,
			sizes: this.sizes,
			dir: t
		});
	}
	onThumbPointerUp() {
		this.pointerOffset = 0;
	}
	onThumbPointerDown(e) {
		this.pointerOffset = e;
	}
	xOnThumbPositionChange() {
		if (!(this.root.viewportNode && this.thumbNode)) return;
		let e = this.root.viewportNode.scrollLeft, t = `translate3d(${Xh({
			scrollPos: e,
			sizes: this.sizes,
			dir: this.root.opts.dir.current
		})}px, 0, 0)`;
		this.thumbNode.style.transform = t, this.prevTransformStyle = t;
	}
	xOnWheelScroll(e) {
		this.root.viewportNode && (this.root.viewportNode.scrollLeft = e);
	}
	xOnDragScroll(e) {
		this.root.viewportNode && (this.root.viewportNode.scrollLeft = this.getScrollPosition(e, this.root.opts.dir.current));
	}
	yOnThumbPositionChange() {
		if (!(this.root.viewportNode && this.thumbNode)) return;
		let e = this.root.viewportNode.scrollTop, t = `translate3d(0, ${Xh({
			scrollPos: e,
			sizes: this.sizes
		})}px, 0)`;
		this.thumbNode.style.transform = t, this.prevTransformStyle = t;
	}
	yOnWheelScroll(e) {
		this.root.viewportNode && (this.root.viewportNode.scrollTop = e);
	}
	yOnDragScroll(e) {
		this.root.viewportNode && (this.root.viewportNode.scrollTop = this.getScrollPosition(e, this.root.opts.dir.current));
	}
}, Hh = class e {
	static create(t) {
		return Nh.set(new e(t, Mh.get()));
	}
	opts;
	scrollbarVis;
	root;
	scrollbar;
	attachment;
	#e = C.state();
	get computedStyle() {
		return C.get(this.#e);
	}
	set computedStyle(e) {
		C.set(this.#e, e, !0);
	}
	constructor(e, t) {
		this.opts = e, this.scrollbarVis = t, this.root = t.root, this.scrollbar = t.scrollbar, this.attachment = K(this.scrollbar.opts.ref, (e) => this.root.scrollbarXNode = e), C.user_effect(() => {
			this.scrollbar.opts.ref.current && this.opts.mounted.current && (this.computedStyle = getComputedStyle(this.scrollbar.opts.ref.current));
		}), C.user_effect(() => {
			this.onResize();
		});
	}
	onThumbPointerDown = (e) => {
		this.scrollbarVis.onThumbPointerDown(e.x);
	};
	onDragScroll = (e) => {
		this.scrollbarVis.xOnDragScroll(e.x);
	};
	onThumbPointerUp = () => {
		this.scrollbarVis.onThumbPointerUp();
	};
	onThumbPositionChange = () => {
		this.scrollbarVis.xOnThumbPositionChange();
	};
	onWheelScroll = (e, t) => {
		if (!this.root.viewportNode) return;
		let n = this.root.viewportNode.scrollLeft + e.deltaX;
		this.scrollbarVis.xOnWheelScroll(n), Qh(n, t) && e.preventDefault();
	};
	onResize = () => {
		this.scrollbar.opts.ref.current && this.root.viewportNode && this.computedStyle && this.scrollbarVis.setSizes({
			content: this.root.viewportNode.scrollWidth,
			viewport: this.root.viewportNode.offsetWidth,
			scrollbar: {
				size: this.scrollbar.opts.ref.current.clientWidth,
				paddingStart: Kh(this.computedStyle.paddingLeft),
				paddingEnd: Kh(this.computedStyle.paddingRight)
			}
		});
	};
	#t = C.derived(() => Jh(this.scrollbarVis.sizes));
	get thumbSize() {
		return C.get(this.#t);
	}
	set thumbSize(e) {
		C.set(this.#t, e);
	}
	#n = C.derived(() => ({
		id: this.scrollbar.opts.id.current,
		"data-orientation": "horizontal",
		style: {
			bottom: 0,
			left: this.root.opts.dir.current === "rtl" ? "var(--bits-scroll-area-corner-width)" : 0,
			right: this.root.opts.dir.current === "ltr" ? "var(--bits-scroll-area-corner-width)" : 0,
			"--bits-scroll-area-thumb-width": `${this.thumbSize}px`
		},
		...this.attachment
	}));
	get props() {
		return C.get(this.#n);
	}
	set props(e) {
		C.set(this.#n, e);
	}
}, Uh = class e {
	static create(t) {
		return Nh.set(new e(t, Mh.get()));
	}
	opts;
	scrollbarVis;
	root;
	scrollbar;
	attachment;
	#e = C.state();
	get computedStyle() {
		return C.get(this.#e);
	}
	set computedStyle(e) {
		C.set(this.#e, e, !0);
	}
	constructor(e, t) {
		this.opts = e, this.scrollbarVis = t, this.root = t.root, this.scrollbar = t.scrollbar, this.attachment = K(this.scrollbar.opts.ref, (e) => this.root.scrollbarYNode = e), C.user_effect(() => {
			this.scrollbar.opts.ref.current && this.opts.mounted.current && (this.computedStyle = getComputedStyle(this.scrollbar.opts.ref.current));
		}), C.user_effect(() => {
			this.onResize();
		}), this.onThumbPointerDown = this.onThumbPointerDown.bind(this), this.onDragScroll = this.onDragScroll.bind(this), this.onThumbPointerUp = this.onThumbPointerUp.bind(this), this.onThumbPositionChange = this.onThumbPositionChange.bind(this), this.onWheelScroll = this.onWheelScroll.bind(this), this.onResize = this.onResize.bind(this);
	}
	onThumbPointerDown(e) {
		this.scrollbarVis.onThumbPointerDown(e.y);
	}
	onDragScroll(e) {
		this.scrollbarVis.yOnDragScroll(e.y);
	}
	onThumbPointerUp() {
		this.scrollbarVis.onThumbPointerUp();
	}
	onThumbPositionChange() {
		this.scrollbarVis.yOnThumbPositionChange();
	}
	onWheelScroll(e, t) {
		if (!this.root.viewportNode) return;
		let n = this.root.viewportNode.scrollTop + e.deltaY;
		this.scrollbarVis.yOnWheelScroll(n), Qh(n, t) && e.preventDefault();
	}
	onResize() {
		this.scrollbar.opts.ref.current && this.root.viewportNode && this.computedStyle && this.scrollbarVis.setSizes({
			content: this.root.viewportNode.scrollHeight,
			viewport: this.root.viewportNode.offsetHeight,
			scrollbar: {
				size: this.scrollbar.opts.ref.current.clientHeight,
				paddingStart: Kh(this.computedStyle.paddingTop),
				paddingEnd: Kh(this.computedStyle.paddingBottom)
			}
		});
	}
	#t = C.derived(() => Jh(this.scrollbarVis.sizes));
	get thumbSize() {
		return C.get(this.#t);
	}
	set thumbSize(e) {
		C.set(this.#t, e);
	}
	#n = C.derived(() => ({
		id: this.scrollbar.opts.id.current,
		"data-orientation": "vertical",
		style: {
			top: 0,
			right: this.root.opts.dir.current === "ltr" ? 0 : void 0,
			left: this.root.opts.dir.current === "rtl" ? 0 : void 0,
			bottom: "var(--bits-scroll-area-corner-height)",
			"--bits-scroll-area-thumb-height": `${this.thumbSize}px`
		},
		...this.attachment
	}));
	get props() {
		return C.get(this.#n);
	}
	set props(e) {
		C.set(this.#n, e);
	}
}, Wh = class e {
	static create() {
		return Ph.set(new e(Nh.get()));
	}
	scrollbarState;
	root;
	scrollbarVis;
	scrollbar;
	#e = C.state(null);
	get rect() {
		return C.get(this.#e);
	}
	set rect(e) {
		C.set(this.#e, e);
	}
	#t = C.state("");
	get prevWebkitUserSelect() {
		return C.get(this.#t);
	}
	set prevWebkitUserSelect(e) {
		C.set(this.#t, e, !0);
	}
	handleResize;
	handleThumbPositionChange;
	handleWheelScroll;
	handleThumbPointerDown;
	handleThumbPointerUp;
	#n = C.derived(() => this.scrollbarVis.sizes.content - this.scrollbarVis.sizes.viewport);
	get maxScrollPos() {
		return C.get(this.#n);
	}
	set maxScrollPos(e) {
		C.set(this.#n, e);
	}
	constructor(e) {
		this.scrollbarState = e, this.root = e.root, this.scrollbarVis = e.scrollbarVis, this.scrollbar = e.scrollbarVis.scrollbar, this.handleResize = () => this.scrollbarState.onResize(), this.handleThumbPositionChange = this.scrollbarState.onThumbPositionChange, this.handleWheelScroll = this.scrollbarState.onWheelScroll, this.handleThumbPointerDown = this.scrollbarState.onThumbPointerDown, this.handleThumbPointerUp = this.scrollbarState.onThumbPointerUp, C.user_effect(() => {
			let e = this.maxScrollPos, t = this.scrollbar.opts.ref.current;
			return this.root.viewportNode, R(this.root.domContext.getDocument(), "wheel", (n) => {
				let r = n.target;
				t?.contains(r) && this.handleWheelScroll(n, e);
			}, { passive: !1 });
		}), C.user_pre_effect(() => {
			this.scrollbarVis.sizes, P(() => this.handleThumbPositionChange());
		}), new wh(() => this.scrollbar.opts.ref.current, this.handleResize), new wh(() => this.root.contentNode, this.handleResize), this.onpointerdown = this.onpointerdown.bind(this), this.onpointermove = this.onpointermove.bind(this), this.onpointerup = this.onpointerup.bind(this), this.onlostpointercapture = this.onlostpointercapture.bind(this);
	}
	handleDragScroll(e) {
		if (!this.rect) return;
		let t = e.clientX - this.rect.left, n = e.clientY - this.rect.top;
		this.scrollbarState.onDragScroll({
			x: t,
			y: n
		});
	}
	#r() {
		this.rect !== null && (this.root.domContext.getDocument().body.style.webkitUserSelect = this.prevWebkitUserSelect, this.root.viewportNode && (this.root.viewportNode.style.scrollBehavior = ""), this.rect = null);
	}
	onpointerdown(e) {
		e.button === 0 && (e.target.setPointerCapture(e.pointerId), this.rect = this.scrollbar.opts.ref.current?.getBoundingClientRect() ?? null, this.prevWebkitUserSelect = this.root.domContext.getDocument().body.style.webkitUserSelect, this.root.domContext.getDocument().body.style.webkitUserSelect = "none", this.root.viewportNode && (this.root.viewportNode.style.scrollBehavior = "auto"), this.handleDragScroll(e));
	}
	onpointermove(e) {
		this.handleDragScroll(e);
	}
	onpointerup(e) {
		let t = e.target;
		t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), this.#r();
	}
	onlostpointercapture(e) {
		this.#r();
	}
	#i = C.derived(() => U({
		...this.scrollbarState.props,
		style: {
			position: "absolute",
			...this.scrollbarState.props.style
		},
		[kh.scrollbar]: "",
		onpointerdown: this.onpointerdown,
		onpointermove: this.onpointermove,
		onpointerup: this.onpointerup,
		onlostpointercapture: this.onlostpointercapture
	}));
	get props() {
		return C.get(this.#i);
	}
	set props(e) {
		C.set(this.#i, e);
	}
}, Gh = class e {
	static create(t) {
		return new e(t, Ph.get());
	}
	opts;
	scrollbarState;
	attachment;
	#e;
	#t = C.state();
	#n = () => {
		C.get(this.#t) && (C.get(this.#t)(), C.set(this.#t, void 0));
	};
	#r = Dd(this.#n, 100);
	constructor(e, t) {
		this.opts = e, this.scrollbarState = t, this.#e = t.root, this.attachment = K(this.opts.ref, (e) => this.scrollbarState.scrollbarVis.thumbNode = e), C.user_effect(() => {
			let e = this.#e.viewportNode;
			if (!e) return;
			let t = () => {
				if (this.#r(), !C.get(this.#t)) {
					let t = $h(e, this.scrollbarState.handleThumbPositionChange);
					C.set(this.#t, t, !0), this.scrollbarState.handleThumbPositionChange();
				}
			};
			P(() => this.scrollbarState.handleThumbPositionChange());
			let n = R(e, "scroll", t);
			return () => {
				n(), this.#r.destroy(), this.#n();
			};
		}), this.onpointerdowncapture = this.onpointerdowncapture.bind(this), this.onpointerup = this.onpointerup.bind(this);
	}
	onpointerdowncapture(e) {
		let t = e.target;
		if (!t) return;
		let n = t.getBoundingClientRect(), r = e.clientX - n.left, i = e.clientY - n.top;
		this.scrollbarState.handleThumbPointerDown({
			x: r,
			y: i
		});
	}
	onpointerup(e) {
		this.scrollbarState.handleThumbPointerUp();
	}
	#i = C.derived(() => ({
		id: this.opts.id.current,
		"data-state": this.scrollbarState.scrollbarVis.hasThumb ? "visible" : "hidden",
		style: {
			width: "var(--bits-scroll-area-thumb-width)",
			height: "var(--bits-scroll-area-thumb-height)",
			transform: this.scrollbarState.scrollbarVis.prevTransformStyle
		},
		onpointerdowncapture: this.onpointerdowncapture,
		onpointerup: this.onpointerup,
		[kh.thumb]: "",
		...this.attachment
	}));
	get props() {
		return C.get(this.#i);
	}
	set props(e) {
		C.set(this.#i, e);
	}
};
function Kh(e) {
	return e ? Number.parseInt(e, 10) : 0;
}
function qh(e, t) {
	let n = e / t;
	return Number.isNaN(n) ? 0 : n;
}
function Jh(e) {
	let t = qh(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, r = (e.scrollbar.size - n) * t;
	return Math.max(r, 18);
}
function Yh({ pointerPos: e, pointerOffset: t, sizes: n, dir: r = "ltr" }) {
	let i = Jh(n), a = i / 2, o = t || a, s = i - o, c = n.scrollbar.paddingStart + o, l = n.scrollbar.size - n.scrollbar.paddingEnd - s, u = n.content - n.viewport, d = r === "ltr" ? [0, u] : [u * -1, 0];
	return Zh([c, l], d)(e);
}
function Xh({ scrollPos: e, sizes: t, dir: n = "ltr" }) {
	let r = Jh(t), i = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, a = t.scrollbar.size - i, o = t.content - t.viewport, s = a - r, c = n === "ltr" ? [0, o] : [o * -1, 0], l = Dh(e, c[0], c[1]);
	return Zh([0, o], [0, s])(l);
}
function Zh(e, t) {
	return (n) => {
		if (e[0] === e[1] || t[0] === t[1]) return t[0];
		let r = (t[1] - t[0]) / (e[1] - e[0]);
		return t[0] + r * (n - e[0]);
	};
}
function Qh(e, t) {
	return e > 0 && e < t;
}
function $h(e, t) {
	let n = {
		left: e.scrollLeft,
		top: e.scrollTop
	}, r = 0, i = fu(e);
	return (function a() {
		let o = {
			left: e.scrollLeft,
			top: e.scrollTop
		}, s = n.left !== o.left, c = n.top !== o.top;
		(s || c) && t(), n = o, r = i.requestAnimationFrame(a);
	})(), () => i.cancelAnimationFrame(r);
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/scroll-area/components/scroll-area.svelte
var eg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"type",
	"dir",
	"scrollHideDelay",
	"children",
	"child"
]), tg = C.from_html("<div><!></div>");
function ng(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "ref", 15, null), i = C.prop(t, "id", 19, () => J(n)), a = C.prop(t, "type", 3, "hover"), o = C.prop(t, "scrollHideDelay", 3, 600), s = C.rest_props(t, eg), c = Fh.create({
		type: V(() => a()),
		dir: vd(() => t.dir),
		scrollHideDelay: V(() => o()),
		id: V(() => i()),
		ref: V(() => r(), (e) => r(e))
	}), l = C.derived(() => U(s, c.props));
	var u = C.comment(), d = C.first_child(u), f = (e) => {
		var n = C.comment(), r = C.first_child(n);
		C.snippet(r, () => t.child, () => ({ props: C.get(l) })), C.append(e, n);
	}, p = (e) => {
		var n = tg();
		C.attribute_effect(n, () => ({ ...C.get(l) }));
		var r = C.child(n);
		C.snippet(r, () => t.children ?? C.noop), C.reset(n), C.append(e, n);
	};
	C.if(d, (e) => {
		t.child ? e(f) : e(p, -1);
	}), C.append(e, u), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/scroll-area/components/scroll-area-viewport.svelte
var rg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"children"
]), ig = C.from_html("<div><div><!></div></div>"), ag = {
	hash: "svelte-h77zvn",
	code: "\n	/* Hide scrollbars cross browser and enable momentum scroll for touch devices */[data-scroll-area-viewport] {scrollbar-width:none !important;-ms-overflow-style:none !important;-webkit-overflow-scrolling:touch !important;}[data-scroll-area-viewport]::-webkit-scrollbar {display:none !important;}:where([data-scroll-area-viewport]) {display:flex;flex-direction:column;align-items:stretch;}:where([data-scroll-area-content]) {flex-grow:1;}"
};
function og(e, t) {
	let n = C.props_id();
	C.push(t, !0), C.append_styles(e, ag);
	let r = C.prop(t, "ref", 15, null), i = C.prop(t, "id", 19, () => J(n)), a = C.rest_props(t, rg), o = Ih.create({
		id: V(() => i()),
		ref: V(() => r(), (e) => r(e))
	}), s = C.derived(() => U(a, o.props)), c = C.derived(() => U({}, o.contentProps));
	var l = ig();
	C.attribute_effect(l, () => ({ ...C.get(s) }));
	var u = C.child(l);
	C.attribute_effect(u, () => ({ ...C.get(c) }));
	var d = C.child(u);
	C.snippet(d, () => t.children ?? C.noop), C.reset(u), C.reset(l), C.append(e, l), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/scroll-area/components/scroll-area-scrollbar-shared.svelte
var sg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children"
]), cg = C.from_html("<div><!></div>");
function lg(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, sg), r = Wh.create(), i = C.derived(() => U(n, r.props));
	var a = C.comment(), o = C.first_child(a), s = (e) => {
		var n = C.comment(), r = C.first_child(n);
		C.snippet(r, () => t.child, () => ({ props: C.get(i) })), C.append(e, n);
	}, c = (e) => {
		var n = cg();
		C.attribute_effect(n, () => ({ ...C.get(i) }));
		var r = C.child(n);
		C.snippet(r, () => t.children ?? C.noop), C.reset(n), C.append(e, n);
	};
	C.if(o, (e) => {
		t.child ? e(s) : e(c, -1);
	}), C.append(e, a), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/scroll-area/components/scroll-area-scrollbar-x.svelte
var ug = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function dg(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, ug), r = new Ql(), i = Hh.create({ mounted: V(() => r.current) }), a = C.derived(() => U(n, i.props));
	lg(e, C.spread_props(() => C.get(a))), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/scroll-area/components/scroll-area-scrollbar-y.svelte
var fg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function pg(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, fg), r = new Ql(), i = Uh.create({ mounted: V(() => r.current) }), a = C.derived(() => U(n, i.props));
	lg(e, C.spread_props(() => C.get(a))), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/scroll-area/components/scroll-area-scrollbar-visible.svelte
var mg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function hg(e, t) {
	C.push(t, !0);
	let n = C.rest_props(t, mg), r = Vh.create();
	var i = C.comment(), a = C.first_child(i), o = (e) => {
		dg(e, C.spread_props(() => n));
	}, s = (e) => {
		pg(e, C.spread_props(() => n));
	};
	C.if(a, (e) => {
		r.scrollbar.opts.orientation.current === "horizontal" ? e(o) : e(s, -1);
	}), C.append(e, i), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/scroll-area/components/scroll-area-scrollbar-auto.svelte
var gg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"forceMount"
]);
function _g(e, t) {
	C.push(t, !0);
	let n = C.prop(t, "forceMount", 3, !1), r = C.rest_props(t, gg), i = Bh.create(), a = C.derived(() => U(r, i.props));
	{
		let t = (e) => {
			hg(e, C.spread_props(() => C.get(a)));
		}, r = C.derived(() => n() || i.isVisible);
		Eh(e, {
			get open() {
				return C.get(r);
			},
			get ref() {
				return i.scrollbar.opts.ref;
			},
			presence: t,
			$$slots: { presence: !0 }
		});
	}
	C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/scroll-area/components/scroll-area-scrollbar-scroll.svelte
var vg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"forceMount"
]);
function yg(e, t) {
	C.push(t, !0);
	let n = C.prop(t, "forceMount", 3, !1), r = C.rest_props(t, vg), i = zh.create(), a = C.derived(() => U(r, i.props));
	{
		let t = (e) => {
			hg(e, C.spread_props(() => C.get(a)));
		}, r = C.derived(() => n() || !i.isHidden);
		Eh(e, C.spread_props(() => C.get(a), {
			get open() {
				return C.get(r);
			},
			get ref() {
				return i.scrollbar.opts.ref;
			},
			presence: t,
			$$slots: { presence: !0 }
		}));
	}
	C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/scroll-area/components/scroll-area-scrollbar-hover.svelte
var bg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"forceMount"
]);
function xg(e, t) {
	C.push(t, !0);
	let n = C.prop(t, "forceMount", 3, !1), r = C.rest_props(t, bg), i = Rh.create(), a = Bh.create(), o = C.derived(() => U(r, i.props, a.props, { "data-state": i.isVisible ? "visible" : "hidden" })), s = C.derived(() => n() || i.isVisible && a.isVisible);
	Eh(e, {
		get open() {
			return C.get(s);
		},
		get ref() {
			return a.scrollbar.opts.ref;
		},
		presence: (e) => {
			hg(e, C.spread_props(() => C.get(o)));
		},
		$$slots: { presence: !0 }
	}), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/scroll-area/components/scroll-area-scrollbar.svelte
var Sg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"orientation"
]);
function Cg(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "ref", 15, null), i = C.prop(t, "id", 19, () => J(n)), a = C.rest_props(t, Sg), o = Lh.create({
		orientation: V(() => t.orientation),
		id: V(() => i()),
		ref: V(() => r(), (e) => r(e))
	}), s = C.derived(() => o.root.opts.type.current);
	var c = C.comment(), l = C.first_child(c), u = (e) => {
		xg(e, C.spread_props(() => a, { get id() {
			return i();
		} }));
	}, d = (e) => {
		yg(e, C.spread_props(() => a, { get id() {
			return i();
		} }));
	}, f = (e) => {
		_g(e, C.spread_props(() => a, { get id() {
			return i();
		} }));
	}, p = (e) => {
		hg(e, C.spread_props(() => a, { get id() {
			return i();
		} }));
	};
	C.if(l, (e) => {
		C.get(s) === "hover" ? e(u) : C.get(s) === "scroll" ? e(d, 1) : C.get(s) === "auto" ? e(f, 2) : C.get(s) === "always" && e(p, 3);
	}), C.append(e, c), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/scroll-area/components/scroll-area-thumb-impl.svelte
var wg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"child",
	"children",
	"present"
]), Tg = C.from_html("<div><!></div>");
function Eg(e, t) {
	C.push(t, !0);
	let n = C.prop(t, "ref", 15, null), r = C.rest_props(t, wg), i = new Ql(), a = Gh.create({
		id: V(() => t.id),
		ref: V(() => n(), (e) => n(e)),
		mounted: V(() => i.current)
	}), o = C.derived(() => U(r, a.props, { style: { hidden: !t.present } }));
	var s = C.comment(), c = C.first_child(s), l = (e) => {
		var n = C.comment(), r = C.first_child(n);
		C.snippet(r, () => t.child, () => ({ props: C.get(o) })), C.append(e, n);
	}, u = (e) => {
		var n = Tg();
		C.attribute_effect(n, () => ({ ...C.get(o) }));
		var r = C.child(n);
		C.snippet(r, () => t.children ?? C.noop), C.reset(n), C.append(e, n);
	};
	C.if(c, (e) => {
		t.child ? e(l) : e(u, -1);
	}), C.append(e, s), C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/scroll-area/components/scroll-area-thumb.svelte
var Dg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"forceMount"
]);
function Og(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "id", 19, () => J(n)), i = C.prop(t, "ref", 15, null), a = C.prop(t, "forceMount", 3, !1), o = C.rest_props(t, Dg), s = Mh.get();
	{
		let t = (e, t) => {
			let n = () => (t?.()).present;
			Eg(e, C.spread_props(() => o, {
				get id() {
					return r();
				},
				get present() {
					return n();
				},
				get ref() {
					return i();
				},
				set ref(e) {
					i(e);
				}
			}));
		}, n = C.derived(() => a() || s.hasThumb);
		Eh(e, {
			get open() {
				return C.get(n);
			},
			get ref() {
				return s.scrollbar.opts.ref;
			},
			presence: t,
			$$slots: { presence: !0 }
		});
	}
	C.pop();
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/toggle/toggle.svelte.js
var kg = Su({
	component: "toggle",
	parts: ["root"]
}), Ag = class e {
	static create(t) {
		return new e(t);
	}
	opts;
	attachment;
	constructor(e) {
		this.opts = e, this.attachment = K(this.opts.ref), this.onclick = this.onclick.bind(this);
	}
	onclick(e) {
		this.opts.disabled.current || (this.opts.pressed.current = !this.opts.pressed.current);
	}
	#e = C.derived(() => ({ pressed: this.opts.pressed.current }));
	get snippetProps() {
		return C.get(this.#e);
	}
	set snippetProps(e) {
		C.set(this.#e, e);
	}
	#t = C.derived(() => ({
		[kg.root]: "",
		id: this.opts.id.current,
		"data-disabled": gu(this.opts.disabled.current),
		"aria-pressed": hu(this.opts.pressed.current),
		"data-state": jg(this.opts.pressed.current),
		disabled: _u(this.opts.disabled.current),
		onclick: this.onclick,
		...this.attachment
	}));
	get props() {
		return C.get(this.#t);
	}
	set props(e) {
		C.set(this.#t, e);
	}
};
function jg(e) {
	return e ? "on" : "off";
}
// node_modules/.pnpm/bits-ui@2.22.0_@internationalized+date@3.12.4_svelte@5.58.0/node_modules/bits-ui/dist/bits/toggle/components/toggle.svelte
var Mg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"pressed",
	"onPressedChange",
	"disabled",
	"type",
	"children",
	"child"
]), Ng = C.from_html("<button><!></button>");
function Pg(e, t) {
	let n = C.props_id();
	C.push(t, !0);
	let r = C.prop(t, "ref", 15, null), i = C.prop(t, "id", 19, () => J(n)), a = C.prop(t, "pressed", 15, !1), o = C.prop(t, "onPressedChange", 3, q), s = C.prop(t, "disabled", 3, !1), c = C.prop(t, "type", 3, "button"), l = C.rest_props(t, Mg), u = Ag.create({
		pressed: V(() => a(), (e) => {
			a(e), o()(e);
		}),
		disabled: V(() => s() ?? !1),
		id: V(() => i()),
		ref: V(() => r(), (e) => r(e))
	}), d = C.derived(() => U(l, u.props, { type: c() }));
	var f = C.comment(), p = C.first_child(f), m = (e) => {
		var n = C.comment(), r = C.first_child(n);
		{
			let e = C.derived(() => ({
				props: C.get(d),
				...u.snippetProps
			}));
			C.snippet(r, () => t.child, () => C.get(e));
		}
		C.append(e, n);
	}, h = (e) => {
		var n = Ng();
		C.attribute_effect(n, () => ({ ...C.get(d) }));
		var r = C.child(n);
		C.snippet(r, () => t.children ?? C.noop, () => u.snippetProps), C.reset(n), C.append(e, n);
	};
	C.if(p, (e) => {
		t.child ? e(m) : e(h, -1);
	}), C.append(e, f), C.pop();
}
// src/albums.ts
var Fg = new Intl.Collator("zh-CN", {
	numeric: !0,
	sensitivity: "base"
});
function Ig(e) {
	let t = /* @__PURE__ */ new Map();
	return e.forEach((e, n) => {
		let r = e.album.trim(), i = r ? `album:${r.normalize("NFKC").toLocaleLowerCase("zh-CN")}` : "unknown", a = t.get(i);
		a || (a = {
			id: i,
			title: r || "未知专辑",
			artist: e.artist,
			cover: e.cover,
			tracks: [],
			duration: 0
		}, t.set(i, a)), a.cover ||= e.cover, a.tracks.push({
			track: e,
			index: n
		}), Number.isFinite(e.duration) && e.duration > 0 && (a.duration += e.duration);
	}), [...t.values()].sort((e, t) => e.id === "unknown" ? t.id === "unknown" ? 0 : 1 : t.id === "unknown" ? -1 : Fg.compare(e.title, t.title));
}
// src/PlayingIndicator.svelte
var Lg = C.from_html("<span aria-hidden=\"true\"><span class=\"svelte-f1a9n8\"></span> <span class=\"svelte-f1a9n8\"></span> <span class=\"svelte-f1a9n8\"></span></span>"), Rg = {
	hash: "svelte-f1a9n8",
	code: ".indicator.svelte-f1a9n8 {display:inline-flex;align-items:flex-end;gap:2px;height:14px;}.indicator.svelte-f1a9n8 span:where(.svelte-f1a9n8) {width:2px;height:8px;border-radius:1px;background:var(--color-primary-500, #4f6ef7);}.indicator.playing.svelte-f1a9n8 span:where(.svelte-f1a9n8) {\n    animation: svelte-f1a9n8-equalize 0.8s ease-in-out infinite alternate;}.indicator.playing.svelte-f1a9n8 span:where(.svelte-f1a9n8):nth-child(2) {animation-delay:0.2s;animation-duration:1s;}.indicator.playing.svelte-f1a9n8 span:where(.svelte-f1a9n8):nth-child(3) {animation-delay:0.4s;animation-duration:0.7s;}\n\n  @keyframes svelte-f1a9n8-equalize {\n    from {\n      height: 4px;\n    }\n    to {\n      height: 14px;\n    }\n  }\n\n  @media (prefers-reduced-motion: reduce) {.indicator.playing.svelte-f1a9n8 span:where(.svelte-f1a9n8) {\n      animation: none;height:8px;}\n  }"
};
function zg(e, t) {
	C.append_styles(e, Rg);
	let n = C.prop(t, "playing", 3, !0);
	var r = Lg();
	C.template_effect(() => C.set_class(r, 1, C.clsx(["indicator", { playing: n() }]), "svelte-f1a9n8")), C.append(e, r);
}
// src/AlbumsView.svelte
var Bg = (e) => {
	var t = C.comment(), n = C.first_child(t);
	C.component(n, () => Cg, (e, t) => {
		t(e, {
			orientation: "vertical",
			class: "album-scrollbar",
			children: (e, t) => {
				var n = C.comment(), r = C.first_child(n);
				C.component(r, () => Og, (e, t) => {
					t(e, { class: "album-scrollbar-thumb" });
				}), C.append(e, n);
			},
			$$slots: { default: !0 }
		});
	}), C.append(e, t);
}, Vg = C.from_html("<img alt=\"\" loading=\"lazy\" decoding=\"async\" class=\"svelte-4u7052\"/>"), Hg = C.from_html("<span class=\"card-playing svelte-4u7052\" aria-label=\"包含正在播放的曲目\"><!></span>"), Ug = C.from_html("<article><button type=\"button\" class=\"album-open svelte-4u7052\"></button> <div class=\"album-cover-wrap svelte-4u7052\"><span class=\"album-cover svelte-4u7052\"><!> <!></span> <button type=\"button\" class=\"album-play svelte-4u7052\" title=\"播放全部\"><!></button></div> <span class=\"album-meta svelte-4u7052\"><span class=\"album-title svelte-4u7052\"> </span> <span class=\"album-artist svelte-4u7052\"> </span> <span class=\"album-track-count svelte-4u7052\"> </span></span></article>"), Wg = C.from_html("<div class=\"album-grid svelte-4u7052\" data-testid=\"album-grid\" aria-label=\"专辑列表\"></div>"), Gg = C.from_html("<div class=\"panel-empty svelte-4u7052\"><!> <p class=\"svelte-4u7052\">还没有可显示的专辑</p></div>"), Kg = C.from_html("<!> <!>", 1), qg = C.from_html("<img alt=\"\" decoding=\"async\" class=\"svelte-4u7052\"/>"), Jg = C.from_html("<span class=\"detail-playing svelte-4u7052\" aria-label=\"此专辑中有曲目正在播放\"><!></span>"), Yg = C.from_html("<li><button type=\"button\"><span class=\"track-number svelte-4u7052\" aria-hidden=\"true\"><!></span> <span class=\"track-copy svelte-4u7052\"><span class=\"track-title svelte-4u7052\"> </span> <span class=\"track-artist svelte-4u7052\"> </span></span> <span class=\"track-duration svelte-4u7052\"> </span></button></li>"), Xg = C.from_html("<ol class=\"album-tracks svelte-4u7052\"></ol>"), Zg = C.from_html("<header class=\"album-detail-header svelte-4u7052\"><span class=\"album-cover detail-cover svelte-4u7052\" data-tone=\"0\" aria-hidden=\"true\"><!></span> <div class=\"detail-copy svelte-4u7052\"><p class=\"panel-eyebrow svelte-4u7052\">当前专辑</p> <h2 id=\"selected-album-title\" class=\"svelte-4u7052\"> </h2> <p class=\"svelte-4u7052\"> </p></div> <!> <button type=\"button\" class=\"play-album svelte-4u7052\"><!> <span class=\"svelte-4u7052\">播放全部</span></button></header> <!>", 1), Qg = C.from_html("<div class=\"panel-empty detail-empty svelte-4u7052\"><!> <p class=\"svelte-4u7052\">选择一个专辑以查看歌曲</p></div>"), $g = C.from_html("<div class=\"album-workspace svelte-4u7052\" data-testid=\"album-workspace\"><section class=\"album-panel album-browser svelte-4u7052\" aria-labelledby=\"album-library-title\"><header class=\"panel-header svelte-4u7052\"><div><h2 id=\"album-library-title\" class=\"svelte-4u7052\">全部专辑</h2></div> <span class=\"panel-count svelte-4u7052\"> </span></header> <!></section> <section class=\"album-panel album-detail svelte-4u7052\" aria-labelledby=\"selected-album-title\" data-testid=\"album-detail\"><!></section></div>"), e_ = {
	hash: "svelte-4u7052",
	code: ".album-workspace.svelte-4u7052 {display:grid;flex:1;grid-template-columns:minmax(0, 1.08fr) minmax(0, 0.92fr);gap:1rem;min-height:0;}.album-panel.svelte-4u7052 {display:flex;min-width:0;min-height:0;flex-direction:column;overflow:hidden;border:1px solid light-dark(var(--color-surface-200), var(--color-surface-800));border-radius:var(--radius-container, 1rem);background:light-dark(var(--color-surface-50), var(--color-surface-900));}.panel-header.svelte-4u7052 {display:flex;flex:none;align-items:center;justify-content:space-between;gap:1rem;padding:0.9rem 1rem;border-bottom:1px solid light-dark(var(--color-surface-200), var(--color-surface-800));}.panel-header.svelte-4u7052 h2:where(.svelte-4u7052),\r\n  .album-detail-header.svelte-4u7052 h2:where(.svelte-4u7052) {margin:0;overflow:hidden;color:light-dark(var(--color-surface-950), var(--color-surface-50));font-size:0.98rem;font-weight:700;text-overflow:ellipsis;white-space:nowrap;}.panel-eyebrow.svelte-4u7052 {margin:0 0 0.2rem;color:var(--accent);font-size:0.62rem;font-weight:700;letter-spacing:0.13em;}.panel-count.svelte-4u7052 {flex:none;color:var(--muted);font-size:0.72rem;font-variant-numeric:tabular-nums;}.album-scroll {position:relative;min-height:0;flex:1;overflow:hidden;}.album-scroll [data-scroll-area-viewport] {height:100%;padding:1rem 0.7rem 1rem 1rem;}.album-scrollbar {display:flex;width:10px;padding:2px;touch-action:none;user-select:none;transition:opacity 160ms ease;}.album-scrollbar[data-state='hidden'] {opacity:0;}.album-scrollbar-thumb {flex:1;border-radius:9999px;background:color-mix(in srgb, var(--color-surface-500, #64748b) 46%, transparent);}.album-grid.svelte-4u7052 {display:grid;grid-template-columns:repeat(auto-fill, minmax(min(100%, 8.6rem), 1fr));align-content:start;gap:0.85rem;}.album-card.svelte-4u7052 {position:relative;min-width:0;overflow:hidden;border:1px solid light-dark(var(--color-surface-200), var(--color-surface-800));border-radius:calc(var(--radius-container, 0.75rem) - 0.15rem);background:light-dark(var(--color-surface-100), var(--color-surface-950));transition:border-color 160ms ease,\r\n      box-shadow 160ms ease,\r\n      transform 160ms ease;}.album-card.svelte-4u7052:hover {border-color:color-mix(in srgb, var(--color-primary-500) 42%, transparent);transform:translateY(-2px);}.album-card.selected.svelte-4u7052 {border-color:color-mix(in srgb, var(--color-primary-500) 72%, transparent);box-shadow:0 0 0 1px color-mix(in srgb, var(--color-primary-500) 30%, transparent);}.album-open.svelte-4u7052 {position:absolute;z-index:1;inset:0;width:100%;padding:0;border:0;background:transparent;color:inherit;cursor:pointer;}.album-cover-wrap.svelte-4u7052 {position:relative;width:100%;}.album-cover.svelte-4u7052 {position:relative;display:grid;width:100%;aspect-ratio:1;flex:none;place-items:center;overflow:hidden;color:rgb(255 255 255 / 92%);box-shadow:inset 0 1px rgb(255 255 255 / 0.18);}.album-cover[data-tone='0'].svelte-4u7052 {background-image:linear-gradient(135deg, var(--color-primary-400), var(--color-primary-700));}.album-cover[data-tone='1'].svelte-4u7052 {background-image:linear-gradient(135deg, var(--color-secondary-400), var(--color-secondary-700));}.album-cover[data-tone='2'].svelte-4u7052 {background-image:linear-gradient(135deg, var(--color-tertiary-400), var(--color-tertiary-700));}.album-cover.svelte-4u7052 img:where(.svelte-4u7052) {width:100%;height:100%;object-fit:cover;transition:transform 220ms ease;}.album-card.svelte-4u7052:hover .album-cover:where(.svelte-4u7052) img:where(.svelte-4u7052) {transform:scale(1.04);}.album-meta.svelte-4u7052 {display:flex;height:4.5rem;min-width:0;flex-direction:column;padding:0.5rem 0.75rem;}.album-title.svelte-4u7052,\r\n  .album-artist.svelte-4u7052 {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.album-title.svelte-4u7052 {color:light-dark(var(--color-surface-950), var(--color-surface-50));font-size:0.86rem;font-weight:700;}.album-artist.svelte-4u7052 {margin-top:0.18rem;color:var(--muted);font-size:0.72rem;}.album-track-count.svelte-4u7052 {margin-top:auto;color:var(--muted);font-size:0.66rem;font-variant-numeric:tabular-nums;}.album-play.svelte-4u7052 {position:absolute;z-index:2;right:0.6rem;bottom:0.6rem;display:grid;width:2.35rem;height:2.35rem;place-items:center;padding:0;border:0;border-radius:9999px;background:var(--color-primary-500);color:var(--color-primary-contrast-500);box-shadow:0 7px 18px -7px rgb(0 0 0 / 0.7);cursor:pointer;opacity:0;transform:translateY(4px);transition:opacity 160ms ease,\r\n      transform 160ms ease,\r\n      filter 160ms ease;}.album-card.svelte-4u7052:hover .album-play:where(.svelte-4u7052),\r\n  .album-card.svelte-4u7052:focus-within .album-play:where(.svelte-4u7052) {opacity:1;transform:translateY(0);}.album-play.svelte-4u7052:hover {filter:brightness(1.08);}.card-playing.svelte-4u7052 {position:absolute;top:0.6rem;left:0.6rem;display:grid;min-width:2rem;height:1.9rem;place-items:center;padding:0 0.55rem;border-radius:9999px;background:rgb(0 0 0 / 62%);}.album-detail-header.svelte-4u7052 {display:flex;flex:none;align-items:center;gap:0.8rem;padding:0.9rem 1rem;border-bottom:1px solid light-dark(var(--color-surface-200), var(--color-surface-800));}.detail-cover.svelte-4u7052 {width:3.7rem;flex:none;border-radius:calc(var(--radius-base, 0.5rem) - 0.05rem);}.detail-copy.svelte-4u7052 {min-width:0;flex:1;}.detail-copy.svelte-4u7052 > p:where(.svelte-4u7052):last-child {margin:0.25rem 0 0;overflow:hidden;color:var(--muted);font-size:0.7rem;font-variant-numeric:tabular-nums;text-overflow:ellipsis;white-space:nowrap;}.detail-playing.svelte-4u7052 {display:grid;width:1.9rem;height:1.9rem;flex:none;place-items:center;border-radius:9999px;background:color-mix(in srgb, var(--color-primary-500) 13%, transparent);}.play-album.svelte-4u7052 {display:inline-flex;flex:none;align-items:center;justify-content:center;gap:0.4rem;min-height:2.25rem;padding:0 0.75rem;border:0;border-radius:9999px;background:var(--color-primary-500);color:var(--color-primary-contrast-500);font-size:0.74rem;font-weight:700;white-space:nowrap;cursor:pointer;transition:filter 150ms ease;}.play-album.svelte-4u7052:hover {filter:brightness(1.07);}.track-scroll [data-scroll-area-viewport] {padding:0.65rem 0.7rem 1rem 0.65rem;}.album-tracks.svelte-4u7052 {display:grid;gap:0.2rem;margin:0;padding:0;list-style:none;}.album-track.svelte-4u7052 {display:grid;width:100%;grid-template-columns:1.8rem minmax(0, 1fr) auto;align-items:center;gap:0.65rem;padding:0.62rem 0.7rem;border-radius:var(--radius-base, 0.5rem);color:inherit;text-align:left;cursor:pointer;transition:background-color 150ms ease;}.album-track.svelte-4u7052:hover {background:color-mix(in srgb, var(--color-primary-500) 8%, transparent);}.album-track.current.svelte-4u7052 {background:color-mix(in srgb, var(--color-primary-500) 13%, transparent);}.track-number.svelte-4u7052 {display:grid;place-items:center;color:var(--muted);font-size:0.72rem;font-variant-numeric:tabular-nums;}.track-copy.svelte-4u7052 {display:flex;min-width:0;flex-direction:column;gap:0.15rem;}.track-title.svelte-4u7052,\r\n  .track-artist.svelte-4u7052 {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.track-title.svelte-4u7052 {color:light-dark(var(--color-surface-950), var(--color-surface-50));font-size:0.82rem;font-weight:650;}.album-track.current.svelte-4u7052 .track-title:where(.svelte-4u7052) {color:light-dark(var(--color-primary-600), var(--color-primary-400));}.track-artist.svelte-4u7052,\r\n  .track-duration.svelte-4u7052 {color:var(--muted);font-size:0.68rem;}.track-duration.svelte-4u7052 {font-variant-numeric:tabular-nums;}.album-open.svelte-4u7052:focus-visible,\r\n  .album-play.svelte-4u7052:focus-visible,\r\n  .play-album.svelte-4u7052:focus-visible,\r\n  .album-track.svelte-4u7052:focus-visible {outline:2px solid var(--color-primary-500);outline-offset:2px;}.album-open.svelte-4u7052:focus-visible {outline-offset:-2px;}.album-play.svelte-4u7052:focus-visible {opacity:1;transform:translateY(0);}.panel-empty.svelte-4u7052 {display:grid;min-height:14rem;place-content:center;justify-items:center;gap:0.75rem;color:var(--muted);text-align:center;}.panel-empty.svelte-4u7052 p:where(.svelte-4u7052) {margin:0;font-size:0.82rem;}.detail-empty.svelte-4u7052 {min-height:0;flex:1;}\r\n\r\n  @media (hover: none) {.album-play.svelte-4u7052 {opacity:1;transform:none;}\r\n  }\r\n\r\n  @media (max-width: 760px) {.album-workspace.svelte-4u7052 {grid-template-columns:minmax(0, 1fr);grid-template-rows:minmax(13rem, 0.85fr) minmax(15rem, 1.15fr);}.album-grid.svelte-4u7052 {grid-template-columns:repeat(auto-fill, minmax(min(100%, 7.8rem), 1fr));}\r\n  }\r\n\r\n  @media (max-width: 480px) {.detail-cover.svelte-4u7052,\r\n    .detail-playing.svelte-4u7052 {display:none;}.album-detail-header.svelte-4u7052 {gap:0.55rem;padding:0.75rem;}.play-album.svelte-4u7052 {width:2.25rem;padding:0;}.play-album.svelte-4u7052 span:where(.svelte-4u7052) {position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;}\r\n  }\r\n\r\n  @media (prefers-reduced-motion: reduce) {.album-card.svelte-4u7052,\r\n    .album-cover.svelte-4u7052 img:where(.svelte-4u7052),\r\n    .album-play.svelte-4u7052 {transition:none;}.album-card.svelte-4u7052:hover,\r\n    .album-card.svelte-4u7052:hover .album-cover:where(.svelte-4u7052) img:where(.svelte-4u7052) {transform:none;}\r\n  }"
};
function t_(e, t) {
	C.push(t, !0), C.append_styles(e, e_);
	let n = C.derived(() => Ig(t.tracks)), r = C.state(null), i = C.derived(() => C.get(n).find((e) => e.id === C.get(r)) ?? C.get(n)[0]);
	function a(e) {
		if (!Number.isFinite(e) || e <= 0) return "--:--";
		let t = Math.round(e), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = String(t % 60).padStart(2, "0");
		return n > 0 ? `${n}:${String(r).padStart(2, "0")}:${i}` : `${r}:${i}`;
	}
	function o(e) {
		return e.tracks.some(({ index: e }) => e === t.current);
	}
	function s(e) {
		t.onPlayAlbum(e.tracks.map(({ index: e }) => e));
	}
	var c = $g(), l = C.child(c), u = C.child(l), d = C.sibling(C.child(u), 2), f = C.only_child(d);
	C.reset(u);
	var p = C.sibling(u, 2);
	C.component(p, () => ng, (e, a) => {
		a(e, {
			class: "album-scroll",
			type: "hover",
			children: (e, a) => {
				var c = Kg(), l = C.first_child(c);
				C.component(l, () => og, (e, a) => {
					a(e, {
						class: "album-viewport",
						children: (e, a) => {
							var c = C.comment(), l = C.first_child(c), u = (e) => {
								var a = Wg();
								C.each(a, 23, () => C.get(n), (e) => e.id, (e, n, a) => {
									let c = C.derived(() => o(C.get(n)));
									var l = Ug(), u = C.child(l), d = C.sibling(u, 2), f = C.child(d), p = C.child(f), m = (e) => {
										var t = Vg();
										C.template_effect(() => C.set_attribute(t, "src", C.get(n).cover)), C.append(e, t);
									}, h = (e) => {
										F(e, {
											name: "album",
											size: 42
										});
									};
									C.if(p, (e) => {
										C.get(n).cover ? e(m) : e(h, -1);
									});
									var g = C.sibling(p, 2), _ = (e) => {
										var n = Hg();
										zg(C.child(n), { get playing() {
											return t.playing;
										} }), C.reset(n), C.append(e, n);
									};
									C.if(g, (e) => {
										C.get(c) && e(_);
									}), C.reset(f);
									var v = C.sibling(f, 2);
									F(C.child(v), {
										name: "play",
										size: 18
									}), C.reset(v), C.reset(d);
									var y = C.sibling(d, 2), b = C.child(y), x = C.only_child(b, !0), S = C.sibling(b, 2), w = C.only_child(S, !0), T = C.sibling(S, 2), E = C.only_child(T);
									C.reset(y), C.reset(l), C.template_effect(() => {
										C.set_class(l, 1, C.clsx(["album-card", { selected: C.get(i)?.id === C.get(n).id }]), "svelte-4u7052"), C.set_attribute(u, "aria-label", `查看专辑：${C.get(n).title}`), C.set_attribute(u, "aria-pressed", C.get(i)?.id === C.get(n).id), C.set_attribute(f, "data-tone", C.get(a) % 3), C.set_attribute(v, "aria-label", `播放全部：${C.get(n).title}`), C.set_attribute(b, "title", C.get(n).title), C.set_text(x, C.get(n).title), C.set_attribute(S, "title", C.get(n).artist), C.set_text(w, C.get(n).artist), C.set_text(E, `${C.get(n).tracks.length ?? ""} 首曲目`);
									}), C.delegated("click", u, () => C.set(r, C.get(n).id, !0)), C.delegated("click", v, () => s(C.get(n))), C.append(e, l);
								}), C.reset(a), C.append(e, a);
							}, d = (e) => {
								var t = Gg();
								F(C.child(t), {
									name: "album",
									size: 36
								}), C.next(2), C.reset(t), C.append(e, t);
							};
							C.if(l, (e) => {
								C.get(n).length ? e(u) : e(d, -1);
							}), C.append(e, c);
						},
						$$slots: { default: !0 }
					});
				}), Bg(C.sibling(l, 2)), C.append(e, c);
			},
			$$slots: { default: !0 }
		});
	}), C.reset(l);
	var m = C.sibling(l, 2), h = C.child(m), g = (e) => {
		let n = C.derived(() => o(C.get(i)));
		var r = Zg(), c = C.first_child(r), l = C.child(c), u = C.child(l), d = (e) => {
			var t = qg();
			C.template_effect(() => C.set_attribute(t, "src", C.get(i).cover)), C.append(e, t);
		}, f = (e) => {
			F(e, {
				name: "album",
				size: 30
			});
		};
		C.if(u, (e) => {
			C.get(i).cover ? e(d) : e(f, -1);
		}), C.reset(l);
		var p = C.sibling(l, 2), m = C.sibling(C.child(p), 2), h = C.only_child(m, !0), g = C.sibling(m, 2), _ = C.only_child(g);
		C.reset(p);
		var v = C.sibling(p, 2), y = (e) => {
			var n = Jg();
			zg(C.child(n), { get playing() {
				return t.playing;
			} }), C.reset(n), C.append(e, n);
		};
		C.if(v, (e) => {
			C.get(n) && e(y);
		});
		var b = C.sibling(v, 2);
		F(C.child(b), {
			name: "play",
			size: 16
		}), C.next(2), C.reset(b), C.reset(c);
		var x = C.sibling(c, 2);
		C.component(x, () => ng, (e, n) => {
			n(e, {
				class: "album-scroll track-scroll",
				type: "hover",
				children: (e, n) => {
					var r = Kg(), o = C.first_child(r);
					C.component(o, () => og, (e, n) => {
						n(e, {
							class: "album-viewport",
							children: (e, n) => {
								var r = Xg();
								C.each(r, 23, () => C.get(i).tracks, ({ track: e, index: t }) => e.id, (e, n, r) => {
									let i = () => C.get(n).track, o = () => C.get(n).index, s = C.derived(() => o() === t.current);
									var c = Yg(), l = C.child(c), u = C.child(l), d = C.child(u), f = (e) => {
										zg(e, { get playing() {
											return t.playing;
										} });
									}, p = (e) => {
										var t = C.text();
										C.template_effect(() => C.set_text(t, C.get(r) + 1)), C.append(e, t);
									};
									C.if(d, (e) => {
										C.get(s) ? e(f) : e(p, -1);
									}), C.reset(u);
									var m = C.sibling(u, 2), h = C.child(m), g = C.only_child(h, !0), _ = C.sibling(h, 2), v = C.only_child(_, !0);
									C.reset(m);
									var y = C.sibling(m, 2), b = C.only_child(y, !0);
									C.reset(l), C.reset(c), C.template_effect((e) => {
										C.set_class(l, 1, C.clsx(["album-track", { current: C.get(s) }]), "svelte-4u7052"), C.set_attribute(l, "aria-current", C.get(s) ? "true" : void 0), C.set_attribute(h, "title", i().title), C.set_text(g, i().title), C.set_attribute(_, "title", i().artist), C.set_text(v, i().artist), C.set_text(b, e);
									}, [() => a(i().duration)]), C.delegated("click", l, () => t.onSelect(o())), C.append(e, c);
								}), C.reset(r), C.template_effect(() => C.set_attribute(r, "aria-label", `${C.get(i).title ?? ""} 的曲目`)), C.append(e, r);
							},
							$$slots: { default: !0 }
						});
					}), Bg(C.sibling(o, 2)), C.append(e, r);
				},
				$$slots: { default: !0 }
			});
		}), C.template_effect((e) => {
			C.set_attribute(m, "title", C.get(i).title), C.set_text(h, C.get(i).title), C.set_attribute(g, "title", C.get(i).artist), C.set_text(_, `${C.get(i).artist ?? ""} · ${C.get(i).tracks.length ?? ""} 首曲目 · ${e ?? ""}`);
		}, [() => a(C.get(i).duration)]), C.delegated("click", b, () => s(C.get(i))), C.append(e, r);
	}, _ = (e) => {
		var t = Qg();
		F(C.child(t), {
			name: "album",
			size: 40
		}), C.next(2), C.reset(t), C.append(e, t);
	};
	C.if(h, (e) => {
		C.get(i) ? e(g) : e(_, -1);
	}), C.reset(m), C.reset(c), C.template_effect(() => C.set_text(f, `${C.get(n).length ?? ""} 张专辑`)), C.append(e, c), C.pop();
}
C.delegate(["click"]);
// src/music-directory-drop.ts
async function n_(e) {
	let t = [], n = 0;
	for (let r of Array.from(e.items ?? [])) {
		if (r.kind !== "file") continue;
		let e = r.webkitGetAsEntry?.() ?? null;
		e ? t.push(e) : n += 1;
	}
	let r = [], i = [], a = [], o = [];
	for (let e of t) if (e.isDirectory) {
		let t = {
			name: e.name,
			files: []
		}, n = a.length;
		try {
			await r_(e, e.name, t.files, a);
		} catch (t) {
			a.push({
				path: e.name,
				reason: o_(t)
			});
		}
		t.files.length ? r.push(t) : a.length === n && o.push(t.name);
	} else e.isFile ? i.push(e.name) : n += 1;
	return {
		folders: r,
		rejectedFiles: i,
		failures: a,
		emptyFolders: o,
		unresolved: n
	};
}
async function r_(e, t, n, r) {
	let i = await i_(e);
	for (let e of i) {
		let i = `${t}/${e.name}`;
		if (e.isDirectory) try {
			await r_(e, i, n, r);
		} catch (e) {
			r.push({
				path: i,
				reason: o_(e)
			});
		}
		else if (e.isFile) try {
			n.push(await a_(e, i));
		} catch (e) {
			r.push({
				path: i,
				reason: o_(e)
			});
		}
	}
}
function i_(e) {
	return new Promise((t, n) => {
		let r = e.createReader(), i = [], a = () => {
			r.readEntries((e) => {
				e.length ? (i.push(...e), a()) : t(i);
			}, n);
		};
		a();
	});
}
async function a_(e, t) {
	let n = await new Promise((t, n) => e.file(t, n));
	try {
		if (Object.defineProperty(n, "webkitRelativePath", {
			value: t,
			configurable: !0
		}), n.webkitRelativePath === t) return n;
	} catch {}
	let r = new File([n], n.name, {
		type: n.type,
		lastModified: n.lastModified
	});
	return Object.defineProperty(r, "webkitRelativePath", {
		value: t,
		configurable: !0
	}), r;
}
function o_(e) {
	let t = typeof e == "object" && e && "name" in e ? String(e.name) : "";
	return t === "NotFoundError" ? "目录不存在或已被移动" : t === "NotAllowedError" || t === "SecurityError" ? "没有访问权限" : e instanceof Error && e.message ? e.message : typeof e == "string" && e ? e : "无法读取";
}
// src/MusicDirectoryDialog.svelte
var s_ = C.from_html("<span class=\"md-spinner\" aria-hidden=\"true\"></span>"), c_ = C.from_html("<div class=\"md-drop pointer-events-none absolute inset-2 z-20 grid place-items-center px-6 text-center\" data-testid=\"music-directory-drop-zone\" role=\"status\" aria-live=\"polite\"><div class=\"flex flex-col items-center gap-2\"><span class=\"md-tile grid size-12 place-items-center rounded-full\" aria-hidden=\"true\"><!></span> <p class=\"m-0 text-[0.95rem] font-semibold\"> </p> <p class=\"md-muted m-0 max-w-[22rem] text-[0.78rem] leading-[1.6]\"> </p> <!></div></div>"), l_ = C.from_html("<!> ", 1), u_ = C.from_html("<!> <!>", 1), d_ = C.from_html("<p class=\"md-notice m-0 mb-3 rounded-lg border px-3 py-2 text-[0.78rem] leading-[1.5]\" role=\"status\" aria-live=\"polite\"> </p>"), f_ = C.from_html("<div class=\"flex flex-col gap-2.5\"><p class=\"m-0 text-[0.8rem] leading-[1.55]\"> </p> <div class=\"flex items-center justify-end gap-2\"><button type=\"button\" class=\"md-ghost inline-flex shrink-0 items-center justify-center rounded-lg border px-2.5 py-1 text-[0.74rem] font-medium transition-colors\">取消</button> <button type=\"button\" class=\"md-danger inline-flex shrink-0 items-center justify-center rounded-lg px-2.5 py-1 text-[0.74rem] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60\"> </button></div></div>"), p_ = C.from_html("<div class=\"md-track mt-1.5 h-1 w-full overflow-hidden rounded-full\" role=\"progressbar\"><div class=\"md-progress h-full rounded-full\"></div></div>"), m_ = C.from_html("<p class=\"md-error m-0 mt-1 text-[0.72rem] leading-[1.5]\"> </p>"), h_ = C.from_html("<p class=\"md-muted m-0 mt-1 text-[0.72rem] leading-[1.5]\"> </p>"), g_ = C.from_html("<div class=\"flex items-center gap-3\"><span class=\"md-tile grid size-9 shrink-0 place-items-center rounded-lg\" aria-hidden=\"true\"><!></span> <div class=\"min-w-0 flex-1\"><p class=\"m-0 truncate text-[0.86rem] font-semibold\"> </p> <p class=\"md-muted m-0 truncate text-[0.74rem]\"> <span aria-hidden=\"true\">·</span> </p> <!></div> <button type=\"button\" class=\"md-ghost inline-flex shrink-0 items-center justify-center rounded-lg border px-2.5 py-1 text-[0.74rem] font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50\">移除</button></div>"), __ = C.from_html("<li class=\"md-row rounded-xl border px-3 py-2.5\"><!></li>"), v_ = C.from_html("<ul class=\"m-0 flex list-none flex-col gap-2 p-0\"></ul>"), y_ = C.from_html("<div class=\"md-border grid place-items-center gap-3 rounded-xl border border-dashed px-6 py-10 text-center\" data-testid=\"music-directory-empty\"><span class=\"md-tile grid size-12 place-items-center rounded-full\" aria-hidden=\"true\"><!></span> <div><p class=\"m-0 text-[0.92rem] font-semibold\">还没有音乐目录</p> <p class=\"md-muted mx-auto mt-1 max-w-[24rem] text-[0.78rem] leading-[1.6]\">点击上方「添加音乐目录」选择包含 MP3、FLAC、OGG、Opus、WAV、M4A 的文件夹，也可以直接把文件夹拖进此窗口。曲库会读取音频标签与 ID3 SYLT 同步歌词。</p></div></div>"), b_ = C.from_html("<!> <header class=\"md-border flex items-start justify-between gap-4 border-b px-5 py-4\"><div class=\"min-w-0\"><!> <!></div> <!></header> <div class=\"flex items-center justify-between gap-3 px-5 pt-4\"><!> <span class=\"md-muted text-[0.76rem] tabular-nums\"> </span></div> <div class=\"min-h-0 flex-1 overflow-y-auto px-5 py-4\"><!> <!></div> <footer class=\"md-border flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3\"><p class=\"md-muted m-0 text-[0.72rem] leading-[1.5]\"> </p> <!></footer>", 1), x_ = {
	hash: "svelte-6zyj15",
	code: ".md-overlay[data-state='open'] {\r\n    animation: svelte-6zyj15-md-dialog-fade 160ms ease-out;}.md-panel {border-color:light-dark(var(--color-surface-200), var(--color-surface-800));background:light-dark(var(--color-surface-50), var(--color-surface-900));color:light-dark(var(--color-surface-950), var(--color-surface-50));box-shadow:0 28px 64px -24px rgb(0 0 0 / 0.5);}.md-panel[data-state='open'] {\r\n    animation: svelte-6zyj15-md-dialog-pop 180ms cubic-bezier(0.2, 0.8, 0.2, 1);}.md-border {border-color:light-dark(var(--color-surface-200), var(--color-surface-800));}.md-row {border-color:light-dark(var(--color-surface-200), var(--color-surface-800));background:light-dark(var(--color-surface-100), var(--color-surface-800));}.md-tile {background:light-dark(var(--color-surface-200), var(--color-surface-700));color:light-dark(var(--color-primary-700), var(--color-primary-300));}.md-drop {border:2px dashed var(--color-primary-500);border-radius:1rem;background:color-mix(in srgb, var(--color-primary-500) 14%, transparent);color:light-dark(var(--color-primary-800), var(--color-primary-100));}.md-spinner {width:1.25rem;height:1.25rem;border-radius:9999px;border:2px solid color-mix(in srgb, var(--color-primary-500) 28%, transparent);border-top-color:var(--color-primary-500);\r\n    animation: svelte-6zyj15-md-spin 700ms linear infinite;}.md-muted {color:var(--muted);}.md-track {background:light-dark(var(--color-surface-300), var(--color-surface-700));}.md-progress {background:var(--color-primary-500);transition:width 200ms ease;}.md-error {color:light-dark(var(--color-error-600), var(--color-error-400));}.md-primary {background:var(--color-primary-500);color:var(--color-primary-contrast-500);}.md-primary:hover:not(:disabled) {background:var(--color-primary-600);}.md-ghost {border-color:light-dark(var(--color-surface-300), var(--color-surface-700));background:transparent;color:light-dark(var(--color-surface-800), var(--color-surface-100));}.md-ghost:hover:not(:disabled) {background:light-dark(var(--color-surface-100), var(--color-surface-800));border-color:var(--color-primary-500);}.md-danger {background:var(--color-error-500);color:white;}.md-danger:hover:not(:disabled) {background:var(--color-error-600);}.md-icon-btn {display:inline-grid;flex:none;place-items:center;width:2rem;height:2rem;border-radius:0.5rem;color:var(--muted);transition:background-color 150ms ease, color 150ms ease;}.md-icon-btn:hover {background:light-dark(var(--color-surface-100), var(--color-surface-800));color:light-dark(var(--color-surface-950), var(--color-surface-50));}.md-primary:focus-visible,\r\n  .md-ghost:focus-visible,\r\n  .md-danger:focus-visible,\r\n  .md-icon-btn:focus-visible {outline:2px solid var(--color-primary-500);outline-offset:2px;}.md-notice[data-tone='success'] {border-color:color-mix(in srgb, var(--color-primary-500) 38%, transparent);background:color-mix(in srgb, var(--color-primary-500) 10%, transparent);color:light-dark(var(--color-primary-700), var(--color-primary-300));}.md-notice[data-tone='info'] {border-color:light-dark(var(--color-surface-300), var(--color-surface-700));background:light-dark(var(--color-surface-100), var(--color-surface-800));color:var(--muted);}.md-notice[data-tone='error'] {border-color:color-mix(in srgb, var(--color-error-500) 42%, transparent);background:color-mix(in srgb, var(--color-error-500) 10%, transparent);color:light-dark(var(--color-error-700), var(--color-error-300));}\r\n\r\n  @keyframes svelte-6zyj15-md-dialog-fade {\r\n    from {\r\n      opacity: 0;\r\n    }\r\n  }\r\n\r\n  @keyframes svelte-6zyj15-md-dialog-pop {\r\n    from {\r\n      opacity: 0;\r\n      transform: scale(0.97);\r\n    }\r\n  }\r\n\r\n  @keyframes svelte-6zyj15-md-spin {\r\n    to {\r\n      transform: rotate(360deg);\r\n    }\r\n  }\r\n\r\n  @media (prefers-reduced-motion: reduce) {.md-overlay[data-state='open'],\r\n    .md-panel[data-state='open'] {\r\n      animation: none;}.md-progress {transition:none;}.md-spinner {\r\n      animation: none;}\r\n  }"
};
function S_(e, t) {
	C.push(t, !0), C.append_styles(e, x_);
	let n = C.prop(t, "open", 15, !1), r = C.state(!1), i = C.state(null), a = C.state(null), o = C.state(null), s = C.state(null), c = C.state(0), l = C.state(!1), u = !1, d = 0, f = C.derived(() => C.get(c) > 0 && !C.get(r) && !C.get(l));
	C.user_effect(() => {
		n() || (C.set(a, null), C.set(o, null), C.set(c, 0), C.set(l, !1), d += 1);
	}), C.user_effect(() => {
		if (!n()) return;
		let e = (e) => {
			S(e.dataTransfer) && e.preventDefault();
		};
		return window.addEventListener("dragover", e), window.addEventListener("drop", e), () => {
			window.removeEventListener("dragover", e), window.removeEventListener("drop", e);
		};
	}), A(() => {
		u = !0, d += 1;
	});
	let p = C.derived(() => t.directories.some((e) => e.status === "importing")), m = C.derived(() => t.directories.reduce((e, t) => e + t.trackCount, 0));
	function h(e) {
		if (e.status === "importing") {
			let t = e.progress;
			return t?.total ? `导入中 ${t.processed}/${t.total}` : "扫描中";
		}
		return e.status === "ready" ? "已就绪" : e.status === "empty" ? "空目录" : "导入失败";
	}
	function g(e) {
		let t = e.progress?.total ?? 0;
		return t ? Math.min(100, Math.round((e.progress?.processed ?? 0) / t * 100)) : 0;
	}
	function _(e) {
		if (!e.length) return {
			tone: "info",
			text: "没有读取到可添加的音乐目录。"
		};
		let t = e.some((e) => e.status === "error"), n = e.some((e) => e.status === "added" || e.status === "refreshed");
		return {
			tone: t ? "error" : n ? "success" : "info",
			text: e.map((e) => e.message).join(" ")
		};
	}
	function v(e, t) {
		return t.length ? {
			tone: e.tone === "error" || t.some((e) => e.tone === "error") ? "error" : e.tone === "success" ? "info" : e.tone,
			text: [e.text, ...t.map((e) => e.text)].join(" ")
		} : e;
	}
	function y(e) {
		let t = [];
		if (e.rejectedFiles.length && t.push({
			tone: "info",
			text: `只能添加文件夹，已忽略普通文件：${b(e.rejectedFiles)}。`
		}), e.failures.length) {
			let n = e.failures.slice(0, 3).map((e) => `「${e.path}」（${e.reason}）`).join("、"), r = e.failures.length > 3 ? ` 等 ${e.failures.length} 项` : "";
			t.push({
				tone: "error",
				text: `部分目录无法读取：${n}${r}。`
			});
		}
		return e.emptyFolders.length && t.push({
			tone: "info",
			text: `「${e.emptyFolders.join("」「")}」中没有找到可导入的文件。`
		}), e.unresolved && t.push({
			tone: "error",
			text: `${e.unresolved} 个拖入项无法识别，已跳过。`
		}), t;
	}
	function b(e, t = 3) {
		let n = e.slice(0, t).join("、");
		return e.length > t ? `${n} 等 ${e.length} 个` : n;
	}
	function x(e) {
		return e instanceof Error && e.message ? e.message : "未知错误";
	}
	function S(e) {
		return !!e && Array.from(e.types).includes("Files");
	}
	function w(e) {
		S(e.dataTransfer) && (e.preventDefault(), C.set(c, C.get(c) + 1));
	}
	function T(e) {
		S(e.dataTransfer) && (e.preventDefault(), e.dataTransfer && (e.dataTransfer.dropEffect = C.get(r) || C.get(l) ? "none" : "copy"));
	}
	function E() {
		C.get(c) && C.set(c, Math.max(0, C.get(c) - 1), !0);
	}
	async function D(e) {
		e.preventDefault(), C.set(c, 0);
		let t = e.dataTransfer;
		if (!t || !S(t)) return;
		if (C.get(r) || C.get(l)) {
			C.set(o, {
				tone: "info",
				text: "正在处理上一批目录，请稍候。"
			}, !0);
			return;
		}
		let n = d;
		C.set(l, !0), C.set(o, null);
		try {
			let e = await n_(t);
			if (n !== d) return;
			C.set(l, !1);
			let r = y(e), i = e.folders.flatMap((e) => e.files);
			if (!i.length) {
				C.set(o, {
					tone: r.some((e) => e.tone === "error") ? "error" : "info",
					text: r.map((e) => e.text).join(" ") || "没有读取到可添加的音乐目录。"
				}, !0);
				return;
			}
			await O(i, r, n);
		} catch (e) {
			n === d && C.set(o, {
				tone: "error",
				text: `读取拖入的文件夹失败：${x(e)}`
			}, !0);
		} finally {
			n === d && !u && C.set(l, !1);
		}
	}
	async function O(e, n, i) {
		if (e.length) {
			C.set(r, !0), C.set(o, null);
			try {
				let r = await t.onAddDirectory(e);
				i === d && C.set(o, v(_(r), n), !0);
			} catch (e) {
				i === d && C.set(o, {
					tone: "error",
					text: `添加目录失败：${x(e)}`
				}, !0);
			} finally {
				u || C.set(r, !1);
			}
		}
	}
	async function k({ files: e }) {
		!e.length || C.get(r) || C.get(l) || await O(e, [], d);
	}
	async function j(e) {
		if (!C.get(i)) {
			C.set(i, e.id, !0);
			try {
				await t.onRemoveDirectory(e.id), C.set(a, null), C.set(o, {
					tone: "info",
					text: `已从曲库移除「${e.name}」，磁盘上的文件没有改动。`
				}, !0), C.get(s)?.focus();
			} catch (e) {
				C.set(o, {
					tone: "error",
					text: `移除失败：${e instanceof Error && e.message ? e.message : "未知错误"}`
				}, !0);
			} finally {
				C.set(i, null);
			}
		}
	}
	var M = C.comment(), ee = C.first_child(M);
	C.component(ee, () => ph, (e, c) => {
		c(e, {
			get onOpenChange() {
				return t.onOpenChange;
			},
			get open() {
				return n();
			},
			set open(e) {
				n(e);
			},
			children: (e, n) => {
				var c = C.comment(), u = C.first_child(c);
				C.component(u, () => yd, (e, n) => {
					n(e, {
						children: (e, n) => {
							var c = u_(), u = C.first_child(c);
							C.component(u, () => rp, (e, t) => {
								t(e, { class: "md-overlay fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px]" });
							});
							var d = C.sibling(u, 2);
							C.component(d, () => bh, (e, n) => {
								n(e, {
									class: "md-panel fixed inset-0 z-50 m-auto flex h-fit max-h-[min(38rem,calc(100vh-2rem))] w-[min(40rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border outline-none",
									tabindex: -1,
									ondragenter: w,
									ondragover: T,
									ondragleave: E,
									ondrop: D,
									onOpenAutoFocus: (e) => {
										C.get(s) && (e.preventDefault(), C.get(s).focus());
									},
									get ref() {
										return C.get(s);
									},
									set ref(e) {
										C.set(s, e, !0);
									},
									children: (e, n) => {
										var s = b_(), c = C.first_child(s), u = (e) => {
											var t = c_(), n = C.child(t), r = C.child(n);
											F(C.child(r), {
												name: "folder",
												size: 24
											}), C.reset(r);
											var i = C.sibling(r, 2), a = C.only_child(i, !0), o = C.sibling(i, 2), s = C.only_child(o, !0), c = C.sibling(o, 2), u = (e) => {
												var t = s_();
												C.append(e, t);
											};
											C.if(c, (e) => {
												C.get(l) && e(u);
											}), C.reset(n), C.reset(t), C.template_effect(() => {
												C.set_attribute(t, "data-phase", C.get(l) ? "reading" : "dragging"), C.set_text(a, C.get(l) ? "正在读取文件夹…" : "松开鼠标即可添加文件夹"), C.set_text(s, C.get(l) ? "正在枚举目录中的文件，请稍候。" : "支持一次拖入多个文件夹，普通文件会被忽略。");
											}), C.append(e, t);
										};
										C.if(c, (e) => {
											(C.get(f) || C.get(l)) && e(u);
										});
										var d = C.sibling(c, 2), _ = C.child(d), v = C.child(_);
										C.component(v, () => sd, (e, t) => {
											t(e, {
												class: "m-0 text-[1.05rem] font-bold",
												children: (e, t) => {
													C.next();
													var n = C.text("管理音乐目录");
													C.append(e, n);
												},
												$$slots: { default: !0 }
											});
										});
										var y = C.sibling(v, 2);
										C.component(y, () => op, (e, t) => {
											t(e, {
												class: "md-muted mt-1 text-[0.8rem] leading-[1.55]",
												children: (e, t) => {
													C.next();
													var n = C.text("音乐目录决定曲库会收录哪些音频。移除目录只更新曲库，不会删除磁盘上的原始文件。");
													C.append(e, n);
												},
												$$slots: { default: !0 }
											});
										}), C.reset(_);
										var b = C.sibling(_, 2);
										C.component(b, () => gh, (e, t) => {
											t(e, {
												class: "md-icon-btn",
												"aria-label": "关闭",
												children: (e, t) => {
													F(e, {
														name: "close",
														size: 18
													});
												},
												$$slots: { default: !0 }
											});
										}), C.reset(d);
										var x = C.sibling(d, 2), S = C.child(x);
										Us(S, {
											directory: !0,
											maxFiles: 2 ** 53 - 1,
											allowDrop: !1,
											acceptedFiles: [],
											onFileAccept: k,
											children: (e, t) => {
												var n = u_(), i = C.first_child(n);
												{
													let e = C.derived(() => C.get(r) || C.get(l));
													C.component(i, () => Us.Trigger, (t, n) => {
														n(t, {
															class: "md-primary inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-[0.78rem] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60",
															get disabled() {
																return C.get(e);
															},
															children: (e, t) => {
																var n = l_(), i = C.first_child(n);
																F(i, {
																	name: "plus",
																	size: 16
																});
																var a = C.sibling(i);
																C.template_effect(() => C.set_text(a, ` ${C.get(l) ? "读取中…" : C.get(r) ? "导入中…" : "添加音乐目录"}`)), C.append(e, n);
															},
															$$slots: { default: !0 }
														});
													});
												}
												var a = C.sibling(i, 2);
												C.component(a, () => Us.HiddenInput, (e, t) => {
													t(e, {});
												}), C.append(e, n);
											},
											$$slots: { default: !0 }
										});
										var w = C.sibling(S, 2), T = C.only_child(w);
										C.reset(x);
										var E = C.sibling(x, 2), D = C.child(E), O = (e) => {
											var t = d_(), n = C.only_child(t, !0);
											C.template_effect(() => {
												C.set_attribute(t, "data-tone", C.get(o).tone), C.set_text(n, C.get(o).text);
											}), C.append(e, t);
										};
										C.if(D, (e) => {
											C.get(o) && e(O);
										});
										var A = C.sibling(D, 2), M = (e) => {
											var n = v_();
											C.each(n, 21, () => t.directories, (e) => e.id, (e, t) => {
												var n = __(), r = C.child(n), s = (e) => {
													var n = f_(), r = C.child(n), o = C.only_child(r), s = C.sibling(r, 2), c = C.child(s), l = C.sibling(c, 2), u = C.only_child(l, !0);
													C.reset(s), C.reset(n), C.template_effect(() => {
														C.set_text(o, `从曲库移除「${C.get(t).name ?? ""}」？磁盘上的文件不会被删除。`), l.disabled = C.get(i) === C.get(t).id, C.set_text(u, C.get(i) === C.get(t).id ? "移除中…" : "移除");
													}), C.delegated("click", c, () => C.set(a, null)), C.delegated("click", l, () => void j(C.get(t))), C.append(e, n);
												}, c = (e) => {
													var n = g_(), r = C.child(n);
													F(C.child(r), {
														name: "folder",
														size: 18
													}), C.reset(r);
													var s = C.sibling(r, 2), c = C.child(s), l = C.only_child(c, !0), u = C.sibling(c, 2), d = C.child(u), f = C.sibling(d, 2);
													C.reset(u);
													var p = C.sibling(u, 2), m = (e) => {
														var n = p_();
														C.set_attribute(n, "aria-valuemin", 0);
														var r = C.child(n);
														let i;
														C.reset(n), C.template_effect((e) => {
															C.set_attribute(n, "aria-label", `${C.get(t).name} 导入进度`), C.set_attribute(n, "aria-valuemax", C.get(t).progress?.total ?? 0), C.set_attribute(n, "aria-valuenow", C.get(t).progress?.processed ?? 0), i = C.set_style(r, "", i, { width: e });
														}, [() => `${g(C.get(t))}%`]), C.append(e, n);
													}, _ = (e) => {
														var n = m_(), r = C.only_child(n, !0);
														C.template_effect(() => C.set_text(r, C.get(t).error)), C.append(e, n);
													}, v = (e) => {
														var n = h_(), r = C.only_child(n);
														C.template_effect(() => C.set_text(r, `${C.get(t).warningCount ?? ""} 个文件读取异常，已按文件名回退。`)), C.append(e, n);
													};
													C.if(p, (e) => {
														C.get(t).status === "importing" ? e(m) : C.get(t).error ? e(_, 1) : C.get(t).warningCount && e(v, 2);
													}), C.reset(s);
													var y = C.sibling(s, 2);
													C.reset(n), C.template_effect((e) => {
														C.set_attribute(c, "title", C.get(t).path), C.set_text(l, C.get(t).path), C.set_attribute(u, "title", C.get(t).name), C.set_text(d, `${C.get(t).trackCount ?? ""} 首 `), C.set_text(f, ` ${e ?? ""}`), y.disabled = C.get(t).status === "importing" || C.get(i) !== null, C.set_attribute(y, "aria-label", `从曲库移除 ${C.get(t).name}`);
													}, [() => h(C.get(t))]), C.delegated("click", y, () => {
														C.set(a, C.get(t).id, !0), C.set(o, null);
													}), C.append(e, n);
												};
												C.if(r, (e) => {
													C.get(a) === C.get(t).id ? e(s) : e(c, -1);
												}), C.reset(n), C.append(e, n);
											}), C.reset(n), C.append(e, n);
										}, ee = (e) => {
											var t = y_(), n = C.child(t);
											F(C.child(n), {
												name: "folder",
												size: 24
											}), C.reset(n), C.next(2), C.reset(t), C.append(e, t);
										};
										C.if(A, (e) => {
											t.directories.length ? e(M) : e(ee, -1);
										}), C.reset(E);
										var N = C.sibling(E, 2), P = C.child(N), te = C.only_child(P, !0), ne = C.sibling(P, 2);
										C.component(ne, () => gh, (e, t) => {
											t(e, {
												class: "md-ghost inline-flex shrink-0 items-center justify-center rounded-lg border px-2.5 py-1 text-[0.74rem] font-medium transition-colors",
												children: (e, t) => {
													C.next();
													var n = C.text("完成");
													C.append(e, n);
												},
												$$slots: { default: !0 }
											});
										}), C.reset(N), C.template_effect(() => {
											C.set_text(T, `${t.directories.length ?? ""} 个目录 · ${C.get(m) ?? ""} 首`), C.set_text(te, C.get(p) ? "正在读取目录，可继续操作。" : "拖入文件夹即可添加；移除目录不会删除或移动磁盘文件。");
										}), C.append(e, s);
									},
									$$slots: { default: !0 }
								});
							}), C.append(e, c);
						},
						$$slots: { default: !0 }
					});
				}), C.append(e, c);
			},
			$$slots: { default: !0 }
		});
	}), C.append(e, M), C.pop();
}
C.delegate(["click"]);
// src/PlaylistSearch.svelte
var C_ = C.from_html("<button type=\"button\" class=\"search-clear absolute right-1.5 grid size-6 place-items-center rounded-md transition-colors svelte-1xf6xl9\" aria-label=\"清空搜索\" title=\"清空搜索（Esc）\" data-testid=\"playlist-search-clear\"><!></button>"), w_ = C.from_html("<div class=\"playlist-search flex min-w-0 items-center gap-2.5\" role=\"search\" data-testid=\"playlist-search\"><div><span class=\"pointer-events-none absolute left-2.5 flex items-center text-(--muted)\" aria-hidden=\"true\"><!></span> <label class=\"sr-only\">搜索曲库</label> <input type=\"search\" class=\"search-input h-full w-full min-w-0 rounded-[inherit] pl-8 pr-9 text-[0.8rem] svelte-1xf6xl9\" autocomplete=\"off\" autocorrect=\"off\" spellcheck=\"false\" enterkeyhint=\"search\" data-testid=\"playlist-search-input\"/> <!></div></div>"), T_ = {
	hash: "svelte-1xf6xl9",
	code: ".search-field.svelte-1xf6xl9 {border:1px solid light-dark(var(--color-surface-300), var(--color-surface-700));border-radius:0.6rem;background:light-dark(var(--color-surface-50), var(--color-surface-900));transition:border-color 150ms ease,\r\n      box-shadow 150ms ease;}.search-field.svelte-1xf6xl9:focus-within {border-color:color-mix(in srgb, var(--color-primary-500) 68%, transparent);box-shadow:0 0 0 3px color-mix(in srgb, var(--color-primary-500) 18%, transparent);}.search-field.is-disabled.svelte-1xf6xl9 {opacity:0.6;cursor:not-allowed;}.search-field.is-disabled.svelte-1xf6xl9 .search-input:where(.svelte-1xf6xl9) {cursor:not-allowed;}.search-input.svelte-1xf6xl9 {border:0;background:transparent;color:light-dark(var(--color-surface-950), var(--color-surface-50));font-family:inherit;outline:none;appearance:none;}.search-input.svelte-1xf6xl9::placeholder {color:var(--muted);}.search-input.svelte-1xf6xl9::-webkit-search-cancel-button,\r\n  .search-input.svelte-1xf6xl9::-webkit-search-decoration {display:none;appearance:none;}.search-clear.svelte-1xf6xl9 {border:0;background:transparent;color:var(--muted);cursor:pointer;}.search-clear.svelte-1xf6xl9:hover {background:color-mix(in srgb, var(--color-surface-500, #64748b) 18%, transparent);color:light-dark(var(--color-surface-950), var(--color-surface-50));}.search-clear.svelte-1xf6xl9:focus-visible {outline:2px solid var(--color-primary-500);outline-offset:1px;}\r\n\r\n  @media (prefers-reduced-motion: reduce) {.search-field.svelte-1xf6xl9,\r\n    .search-clear.svelte-1xf6xl9 {transition:none;}\r\n  }"
};
function E_(e, t) {
	C.push(t, !0), C.append_styles(e, T_);
	let n = C.prop(t, "placeholder", 3, "搜索歌曲、艺术家、专辑或文件名"), r = C.prop(t, "disabled", 3, !1), i = C.prop(t, "id", 3, "playlist-search"), a = C.state(""), o = C.state(null), s = C.derived(() => t.value ?? C.get(a)), c = C.derived(() => C.get(s).length > 0);
	function l(e) {
		e !== C.get(s) && (C.set(a, e, !0), t.onValueChange?.(e));
	}
	function u() {
		l(""), C.get(o)?.focus();
	}
	function d(e) {
		e.key === "Escape" && C.get(c) && (e.preventDefault(), e.stopPropagation(), u());
	}
	var f = w_(), p = C.child(f);
	let m;
	var h = C.child(p);
	F(C.child(h), {
		name: "search",
		size: 16
	}), C.reset(h);
	var g = C.sibling(h, 2), _ = C.sibling(g, 2);
	C.remove_input_defaults(_), C.bind_this(_, (e) => C.set(o, e), () => C.get(o));
	var v = C.sibling(_, 2), y = (e) => {
		var t = C_();
		F(C.child(t), {
			name: "close",
			size: 14
		}), C.reset(t), C.delegated("click", t, u), C.append(e, t);
	};
	C.if(v, (e) => {
		C.get(c) && !r() && e(y);
	}), C.reset(p), C.reset(f), C.template_effect(() => {
		m = C.set_class(p, 1, "search-field relative flex h-9 min-w-0 flex-1 items-center svelte-1xf6xl9", null, m, { "is-disabled": r() }), C.set_attribute(g, "for", i()), C.set_attribute(_, "id", i()), C.set_attribute(_, "placeholder", n()), _.disabled = r(), C.set_value(_, C.get(s));
	}), C.delegated("input", _, (e) => l(e.currentTarget.value)), C.delegated("keydown", _, d), C.append(e, f), C.pop();
}
C.delegate([
	"input",
	"keydown",
	"click"
]);
// node_modules/.pnpm/@humanspeak+svelte-headless-table@7.1.0_svelte@5.58.0/node_modules/@humanspeak/svelte-headless-table/dist/columns.js
var D_ = class {
	header;
	footer;
	height;
	plugins;
	constructor({ header: e, footer: t, height: n, plugins: r }) {
		this.header = e, this.footer = t, this.height = n, this.plugins = r;
	}
	isFlat() {
		return "__flat" in this;
	}
	isData() {
		return "__data" in this;
	}
	isDisplay() {
		return "__display" in this;
	}
	isGroup() {
		return "__group" in this;
	}
}, O_ = class extends D_ {
	__flat = !0;
	id;
	constructor({ header: e, footer: t, plugins: n, id: r }) {
		super({
			header: e,
			footer: t,
			plugins: n,
			height: 1
		}), this.id = r ?? k_(e);
	}
}, k_ = (e) => String(e), A_ = class extends O_ {
	__data = !0;
	cell;
	accessorKey;
	accessorFn;
	constructor({ header: e, footer: t, plugins: n, cell: r, accessor: i, id: a }) {
		let o = i instanceof Function ? i : void 0, s = i instanceof Function ? void 0 : i;
		if (a === void 0 && s === void 0 && e === void 0) throw Error("A column id, string accessor, or header is required");
		super({
			header: e,
			footer: t,
			plugins: n,
			id: a ?? (typeof s == "string" ? s : null) ?? k_(e)
		}), this.cell = r, this.accessorFn = o, this.accessorKey = s;
	}
	getValue(e) {
		if (this.accessorFn !== void 0) return this.accessorFn(e);
		if (this.accessorKey !== void 0) return e[this.accessorKey];
	}
}, j_ = class extends O_ {
	__display = !0;
	cell;
	data;
	constructor({ header: e, footer: t, plugins: n, id: r, cell: i, data: a }) {
		super({
			header: e,
			footer: t,
			plugins: n,
			id: r
		}), this.cell = i, this.data = a;
	}
}, M_ = class extends D_ {
	__group = !0;
	columns;
	ids;
	constructor({ header: e, footer: t, columns: n, plugins: r }) {
		let i = Math.max(...n.map((e) => e.height)) + 1;
		super({
			header: e,
			footer: t,
			height: i,
			plugins: r
		}), this.columns = n, this.ids = N_(n);
	}
}, N_ = (e) => e.flatMap((e) => e.isFlat() ? [e.id] : e.isGroup() ? e.ids : []), P_ = (e) => e.flatMap((e) => e.isFlat() ? [e] : e.isGroup() ? P_(e.columns) : []), F_ = (e) => Object.entries(e).map(([e, t]) => `${e}:${String(t)}`).join(";"), I_ = (e, t) => e.style === void 0 && t.style === void 0 ? {
	...e,
	...t
} : {
	...e,
	...t,
	style: {
		...typeof e.style == "object" ? e.style : {},
		...typeof t.style == "object" ? t.style : {}
	}
}, L_ = (e) => e.style === void 0 || typeof e.style != "object" ? e : {
	...e,
	style: F_(e.style)
}, R_, z_ = class {
	static {
		R_ = (e, t) => {
			e.#e = t, e.#t = void 0;
		};
	}
	id;
	#e;
	#t;
	#n;
	constructor({ id: e }) {
		this.id = e;
	}
	get current() {
		if (this.#n === void 0) {
			let e = () => this.#i(), t = () => this.#a();
			this.#n = {
				get attrs() {
					return e();
				},
				get props() {
					return t();
				}
			};
		}
		return this.#n;
	}
	#r() {
		if (this.#t === void 0) {
			let e = this.#e?.hooks ?? [];
			this.#t = P(() => e.map(([e, t]) => [e, t(this)]));
		}
		return this.#t;
	}
	#i() {
		let e = {};
		for (let [, t] of this.#r()) {
			let n = t.attrs;
			n !== void 0 && (e = I_(e, n()));
		}
		return this.decorateAttrs(L_(e));
	}
	#a() {
		let e = {};
		for (let [t, n] of this.#r()) {
			let r = n.props;
			r !== void 0 && (e[t] = r());
		}
		return e;
	}
	decorateAttrs(e) {
		return e;
	}
	get state() {
		return this.#e?.state;
	}
}, B_ = R_, V_ = class extends z_ {
	row;
	constructor({ id: e, row: t }) {
		super({ id: e }), this.row = t;
	}
	decorateAttrs(e) {
		return {
			...e,
			role: "cell"
		};
	}
	rowColId() {
		return `${this.row.id}:${this.column.id}`;
	}
	dataRowColId() {
		if (this.row.isData()) return `${this.row.dataId}:${this.column.id}`;
	}
	isData() {
		return "__data" in this;
	}
	isDisplay() {
		return "__display" in this;
	}
}, H_ = class e extends V_ {
	__data = !0;
	column;
	label;
	value;
	constructor({ row: e, column: t, label: n, value: r }) {
		super({
			id: t.id,
			row: e
		}), this.column = t, this.label = n, this.value = r;
	}
	render() {
		if (this.label === void 0) return String(this.value);
		if (this.state === void 0) throw Error("Missing `state` reference");
		return this.label(this, this.state);
	}
	clone() {
		return new e({
			row: this.row,
			column: this.column,
			label: this.label,
			value: this.value
		});
	}
}, U_ = class e extends V_ {
	__display = !0;
	column;
	label;
	constructor({ row: e, column: t, label: n }) {
		super({
			id: t.id,
			row: e
		}), this.column = t, this.label = n;
	}
	render() {
		if (this.state === void 0) throw Error("Missing `state` reference");
		return this.label(this, this.state);
	}
	clone() {
		return new e({
			row: this.row,
			column: this.column,
			label: this.label
		});
	}
}, W_ = (e) => e !== null, G_ = (e) => e !== void 0, K_ = class extends z_ {
	cells;
	cellForId;
	depth;
	parentRow;
	subRows;
	constructor({ id: e, cells: t, cellForId: n, depth: r = 0, parentRow: i }) {
		super({ id: e }), this.cells = t, this.cellForId = n, this.depth = r, this.parentRow = i;
	}
	decorateAttrs(e) {
		return {
			...e,
			role: "row"
		};
	}
	isData() {
		return "__data" in this;
	}
	isDisplay() {
		return "__display" in this;
	}
}, q_ = (e) => {
	let t = {};
	for (let [n, r] of Object.entries(e.cellForId)) {
		let i = r.clone();
		i.row = e, t[n] = i;
	}
	e.cells = e.cells.map(({ id: e }) => t[e]).filter(G_), e.cellForId = t;
}, J_ = class e extends K_ {
	__data = !0;
	dataId;
	original;
	constructor({ id: e, dataId: t, original: n, cells: r, cellForId: i, depth: a = 0, parentRow: o }) {
		super({
			id: e,
			cells: r,
			cellForId: i,
			depth: a,
			parentRow: o
		}), this.dataId = t, this.original = n;
	}
	clone({ includeCells: t = !1, includeSubRows: n = !1 } = {}) {
		let r = new e({
			id: this.id,
			dataId: this.dataId,
			cellForId: this.cellForId,
			cells: this.cells,
			original: this.original,
			depth: this.depth
		});
		return t && q_(r), r.subRows = n ? this.subRows?.map((e) => e.clone({
			includeCells: t,
			includeSubRows: n
		})) : this.subRows, r;
	}
}, Y_ = (e, t, n) => {
	if (t.isData()) return new H_({
		row: e,
		column: t,
		label: t.cell,
		value: t.getValue(n)
	});
	if (t.isDisplay()) return new U_({
		row: e,
		column: t,
		label: t.cell
	});
	throw Error("Unrecognized `FlatColumn` implementation");
}, X_ = (e, t, { rowDataId: n } = {}) => {
	let r = e.map((e, t) => {
		let r = t.toString();
		return new J_({
			id: r,
			dataId: n === void 0 ? r : n(e, t),
			original: e,
			cells: [],
			cellForId: {}
		});
	});
	for (let e of r) {
		let n = e.original;
		e.cells = t.map((t) => {
			let r = Y_(e, t, n);
			return e.cellForId[t.id] = r, r;
		});
	}
	return r;
}, Z_ = (e, t) => e.length === 0 || t.length === 0 ? e : e.map((e) => {
	let n = e.clone(), r = {};
	return e.cells.forEach((e) => {
		let t = e.clone();
		t.row = n, r[t.id] = t;
	}), n.cells = t.map((e) => r[e]).filter(G_), n.cellForId = r, n;
}), Q_ = class extends z_ {
	label;
	colspan;
	colstart;
	constructor({ id: e, label: t, colspan: n, colstart: r }) {
		super({ id: e }), this.label = t, this.colspan = n, this.colstart = r;
	}
	render() {
		if (this.label instanceof Function) {
			if (this.state === void 0) throw Error("Missing `state` reference");
			return this.label(this, this.state);
		}
		return this.label;
	}
	decorateAttrs(e) {
		return {
			...e,
			role: "columnheader",
			colspan: this.colspan
		};
	}
	isFlat() {
		return "__flat" in this;
	}
	isData() {
		return "__data" in this;
	}
	isFlatDisplay() {
		return "__flat" in this && "__display" in this;
	}
	isGroup() {
		return "__group" in this;
	}
	isGroupDisplay() {
		return "__group" in this && "__display" in this;
	}
}, $_ = class e extends Q_ {
	__flat = !0;
	constructor({ id: e, label: t, colstart: n }) {
		super({
			id: e,
			label: t,
			colspan: 1,
			colstart: n
		});
	}
	clone() {
		return new e({
			id: this.id,
			label: this.label,
			colstart: this.colstart
		});
	}
}, ev = class e extends $_ {
	__data = !0;
	accessorKey;
	accessorFn;
	constructor({ id: e, label: t, accessorKey: n, accessorFn: r, colstart: i }) {
		super({
			id: e,
			label: t,
			colstart: i
		}), this.accessorKey = n, this.accessorFn = r;
	}
	clone() {
		return new e({
			id: this.id,
			label: this.label,
			accessorFn: this.accessorFn,
			accessorKey: this.accessorKey,
			colstart: this.colstart
		});
	}
}, tv = class e extends $_ {
	__display = !0;
	constructor({ id: e, label: t = " ", colstart: n }) {
		super({
			id: e,
			label: t,
			colstart: n
		});
	}
	clone() {
		return new e({
			id: this.id,
			label: this.label,
			colstart: this.colstart
		});
	}
}, nv = class e extends Q_ {
	__group = !0;
	ids;
	allId;
	allIds;
	constructor({ label: e, ids: t, allIds: n, colspan: r, colstart: i }) {
		super({
			id: `[${t.join(",")}]`,
			label: e,
			colspan: r,
			colstart: i
		}), this.ids = t, this.allId = `[${n.join(",")}]`, this.allIds = n;
	}
	setIds(e) {
		this.ids = e, this.id = `[${this.ids.join(",")}]`;
	}
	pushId(e) {
		this.ids = [...this.ids, e], this.id = `[${this.ids.join(",")}]`;
	}
	clone() {
		return new e({
			label: this.label,
			ids: this.ids,
			allIds: this.allIds,
			colspan: this.colspan,
			colstart: this.colstart
		});
	}
}, rv = class e extends nv {
	__display = !0;
	constructor({ label: e = " ", ids: t, allIds: n, colspan: r = 1, colstart: i }) {
		super({
			label: e,
			ids: t,
			allIds: n,
			colspan: r,
			colstart: i
		});
	}
	clone() {
		return new e({
			label: this.label,
			ids: this.ids,
			allIds: this.allIds,
			colspan: this.colspan,
			colstart: this.colstart
		});
	}
}, iv = (e) => e.reduce((e, t) => e + t, 0), av = (e, t) => {
	let n = [];
	for (let r = 0; r < t; r++) n.push(Array(e).fill(null));
	return n;
}, ov = (e) => {
	let t = e.at(0);
	if (t === void 0) return e;
	let n = t.map(() => []);
	for (let t of e) t.forEach((e, t) => {
		n.at(t)?.push(e);
	});
	return n;
}, sv = class e extends z_ {
	cells;
	constructor({ id: e, cells: t }) {
		super({ id: e }), this.cells = t;
	}
	decorateAttrs(e) {
		return {
			...e,
			role: "row"
		};
	}
	clone() {
		return new e({
			id: this.id,
			cells: this.cells
		});
	}
}, cv = (e, t = []) => {
	let n = ov(lv(e));
	return n = fv(n, t), pv(n), mv(ov(n));
}, lv = (e) => {
	let t = iv(e.map((e) => e.isGroup() ? e.ids.length : 1)), n = Math.max(...e.map((e) => e.height)), r = av(t, n), i = 0;
	e.forEach((e) => {
		let t = n - e.height;
		dv(r, e, t, i), i += e.isGroup() ? e.ids.length : 1;
	});
	let a = r.at(n - 1);
	return r.map((e, t) => e.map((e, r) => e === null ? t === n - 1 ? new tv({
		id: r.toString(),
		colstart: r
	}) : new rv({
		ids: [],
		allIds: [a?.[r]?.id ?? r.toString()],
		colstart: r
	}) : e));
}, uv = (e, t) => {
	let n = e.at(t);
	if (n === void 0) throw RangeError(`Header row ${t} is out of bounds`);
	return n;
}, dv = (e, t, n, r) => {
	if (t.isData()) uv(e, -1)[r] = new ev({
		label: t.header,
		accessorFn: t.accessorFn,
		accessorKey: t.accessorKey,
		id: t.id,
		colstart: r
	});
	else if (t.isDisplay()) uv(e, -1)[r] = new tv({
		id: t.id,
		label: t.header,
		colstart: r
	});
	else if (t.isGroup()) {
		let i = uv(e, n);
		for (let e = 0; e < t.ids.length; e++) i[r + e] = new nv({
			label: t.header,
			colspan: 1,
			allIds: t.ids,
			ids: [],
			colstart: r
		});
		let a = 0;
		t.columns.forEach((t) => {
			dv(e, t, n + 1, r + a), a += t.isGroup() ? t.ids.length : 1;
		});
	}
}, fv = (e, t) => {
	if (t.length === 0) return e;
	let n = [];
	return t.forEach((t, r) => {
		let i = e.find((e) => {
			let n = e.at(-1);
			if (!n?.isFlat()) throw Error("The last element of each column must be a `FlatHeaderCell`");
			return n.id === t;
		});
		i !== void 0 && n.push(i.map((e) => {
			let t = e.clone();
			return t.colstart = r, t;
		}));
	}), n;
}, pv = (e) => {
	e.forEach((e) => {
		let t = e.at(-1);
		if (!t?.isFlat()) throw Error("The last element of each column must be a `FlatHeaderCell`");
		e.forEach((e) => {
			e.isGroup() && e.pushId(t.id);
		});
	});
}, mv = (e) => e.map((e, t) => new sv({
	id: t.toString(),
	cells: hv(e)
})), hv = (e) => {
	if (e.length === 0) return e;
	let t = [];
	for (let n of e) {
		let e = t.at(-1);
		if (e?.isGroup() && n.isGroup() && n.allId === e.allId) {
			e.setIds([...e.ids, ...n.ids]), e.colspan += 1;
			continue;
		}
		let r = n.clone();
		r.isGroup() && (r.colspan = 1), t.push(r);
	}
	return t;
}, gv = (e, t, n) => {
	for (let r of e) {
		B_(r, t);
		for (let e of r.cells) B_(e, n);
	}
}, _v = (e, t) => e.flatMap(([e, n]) => {
	let r = n.hooks?.[t];
	return r === void 0 ? [] : [[e, r]];
}), vv = (e, t, { rowDataId: n } = {}) => {
	let { data: r, plugins: i } = e, a = {
		tableAttrs: 0,
		tableHeadAttrs: 0,
		tableBodyAttrs: 0,
		visibleColumns: 0,
		columnedRows: 0,
		rows: 0,
		injectedRows: 0,
		pageRows: 0,
		injectedPageRows: 0,
		headerRows: 0
	}, o = {
		tableAttrs: 0,
		tableHeadAttrs: 0,
		tableBodyAttrs: 0,
		visibleColumns: 0,
		columnedRows: 0,
		rows: 0,
		injectedRows: 0,
		pageRows: 0,
		injectedPageRows: 0,
		headerRows: 0
	}, s = (e, t) => {
		let n = performance.now();
		a[e]++;
		let r = t();
		return o[e] += performance.now() - n, r;
	}, c = P_(t), l = C.derived(() => X_(r(), c, { rowDataId: n })), u = {
		data: r,
		columns: t,
		flatColumns: c,
		tableAttrs: () => C.get(S),
		tableHeadAttrs: () => C.get(E),
		tableBodyAttrs: () => C.get(k),
		visibleColumns: () => C.get(M),
		headerRows: () => C.get(se),
		originalRows: () => C.get(l),
		rows: () => C.get(F),
		pageRows: () => C.get(oe)
	}, d = () => [], f = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = Object.entries(i).map(([e, t]) => {
		let n = Object.fromEntries(c.map((t) => {
			let n = t.plugins?.[e];
			if (n !== void 0) return [t.id, n];
		}).filter(G_));
		return [e, t({
			pluginName: e,
			tableState: u,
			columnOptions: n,
			upstream: {
				rows: () => (f.get(e) ?? d)(),
				pageRows: () => (p.get(e) ?? d)(),
				flatColumns: () => (m.get(e) ?? (() => c))()
			}
		})];
	}), g = h.map(([, e]) => e), _ = Object.fromEntries(h.map(([e, t]) => [e, t.pluginState])), v = {
		...u,
		pluginStates: _
	}, y = (e, t) => e.reduce((e, t) => t(e), t), b = g.map((e) => e.deriveTableAttrs).filter(G_), x = y(b, () => ({ role: "table" })), S = C.derived(() => s("tableAttrs", () => L_(x()))), w = g.map((e) => e.deriveTableHeadAttrs).filter(G_), T = y(w, () => ({})), E = C.derived(() => s("tableHeadAttrs", () => L_(T()))), D = g.map((e) => e.deriveTableBodyAttrs).filter(G_), O = y(D, () => ({ role: "rowgroup" })), k = C.derived(() => s("tableBodyAttrs", () => L_(O()))), A = () => c;
	for (let [e, t] of h) m.set(e, A), t.deriveFlatColumns !== void 0 && (A = t.deriveFlatColumns(A));
	let j = A, M = C.derived(() => s("visibleColumns", j)), ee = C.derived(() => s("columnedRows", () => Z_(C.get(l), C.get(M).map((e) => e.id)))), N = () => C.get(ee);
	for (let [e, t] of h) f.set(e, N), t.deriveRows !== void 0 && (N = t.deriveRows(N));
	let P = N, te = {
		state: v,
		hooks: _v(h, "tbody.tr")
	}, ne = {
		state: v,
		hooks: _v(h, "tbody.tr.td")
	}, re = {
		state: v,
		hooks: _v(h, "thead.tr")
	}, ie = {
		state: v,
		hooks: _v(h, "thead.tr.th")
	}, F = C.derived(() => s("injectedRows", () => {
		let e = P();
		return gv(e, te, ne), e;
	})), I = () => C.get(F);
	for (let [e, t] of h) p.set(e, I), t.derivePageRows !== void 0 && (I = t.derivePageRows(I));
	let ae = I, oe = C.derived(() => s("injectedPageRows", () => {
		let e = ae();
		return gv(e, te, ne), e;
	})), se = C.derived(() => s("headerRows", () => {
		let e = cv(t, C.get(M).map((e) => e.id));
		return gv(e, re, ie), e;
	})), ce = (e) => g.filter((t) => t[e] !== void 0).length;
	return {
		current: {
			get tableAttrs() {
				return C.get(S);
			},
			get tableHeadAttrs() {
				return C.get(E);
			},
			get tableBodyAttrs() {
				return C.get(k);
			},
			get visibleColumns() {
				return C.get(M);
			},
			get headerRows() {
				return C.get(se);
			},
			get originalRows() {
				return C.get(l);
			},
			get rows() {
				return C.get(F);
			},
			get pageRows() {
				return C.get(oe);
			}
		},
		flatColumns: c,
		pluginStates: _,
		_debug: {
			pluginCount: Object.keys(i).length,
			pluginNames: Object.keys(i),
			derivedCount: {
				tableAttrs: b.length + 1,
				tableHeadAttrs: w.length + 1,
				tableBodyAttrs: D.length + 1,
				visibleColumns: ce("deriveFlatColumns") + 1,
				rows: ce("deriveRows") + 2,
				pageRows: ce("derivePageRows") + 1
			},
			derivationCalls: a,
			derivationTimings: o,
			resetCounters: () => {
				Object.keys(a).forEach((e) => {
					a[e] = 0, o[e] = 0;
				});
			},
			getTotalCalls: () => Object.values(a).reduce((e, t) => e + t, 0),
			getTotalMs: () => Object.values(o).reduce((e, t) => e + t, 0)
		}
	};
}, yv = (e) => {
	let t = C.state(e);
	return {
		get current() {
			return C.get(t);
		},
		set current(e) {
			C.set(t, e);
		}
	};
}, bv = (e) => {
	let t = C.derived(e);
	return { get current() {
		return C.get(t);
	} };
}, xv = (e) => ({ get current() {
	return e();
} }), Sv = (e) => (typeof e == "object" && !!e || typeof e == "function") && "subscribe" in e && typeof e.subscribe == "function", Cv = (e) => typeof e == "object" && !!e && "current" in e, wv = (e, t, n) => {
	if (Sv(e)) throw Error(n);
	if (t(e)) return () => e;
	if (typeof e == "function") return e;
	if (Cv(e)) return () => e.current;
	throw Error(n);
}, Tv = (e, t) => {
	let { [t]: n, ...r } = e;
	return r;
}, Ev = (e, t) => {
	let n = new Set(t);
	return Object.fromEntries(Object.entries(e).filter(([e]) => !n.has(e)));
}, Dv = (e) => Object.fromEntries(Object.entries(e).filter(([, e]) => e === !0)), Ov = class {
	#e = C.state({});
	constructor(e = {}) {
		C.set(this.#e, Dv(e));
	}
	get current() {
		return C.get(this.#e);
	}
	set current(e) {
		C.set(this.#e, Dv(e));
	}
	has(e) {
		return C.get(this.#e)[e] === !0;
	}
	add(e) {
		this.has(e) || C.set(this.#e, {
			...C.get(this.#e),
			[e]: !0
		});
	}
	addAll(e) {
		C.set(this.#e, {
			...C.get(this.#e),
			...Object.fromEntries(e.map((e) => [e, !0]))
		});
	}
	remove(e) {
		this.has(e) && C.set(this.#e, Tv(C.get(this.#e), e));
	}
	removeAll(e) {
		C.set(this.#e, Ev(C.get(this.#e), e));
	}
	toggle(e) {
		this.has(e) ? this.remove(e) : this.add(e);
	}
	clear() {
		C.set(this.#e, {});
	}
}, kv = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.forEach((e) => {
		t.set(e, (t.get(e) ?? 0) + 1);
	}), t;
}, Av = (e) => Array.from(kv(e).entries()).filter(([, e]) => e !== 1).map(([e]) => e), jv = (e, t) => e.length === t.length && e.every((e, n) => e === t[n]), Mv = "createTable: pass an array or a getter, e.g. createTable(() => items); Svelte stores are not accepted in v7 — see the migration guide", Nv = (e) => wv(e, (e) => Array.isArray(e), Mv), Pv = class {
	data;
	plugins;
	cachedViewModel;
	constructor(e, t) {
		this.data = Nv(e), this.plugins = t;
	}
	createColumns(e) {
		let t = Av(N_(e));
		if (t.length !== 0) throw Error(`Duplicate column ids not allowed: "${t.join("\", \"")}"`);
		return e;
	}
	column(e) {
		return new A_(e);
	}
	group(e) {
		return new M_(e);
	}
	display(e) {
		return new j_(e);
	}
	createViewModel(e, t) {
		let { reuseKey: n, rowDataId: r } = t ?? {};
		if (n === void 0) return vv(this, e, t);
		let i = N_(e), a = this.cachedViewModel;
		if (a?.key === n && a.rowDataId === r) {
			if (jv(a.columnIds, i)) return a.viewModel;
			console.warn("The `reuseKey` passed to `createViewModel` matched the previous call but the columns changed. Rebuilding, so plugin state was not preserved. A `reuseKey` should change whenever the columns do.");
		}
		let o = vv(this, e, t);
		return this.cachedViewModel = {
			key: n,
			columnIds: i,
			rowDataId: r,
			viewModel: o
		}, o;
	}
}, Fv = (e, t = {}) => new Pv(e, t), Iv = ({ initialColumnIdOrder: e = [], hideUnspecifiedColumns: t = !1 } = {}) => () => {
	let n = yv(e);
	return {
		pluginState: { columnIdOrder: n },
		deriveFlatColumns: (e) => {
			let r = C.derived(() => {
				let r = e(), i = new Map(r.map((e) => [e.id, e])), a = [];
				if (n.current.forEach((e) => {
					let t = i.get(e);
					t !== void 0 && (a.push(t), i.delete(e));
				}), !t) for (let e of i.values()) a.push(e);
				return a;
			});
			return () => C.get(r);
		}
	};
}, Lv = (e) => e instanceof MouseEvent && e.shiftKey, Rv = ({ initialHiddenColumnIds: e = [] } = {}) => () => {
	let t = yv(e);
	return {
		pluginState: { hiddenColumnIds: t },
		deriveFlatColumns: (e) => {
			let n = C.derived(() => {
				let n = e(), r = t.current;
				return r.length === 0 ? n : n.filter((e) => !r.includes(e.id));
			});
			return () => C.get(n);
		}
	};
}, zv = (e) => e instanceof MouseEvent ? e.clientX : e instanceof TouchEvent ? e.targetTouches.item(0)?.pageX ?? 0 : 0, Bv = (e, t) => !!(t.includes(e.id) || e.isGroup() && e.ids.every((e) => t.includes(e))), Vv = (e, t, n) => n === void 0 ? Tv(e, t) : {
	...e,
	[t]: n
}, Hv = (e, t) => {
	let n = 0;
	for (let r of t) {
		let t = e[r];
		if (t === void 0) return;
		n += t;
	}
	return n;
}, Uv = (e) => {
	if (e === void 0) return {};
	let t = `${e}px`;
	return { style: {
		width: t,
		"min-width": t,
		"max-width": t,
		"box-sizing": "border-box"
	} };
}, Wv = ({ onResizeEnd: e } = {}) => ({ columnOptions: t }) => {
	let n = Object.entries(t).filter(([, e]) => e.disable === !0).map(([e]) => e), r = Object.fromEntries(Object.entries(t).flatMap(([e, { initialWidth: t }]) => t === void 0 ? [] : [[e, t]])), i = yv(r), a = {}, o = { columnWidths: i }, s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
	return {
		pluginState: o,
		hooks: {
			"thead.tr.th": (o) => {
				let l = (e) => {
					if (Bv(o, n)) return;
					let { target: t } = e;
					if (t !== null) {
						e.stopPropagation(), e.preventDefault();
						for (let e of o.isGroup() ? o.ids : [o.id]) c.has(e) && (i.current = Vv(i.current, e, r[e]));
					}
				}, u = !1, d = (e) => {
					if (!u) return u = !0, setTimeout(function() {
						u = !1;
					}, 300), !1;
					e.preventDefault(), l(e);
				}, f = (e) => {
					if (Bv(o, n)) return;
					let { target: t } = e;
					if (t === null) return;
					e.stopPropagation(), e.preventDefault(), s.set(o.id, zv(e));
					let r = i.current;
					for (let e of o.isGroup() ? o.ids : [o.id]) a = Vv(a, e, r[e]);
					e instanceof MouseEvent ? (window.addEventListener("mousemove", p), window.addEventListener("mouseup", m)) : (window.addEventListener("touchmove", p), window.addEventListener("touchend", m));
				}, p = (e) => {
					e.stopPropagation(), e.preventDefault();
					let r = s.get(o.id);
					if (r === void 0) return;
					let c = zv(e) - r, l = { ...i.current };
					if (o.isGroup()) {
						let e = o.ids.filter((e) => !n.includes(e)), t = 0;
						for (let n of e) t += a[n] ?? 0;
						e.forEach((e) => {
							let n = a[e];
							n !== void 0 && (l[e] = Math.max(0, n + n / t * c));
						});
					} else {
						let e = a[o.id], { minWidth: n = 0, maxWidth: r } = t[o.id] ?? {};
						e !== void 0 && (l[o.id] = Math.min(Math.max(n, e + c), ...r === void 0 ? [] : [r]));
					}
					i.current = l;
				}, m = (t) => {
					t.stopPropagation(), t.preventDefault();
					for (let e of o.isGroup() ? o.ids : [o.id]) {
						let t = c.get(e);
						t !== void 0 && (i.current = Vv(i.current, e, t.getBoundingClientRect().width));
					}
					e?.(t), t instanceof MouseEvent ? (window.removeEventListener("mousemove", p), window.removeEventListener("mouseup", m)) : (window.removeEventListener("touchmove", p), window.removeEventListener("touchend", m));
				}, h = (e) => (c.set(o.id, e), o.isFlat() && (i.current = Vv(i.current, o.id, e.getBoundingClientRect().width)), { destroy() {
					c.delete(o.id);
				} });
				return h.drag = (e) => (e.addEventListener("mousedown", f), e.addEventListener("touchstart", f), { destroy() {
					e.removeEventListener("mousedown", f), e.removeEventListener("touchstart", f);
				} }), h.reset = (e) => (e.addEventListener("dblclick", l), e.addEventListener("touchend", d), { destroy() {
					e.removeEventListener("dblclick", l), e.removeEventListener("touchend", d);
				} }), h.disabled = Bv(o, n), {
					props: () => h,
					attrs: () => {
						let e = i.current;
						return Uv(o.isGroup() ? Hv(e, o.ids) : e[o.id]);
					}
				};
			},
			"tbody.tr.td": (e) => ({ attrs: () => Uv(i.current[e.id]) })
		}
	};
}, Gv = (e, t, n) => e.isData() && (!n || e.subRows === void 0) ? t[e.dataId] === !0 : e.subRows !== void 0 && e.subRows.every((e) => Gv(e, t, n)), Kv = (e, t, n) => e.isData() && (!n || e.subRows === void 0) ? t[e.dataId] === !0 : e.subRows !== void 0 && e.subRows.some((e) => Kv(e, t, n)), qv = (e, t, n, r) => {
	e.isData() && (n[e.dataId] = t, !r) || e.subRows !== void 0 && e.subRows.forEach((e) => {
		qv(e, t, n, r);
	});
}, Jv = (e, t, n) => ({
	get current() {
		let r = t.current;
		if (e.isData()) {
			if (!n) return r[e.dataId] === !0;
			if (r[e.dataId] === !0) return !0;
		}
		return Gv(e, r, n);
	},
	set current(r) {
		let i = { ...t.current };
		qv(e, r, i, n), e.parentRow?.isData() && (i[e.parentRow.dataId] = Gv(e.parentRow, i, n)), t.current = i;
	}
}), Yv = ({ initialSelectedDataIds: e = {}, linkDataSubRows: t = !0 } = {}) => ({ tableState: n }) => {
	let r = new Ov(e), i = /* @__PURE__ */ new WeakMap(), a = (e) => {
		let n = i.get(e);
		if (n !== void 0) return n;
		let a = Jv(e, r, t), o = {
			isSelected: a,
			isSomeSubRowsSelected: { get current() {
				return !a.current && Kv(e, r.current, t);
			} },
			isAllSubRowsSelected: { get current() {
				return Gv(e, r.current, t);
			} }
		};
		return i.set(e, o), o;
	}, o = (e) => e.map((e) => e.isData() ? e.dataId : null).filter(W_), s = (e) => {
		let t = r.current;
		return e.every((e) => !e.isData() || t[e.dataId] === !0);
	}, c = (e) => {
		let t = r.current;
		return e.some((e) => e.isData() ? t[e.dataId] === !0 : !1);
	}, l = bv(() => s(n.rows())), u = {
		get current() {
			return l.current;
		},
		set current(e) {
			e ? r.addAll(o(n.rows())) : r.clear();
		}
	}, d = bv(() => c(n.rows())), f = bv(() => s(n.pageRows()));
	return {
		pluginState: {
			selectedDataIds: r,
			getRowState: a,
			allRowsSelected: u,
			someRowsSelected: d,
			allPageRowsSelected: {
				get current() {
					return f.current;
				},
				set current(e) {
					let t = o(n.pageRows());
					e ? r.addAll(t) : r.removeAll(t);
				}
			},
			somePageRowsSelected: bv(() => c(n.pageRows()))
		},
		hooks: { "tbody.tr": (e) => ({ props: () => {
			let n = r.current, i = Kv(e, n, t), a = Gv(e, n, t);
			return {
				selected: e.isData() ? n[e.dataId] === !0 : a,
				someSubRowsSelected: i,
				allSubRowsSelected: a
			};
		} }) }
	};
}, Xv = (e, t) => Array.isArray(e) && Array.isArray(t) ? Zv(e, t) : typeof e == "number" && typeof t == "number" ? e - t : e < t ? -1 : +(e > t), Zv = (e, t) => {
	let n = Math.min(e.length, t.length);
	for (let r = 0; r < n; r++) {
		let n = e[r], i = t[r];
		if (n === void 0 || i === void 0) break;
		let a = Xv(n, i);
		if (a !== 0) return a;
	}
	return 0;
}, Qv = [
	"asc",
	"desc",
	void 0
], $v = class {
	#e = C.state([]);
	constructor(e = []) {
		C.set(this.#e, e);
	}
	get current() {
		return C.get(this.#e);
	}
	set current(e) {
		C.set(this.#e, e);
	}
	toggleId(e, { multiSort: t = !0, toggleOrder: n = Qv } = {}) {
		let r = C.get(this.#e), i = r.findIndex((t) => t.id === e), a = i === -1 ? void 0 : r[i]?.order, o = n[(n.findIndex((e) => e === a) + 1) % n.length];
		t ? i === -1 && o !== void 0 ? C.set(this.#e, [...r, {
			id: e,
			order: o
		}]) : o === void 0 ? C.set(this.#e, [...r.slice(0, i), ...r.slice(i + 1)]) : C.set(this.#e, [
			...r.slice(0, i),
			{
				id: e,
				order: o
			},
			...r.slice(i + 1)
		]) : C.set(this.#e, o === void 0 ? [] : [{
			id: e,
			order: o
		}]);
	}
	clearId(e) {
		let t = C.get(this.#e).findIndex((t) => t.id === e);
		t !== -1 && C.set(this.#e, [...C.get(this.#e).slice(0, t), ...C.get(this.#e).slice(t + 1)]);
	}
}, ey = (e = []) => new $v(e), ty = (e, t, n) => {
	let r = t.map((e) => {
		let t = n[e.id];
		return {
			id: e.id,
			order: e.order,
			invert: t?.invert ?? !1,
			compareFn: t?.compareFn,
			getSortValue: t?.getSortValue,
			orderFactor: (e.order === "desc" ? -1 : 1) * (t?.invert ? -1 : 1)
		};
	}), i = [...e];
	i.sort((e, t) => {
		for (let n of r) {
			let r = e.cellForId[n.id], i = t.cellForId[n.id];
			if (!r?.isData()) return 0;
			let a = r.value, o = i.value, s = 0;
			if (n.compareFn === void 0 ? n.getSortValue === void 0 ? typeof a == "string" || typeof a == "number" ? s = Xv(a, o) : (a instanceof Date || o instanceof Date) && (s = Xv(a instanceof Date ? a.getTime() : 0, o instanceof Date ? o.getTime() : 0)) : s = Xv(n.getSortValue(a), n.getSortValue(o)) : s = n.compareFn(a, o), s !== 0) return s * n.orderFactor;
		}
		return 0;
	});
	for (let [e, r] of i.entries()) {
		let { subRows: a } = r;
		if (a === void 0) continue;
		let o = ty(a, t, n), s = r.clone();
		s.subRows = o, i[e] = s;
	}
	return i;
}, ny = ({ initialSortKeys: e = [], disableMultiSort: t = !1, isMultiSortEvent: n = Lv, toggleOrder: r, serverSide: i = !1 } = {}) => ({ columnOptions: a, upstream: o }) => {
	let s = Object.entries(a).filter(([, e]) => e.disable === !0).map(([e]) => e), c = ey(e), l = xv(o.rows), u = (e) => {
		let t = C.derived(() => {
			let t = e(), n = c.current;
			return i || n.length === 0 ? t : ty(t, n, a);
		});
		return () => C.get(t);
	}, d = {
		sortKeys: c,
		preSortedRows: l
	}, f = (e) => c.current.find((t) => t.id === e)?.order;
	return {
		pluginState: d,
		deriveRows: u,
		hooks: {
			"thead.tr.th": (e) => {
				let i = s.includes(e.id), a = (a) => {
					e.isData() && (i || c.toggleId(e.id, {
						multiSort: !t && n(a),
						toggleOrder: r
					}));
				}, o = () => {
					e.isData() && (i || c.clearId(e.id));
				};
				return { props: () => ({
					order: f(e.id),
					toggle: a,
					clear: o,
					disabled: i
				}) };
			},
			"tbody.tr.td": (e) => ({ props: () => ({ order: f(e.id) }) })
		}
	};
}, ry = class {
	heightCache = /* @__PURE__ */ new Map();
	estimatedRowHeight;
	totalMeasuredHeight = 0;
	measuredCount = 0;
	constructor(e = 40) {
		this.estimatedRowHeight = e;
	}
	setHeight(e, t) {
		let n = this.heightCache.get(e);
		return n !== t && (n === void 0 ? (this.totalMeasuredHeight += t, this.measuredCount++) : (this.totalMeasuredHeight -= n, this.totalMeasuredHeight += t), this.heightCache.set(e, t), !0);
	}
	getHeight(e) {
		return this.heightCache.get(e) ?? this.getAverageHeight();
	}
	hasMeasurement(e) {
		return this.heightCache.has(e);
	}
	getAverageHeight() {
		return this.measuredCount === 0 ? this.estimatedRowHeight : this.totalMeasuredHeight / this.measuredCount;
	}
	getTotalHeight(e) {
		let t = this.getAverageHeight(), n = 0;
		for (let r of e) n += this.heightCache.get(r) ?? t;
		return n;
	}
	getOffsetForIndex(e, t) {
		let n = this.getAverageHeight(), r = 0;
		for (let i = 0; i < t; i++) {
			let t = e.at(i);
			if (t === void 0) break;
			r += this.heightCache.get(t) ?? n;
		}
		return r;
	}
	bufferRange(e, t, n) {
		return {
			start: Math.max(0, e.start - n),
			end: Math.min(t, e.end + n)
		};
	}
	getViewportRange(e, t, n) {
		let r = this.getAverageHeight(), i = Math.max(0, t), a = i + Math.max(0, n), o = 0, s = 0, c = 0;
		for (let t of e) {
			if (c >= a) break;
			let e = this.heightCache.get(t) ?? r;
			c + e <= i && o++, s++, c += e;
		}
		return {
			start: o,
			end: s
		};
	}
	getSparseMetrics(e, t, n) {
		let r = Math.max(0, e), i = this.getAverageHeight(), a = Math.max(0, t), o = r * i, s = Math.min(o, Math.max(a, n)), c = Math.max(0, o - a), l = Math.max(0, s - a);
		return {
			total: r,
			rowHeight: i,
			viewport: a,
			totalHeight: s,
			scrollableNatural: c,
			scrollableDisplay: l,
			ratio: l > 0 ? c / l : 1
		};
	}
	getSparseLayout(e, t, n, r, i) {
		let { total: a, rowHeight: o, viewport: s, totalHeight: c, scrollableDisplay: l, ratio: u } = this.getSparseMetrics(e, n, i);
		if (a === 0 || o <= 0) return {
			totalHeight: a === 0 ? 0 : Math.max(0, i),
			start: 0,
			end: a,
			viewport: {
				start: 0,
				end: 0
			},
			anchorIndex: 0,
			anchorOffset: 0,
			rowHeight: o,
			ratio: u
		};
		let d = Math.min(Math.max(0, t), l), f = d * u, p = Math.min(a - 1, Math.floor(f / o)), m = Math.max(0, d - (f - p * o)), h = Math.min(r, p, Math.floor(m / o)), g = Math.ceil(Math.max(0, d + s - m) / o), _ = {
			start: p,
			end: Math.min(a, p + g)
		};
		return {
			totalHeight: c,
			start: p - h,
			end: this.bufferRange(_, a, r).end,
			viewport: _,
			anchorIndex: p,
			anchorOffset: m,
			rowHeight: o,
			ratio: u
		};
	}
	getSparseNaturalScrollTop(e, t, n, r) {
		let { scrollableDisplay: i, ratio: a } = this.getSparseMetrics(e, n, r);
		return Math.min(Math.max(0, t), i) * a;
	}
	getSparseScrollTopForOffset(e, t, n, r) {
		let { total: i, rowHeight: a, scrollableNatural: o, scrollableDisplay: s, ratio: c } = this.getSparseMetrics(e, n, r);
		return i === 0 || a <= 0 || o <= 0 ? 0 : Math.min(s, Math.max(0, t) / c);
	}
	getSparseScrollTopForIndex(e, t, n, r) {
		let { rowHeight: i } = this.getSparseMetrics(e, n, r);
		return this.getSparseScrollTopForOffset(e, Math.max(0, t) * i, n, r);
	}
	clear() {
		this.heightCache.clear(), this.totalMeasuredHeight = 0, this.measuredCount = 0;
	}
	remove(e) {
		let t = this.heightCache.get(e);
		t !== void 0 && (this.totalMeasuredHeight -= t, this.measuredCount--, this.heightCache.delete(e));
	}
	get size() {
		return this.measuredCount;
	}
	setEstimatedRowHeight(e) {
		this.estimatedRowHeight = e;
	}
}, iy = (e, t, n, r, i) => {
	switch (e) {
		case "center": return t - (r - n) / 2;
		case "end": return t - r + n;
		case "auto": {
			let e = t + n;
			return t >= i && e <= i + r ? void 0 : t < i ? t : e - r;
		}
		default: return t;
	}
}, ay = {
	estimatedRowHeight: 40,
	bufferSize: 10,
	loadMoreThreshold: 200,
	maxScrollHeight: 16e6
}, oy = (e) => `addVirtualScroll: ${e} must be a number, a getter or a box; Svelte stores are not accepted in v7 — see the migration guide`, sy = (e) => typeof e == "number", cy = (e, t, n) => t === void 0 ? () => n : wv(t, sy, oy(e)), ly = {
	start: 0,
	end: 0
}, uy = ({ onLoadMore: e, hasMore: t, loadMoreThreshold: n = ay.loadMoreThreshold, estimatedRowHeight: r = ay.estimatedRowHeight, bufferSize: i = ay.bufferSize, getRowHeight: a, totalRows: o, dataOffset: s, onRangeChange: c, maxScrollHeight: l = ay.maxScrollHeight } = {}) => {
	let u = new ry(r), d = yv(0), f = yv(0), p = yv(0), m = o !== void 0, h = cy("totalRows", o, 0), g = cy("dataOffset", s, 0), _ = yv(!1), v = Cv(t) ? t : yv(t ?? !1), y = !1, b = null, x = /* @__PURE__ */ new Set(), S = yv(() => []), w = [], T = C.derived(() => {
		let e = S.current(), t = /* @__PURE__ */ new Map(), n = Array(e.length), r = e.length !== w.length;
		for (let [i, { id: a }] of e.entries()) n[i] = a, t.set(a, i), !r && a !== w[i] && (r = !0);
		return r && (w = n), {
			rows: e,
			ids: w,
			index: t
		};
	}), E = C.derived(() => C.get(T).ids), D = () => C.get(E), O = () => (d.current, C.get(E)), k = () => C.get(T).index, A = yv(0), j, M = /* @__PURE__ */ new Map(), ee = !1, N = yv(0), te = null, ne = C.derived(() => {
		let e = f.current + N.current - A.current, t = f.current + p.current - A.current;
		return {
			top: e,
			height: Math.max(0, t - Math.max(0, e))
		};
	}), re = (e) => e.getBoundingClientRect().top + e.clientTop, ie = () => {
		if (b === null || j === void 0) return;
		let e = M.get(j)?.getBoundingClientRect();
		if (e === void 0 || e.height <= 0) return;
		let t = e.top - re(b) + b.scrollTop, n = Math.max(0, t - pe());
		ee = !0, n !== A.current && (A.current = n);
	}, F = (e = !1) => {
		if (te === null || b === null) return;
		let t = Math.max(0, te.getBoundingClientRect().bottom - re(b));
		if (t !== N.current && (N.current = t), ee) return;
		let n = e ? t : Math.max(A.current, t);
		n !== A.current && (A.current = n);
	}, I, ae = (e) => {
		if (c === void 0) return;
		I?.abort();
		let t = new AbortController();
		I = t, queueMicrotask(() => {
			t.signal.aborted || c(e, { signal: t.signal });
		});
	}, oe = ly, se = (e) => {
		(e.start !== oe.start || e.end !== oe.end) && (oe = e, ae(e));
	}, ce = (e) => {
		let t = ly, n = C.derived(() => {
			let n = e();
			return n.start === t.start && n.end === t.end ? t : (t = n, n);
		});
		return () => C.get(n);
	}, { visibleRange: le, renderRange: ue, viewportRange: de, totalHeight: fe, topSpacerHeight: pe, bottomSpacerHeight: me } = m ? (() => {
		let e = C.derived(() => {
			O();
			let e = C.get(ne);
			return u.getSparseLayout(h(), e.top, e.height, i, l);
		}), t = ce(() => ({
			start: C.get(e).start,
			end: C.get(e).end
		})), n = C.derived(() => {
			let e = t(), n = g(), r = n + O().length, i = Math.min(Math.max(e.start, n), r), a = Math.min(e.end, r);
			return a > i ? {
				start: i,
				end: a
			} : {
				start: e.start,
				end: e.start
			};
		}), r = C.derived(() => Math.max(0, C.get(e).anchorOffset + (C.get(n).start - C.get(e).anchorIndex) * C.get(e).rowHeight)), a = C.derived(() => Math.max(0, C.get(e).totalHeight - C.get(r) - (C.get(n).end - C.get(n).start) * C.get(e).rowHeight));
		return {
			visibleRange: t,
			renderRange: () => C.get(n),
			viewportRange: ce(() => C.get(e).viewport),
			totalHeight: () => C.get(e).totalHeight,
			topSpacerHeight: () => C.get(r),
			bottomSpacerHeight: () => C.get(a)
		};
	})() : (() => {
		let e = ce(() => {
			let e = O(), t = C.get(ne);
			return u.getViewportRange(e, t.top, t.height);
		}), t = ce(() => {
			let t = e();
			return u.bufferRange(t, O().length, i);
		}), n = C.derived(() => u.getTotalHeight(O())), r = C.derived(() => u.getOffsetForIndex(O(), t().start)), a = C.derived(() => Math.max(0, C.get(n) - u.getOffsetForIndex(O(), t().end)));
		return {
			visibleRange: t,
			renderRange: t,
			viewportRange: e,
			totalHeight: () => C.get(n),
			topSpacerHeight: () => C.get(r),
			bottomSpacerHeight: () => C.get(a)
		};
	})(), he = m ? h : () => D().length, ge = () => {
		let e = ue();
		return e.end - e.start;
	}, _e = () => {
		if (!e || y || !v.current) return;
		let t = C.get(ne);
		if (fe() - (t.top + t.height) <= n) {
			y = !0, _.current = !0;
			let t = e();
			if (t instanceof Promise) {
				let e = () => {
					y = !1, _.current = !1;
				};
				t.then(e, e);
			} else y = !1, _.current = !1;
		}
	}, ve = (e) => {
		let t = e.target;
		te !== null && (ie(), F()), f.current = t.scrollTop, _e();
	}, ye = (e) => {
		x.add(e), b = e, e.style.overflowAnchor = "none", p.current = e.clientHeight;
		let t = P(() => f.current);
		t > 0 && (e.scrollTop = t, f.current = e.scrollTop);
		let n = new ResizeObserver((e) => {
			ie();
			for (let t of e) p.current = t.contentRect.height;
		});
		n.observe(e), P(() => {
			ie(), F();
		}), e.addEventListener("scroll", ve, { passive: !0 });
		let r = C.effect_root(() => {
			C.user_effect(() => {
				let e = le();
				P(() => se(e));
			});
		});
		return P(_e), { destroy() {
			r(), x.delete(e), e.removeEventListener("scroll", ve), n.disconnect(), b === e && (b = x.values().next().value ?? null, b === null && (I?.abort(), I = void 0));
		} };
	}, be = (e, t = {}) => {
		if (!b) return;
		let { align: n = "start", behavior: r = "auto" } = t, i = D(), a = m ? h() : i.length;
		if (e < 0 || e >= a) return;
		let o = C.get(ne), s = o.height, c = i[e], d = m || c === void 0 ? u.getAverageHeight() : u.getHeight(c), f = iy(n, m ? e * d : u.getOffsetForIndex(i, e), d, s, m ? u.getSparseNaturalScrollTop(h(), o.top, s, l) : o.top);
		if (f === void 0) return;
		let p = m ? u.getSparseScrollTopForOffset(h(), f, s, l) : f;
		b.scrollTo({
			top: Math.max(0, p + A.current - N.current),
			behavior: r
		});
	}, xe = (e) => {
		te = e, P(F);
		let t = new ResizeObserver(() => {
			ie(), F(!0);
		});
		return t.observe(e), { destroy() {
			t.disconnect(), te === e && (te = null, N.current = 0, ee || (A.current = 0));
		} };
	}, Se = (e, t) => {
		if (a) {
			let { index: n, rows: r } = C.get(T), i = n.get(e), o = i === void 0 ? void 0 : r[i];
			if (o?.isData() && o.original) {
				let e = a(o.original);
				e !== t && (t = e);
			}
		}
		u.setHeight(e, t) && (d.current = P(() => d.current) + 1);
	}, Ce = {
		scrollTop: xv(() => f.current),
		viewportHeight: xv(() => p.current),
		visibleRange: xv(le),
		viewportRange: xv(de),
		totalHeight: xv(fe),
		topSpacerHeight: xv(pe),
		bottomSpacerHeight: xv(me),
		isLoading: xv(() => _.current),
		hasMore: xv(() => v.current),
		virtualScroll: ye,
		scrollToIndex: be,
		measureRow: Se,
		measureRowAction: (e, t) => {
			M.set(t, e);
			let n = () => P(() => {
				t === j && ie();
				let n = e.getBoundingClientRect();
				n.height > 0 && Se(t, n.height);
			});
			n();
			let r = new ResizeObserver(() => {
				n();
			});
			return r.observe(e), {
				update(r) {
					M.get(t) === e && M.delete(t), t = r, M.set(t, e), n();
				},
				destroy() {
					r.disconnect(), M.get(t) === e && M.delete(t);
				}
			};
		},
		measureHeaderAction: xe,
		totalRows: xv(he),
		renderedRows: xv(ge),
		dataOffset: xv(g)
	}, we = (e) => {
		let t = C.derived(() => {
			let t = e(), { start: n, end: r } = ue();
			if (!m) {
				let e = t.slice(n, r);
				return j = e[0]?.id, e;
			}
			let i = g(), a = Math.min(t.length, Math.max(0, n - i)), o = Math.min(t.length, Math.max(a, r - i)), s = t.slice(a, o);
			return j = s[0]?.id, s;
		});
		return () => C.get(t);
	}, Te = C.derived(() => {
		let e = m ? g() : 0, t = /* @__PURE__ */ new Map();
		for (let [n, r] of k()) t.set(n, {
			virtualIndex: r + e,
			isVirtual: !0
		});
		return t;
	}), Ee = {
		virtualIndex: 0,
		isVirtual: !0
	}, De = { "tbody.tr": (e) => ({ props: () => C.get(Te).get(e.id) ?? Ee }) }, Oe, ke = (e) => {
		Oe !== void 0 && Oe !== e && console.warn("The same `addVirtualScroll()` result is driving more than one table. Scroll position and measured row heights are shared between them. Call `addVirtualScroll()` once per table."), Oe = e;
	}, Ae = {
		pluginState: Ce,
		derivePageRows: we,
		hooks: De
	};
	return ({ tableState: e, upstream: t }) => (ke(e.data), P(() => {
		S.current = t.pageRows;
	}), Ae);
}, dy = [
	{
		id: "select",
		label: "选择",
		initialWidth: 46,
		minWidth: 46,
		maxWidth: 46,
		hideable: !1,
		fixedWidth: !0
	},
	{
		id: "index",
		label: "#",
		initialWidth: 52,
		minWidth: 44,
		maxWidth: 96,
		hideable: !0
	},
	{
		id: "cover",
		label: "封面",
		initialWidth: 62,
		minWidth: 52,
		maxWidth: 96,
		hideable: !0
	},
	{
		id: "title",
		label: "标题",
		initialWidth: 320,
		minWidth: 160,
		maxWidth: 720,
		hideable: !1,
		flexible: !0
	},
	{
		id: "album",
		label: "专辑",
		initialWidth: 220,
		minWidth: 96,
		maxWidth: 480,
		hideable: !0,
		flexible: !0
	},
	{
		id: "artist",
		label: "歌手",
		initialWidth: 200,
		minWidth: 96,
		maxWidth: 480,
		hideable: !0,
		flexible: !0
	},
	{
		id: "duration",
		label: "时长",
		initialWidth: 84,
		minWidth: 64,
		maxWidth: 140,
		hideable: !0
	}
], Y = Object.fromEntries(dy.map((e) => [e.id, e])), fy = dy.filter((e) => e.id !== "select").map((e) => e.id), py = dy.map((e) => e.id), my = 26, hy = 14;
function gy(e, t) {
	let n = Y[e];
	return !n || !Number.isFinite(t) ? Math.round(t) || 120 : Math.round(Math.min(n.maxWidth, Math.max(n.minWidth, t)));
}
function _y(e, t, n) {
	let r = 0;
	for (let e of t) {
		if (!e) continue;
		let t = n(e);
		t > r && (r = t);
	}
	return gy(e, r + my + hy);
}
function vy(e, t) {
	let n = Y[e]?.label ?? "";
	switch (e) {
		case "index": return [n, String(t.length)];
		case "cover": return [n];
		case "title": return [n, ...t.map((e) => e.title)];
		case "album": return [n, ...t.map((e) => e.album || "—")];
		case "artist": return [n, ...t.map((e) => e.artist)];
		case "duration": return [n, "00:00:00"];
		default: return [];
	}
}
function yy(e, t, n) {
	let r = [...e], i = r.indexOf(t), a = r.indexOf(n);
	if (i < 0 || a < 0 || i === a || t === "select" || n === "select") return r;
	let [o] = r.splice(i, 1), s = r.indexOf(n);
	return r.splice(i < a ? s + 1 : s, 0, o), r;
}
function by(e) {
	if (!Number.isFinite(e) || e <= 0) return "--:--";
	let t = Math.round(e), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = String(t % 60).padStart(2, "0");
	return n > 0 ? `${n}:${String(r).padStart(2, "0")}:${i}` : `${r}:${i}`;
}
// src/playlist-actions.ts
function xy(e) {
	return e.selectionMode ? { ids: [] } : { ids: [e.targetId] };
}
function Sy(e, t, n) {
	if (!t) return [n];
	let r = e.indexOf(t), i = e.indexOf(n);
	if (r < 0 || i < 0) return [n];
	let [a, o] = r <= i ? [r, i] : [i, r];
	return e.slice(a, o + 1);
}
function Cy(e) {
	return Object.fromEntries([...new Set(e)].map((e) => [e, !0]));
}
// src/search-tracks.ts
var wy = [
	"title",
	"artist",
	"album",
	"name"
], Ty = "\n";
function Ey(e) {
	return typeof e == "string" ? e.normalize("NFKC").toLocaleLowerCase("zh-CN") : "";
}
function Dy(e) {
	if (typeof e != "string") return [];
	let t = Ey(e).trim();
	return t ? t.split(/\s+/).filter(Boolean) : [];
}
function Oy(e) {
	return Dy(e).length > 0;
}
function ky(e) {
	let t = "";
	for (let n of wy) {
		let r = Ey(e[n]);
		r && (t = t ? `${t}${Ty}${r}` : r);
	}
	return t;
}
function Ay(e, t) {
	let n = Dy(t);
	if (!n.length) return e.map((e, t) => ({
		track: e,
		index: t
	}));
	let r = [];
	return e.forEach((e, t) => {
		let i = ky(e);
		i && n.every((e) => i.includes(e)) && r.push({
			track: e,
			index: t
		});
	}), r;
}
function jy(e, t) {
	return Ay(e, t).map(({ track: e }) => e);
}
// src/PlaylistView.svelte
var My = C.from_html("<span class=\"playlist-summary svelte-1t6m8qs\" aria-live=\"polite\"> </span>"), Ny = C.from_html("<span class=\"selection-summary svelte-1t6m8qs\" aria-live=\"polite\"> </span>"), Py = C.from_html("<svg viewBox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M19,19H5V5H19V19M17.99,9L16.58,7.58L10.5,13.67L7.42,10.59L6,12L10.5,16.5L17.99,9Z\"></path></svg> <span>多选</span>", 1), Fy = C.from_html("<p class=\"action-notice svelte-1t6m8qs\" data-testid=\"playlist-action-notice\" role=\"status\" aria-live=\"polite\"> </p>"), Iy = C.from_html("<span class=\"check-dash svelte-1t6m8qs\"></span>"), Ly = C.from_svg("<svg viewBox=\"0 0 24 24\" width=\"12\" height=\"12\" fill=\"currentColor\"><path d=\"M9,16.17L4.83,12l-1.42,1.41L9,19L21,7l-1.41,-1.41z\"></path></svg>"), Ry = C.from_html("<span class=\"check-box svelte-1t6m8qs\" aria-hidden=\"true\"><!></span>"), zy = C.from_html("<span class=\"sort-arrow svelte-1t6m8qs\" aria-hidden=\"true\"> </span>"), By = C.from_html("<button type=\"button\" class=\"th-sort svelte-1t6m8qs\"><span class=\"th-label svelte-1t6m8qs\"> </span> <!></button>"), Vy = C.from_html("<th><!> <span class=\"col-resize svelte-1t6m8qs\" role=\"separator\" aria-orientation=\"vertical\"></span></th>"), Hy = C.from_html("<tr></tr>"), Uy = C.from_html("<thead></thead>"), Wy = C.from_html("<span class=\"menu-check\"><!></span> <span> </span>", 1), Gy = C.from_html("<!> <!>", 1), Ky = C.from_html("<!> <!> <!> <!>", 1), qy = C.from_html("<tr class=\"spacer-row svelte-1t6m8qs\" aria-hidden=\"true\"><td class=\"svelte-1t6m8qs\"></td></tr>"), Jy = C.from_html("<img class=\"cover size-9 rounded-lg object-cover shadow-[inset_0_1px_rgb(255_255_255/0.18)]\" loading=\"lazy\" decoding=\"async\"/>"), Yy = C.from_html("<span class=\"cover inline-grid size-9 place-items-center rounded-lg text-white/92 shadow-[inset_0_1px_rgb(255_255_255/0.18)] svelte-1t6m8qs\" aria-hidden=\"true\"><!></span>"), Xy = C.from_html("<span> </span>"), Zy = C.from_html("<span class=\"cell-muted svelte-1t6m8qs\"> </span>"), Qy = C.from_html("<span class=\"cell-duration svelte-1t6m8qs\"> </span>"), $y = C.from_html("<td><!></td>"), eb = C.from_html("<tr class=\"empty-row svelte-1t6m8qs\"><td class=\"svelte-1t6m8qs\"><!></td></tr>"), tb = C.from_html("<tbody><!><!><!><!></tbody>"), nb = C.from_html("<p class=\"track-delete-name\"> </p>"), rb = C.from_html("<!> <!> <!> <div class=\"track-delete-actions\"><!> <button type=\"button\" class=\"track-delete-confirm\"> </button></div>", 1), ib = C.from_html("<div class=\"playlist-view flex min-h-0 flex-1 flex-col gap-2\" data-testid=\"playlist-view\"><div class=\"playlist-toolbar svelte-1t6m8qs\"><!> <div class=\"toolbar-actions svelte-1t6m8qs\"><!> <!></div></div> <!> <div class=\"library table-wrap playlist-scroll min-h-0 flex-1 svelte-1t6m8qs\" data-testid=\"playlist-scroll\"><table><!><!></table></div></div> <!>", 1), ab = {
	hash: "svelte-1t6m8qs",
	code: ".playlist-toolbar.svelte-1t6m8qs {display:flex;flex:none;align-items:center;justify-content:space-between;gap:0.75rem;min-height:1.9rem;}.playlist-summary.svelte-1t6m8qs,\n  .selection-summary.svelte-1t6m8qs {color:var(--muted);font-size:0.73rem;font-variant-numeric:tabular-nums;}.toolbar-actions.svelte-1t6m8qs {display:flex;align-items:center;gap:0.6rem;margin-left:auto;}.action-notice.svelte-1t6m8qs {margin:0;padding:0.45rem 0.7rem;border:1px solid light-dark(var(--color-surface-200), var(--color-surface-700));border-radius:0.6rem;font-size:0.74rem;line-height:1.5;}.action-notice[data-tone='success'].svelte-1t6m8qs {border-color:color-mix(in srgb, var(--color-primary-500) 38%, transparent);background:color-mix(in srgb, var(--color-primary-500) 10%, transparent);color:light-dark(var(--color-primary-700), var(--color-primary-300));}.action-notice[data-tone='info'].svelte-1t6m8qs {background:light-dark(var(--color-surface-100), var(--color-surface-800));color:var(--muted);}.action-notice[data-tone='error'].svelte-1t6m8qs {border-color:color-mix(in srgb, var(--color-error-500) 42%, transparent);background:color-mix(in srgb, var(--color-error-500) 10%, transparent);color:light-dark(var(--color-error-700), var(--color-error-300));}\n\n  /* Classes handed to Bits UI components live outside this component's scope. */.playlist-toolbar.svelte-1t6m8qs .select-toggle {display:inline-flex;align-items:center;gap:0.35rem;min-height:1.9rem;padding:0 0.7rem;border:1px solid light-dark(var(--color-surface-200), var(--color-surface-700));border-radius:9999px;background:transparent;color:var(--muted);font-size:0.74rem;font-weight:650;white-space:nowrap;cursor:pointer;transition:color 150ms ease,\n      border-color 150ms ease,\n      background-color 150ms ease;}.playlist-toolbar.svelte-1t6m8qs .select-toggle:hover {color:light-dark(var(--color-surface-950), var(--color-surface-50));border-color:color-mix(in srgb, var(--color-primary-500) 40%, transparent);}.playlist-toolbar.svelte-1t6m8qs .select-toggle[data-state='on'] {border-color:color-mix(in srgb, var(--color-primary-500) 58%, transparent);background:color-mix(in srgb, var(--color-primary-500) 14%, transparent);color:light-dark(var(--color-primary-600), var(--color-primary-400));}.playlist-toolbar.svelte-1t6m8qs .select-toggle:focus-visible,\n  .playlist-table.svelte-1t6m8qs .row-check:focus-visible {outline:2px solid var(--color-primary-500);outline-offset:2px;}.playlist-scroll.svelte-1t6m8qs {position:relative;min-height:0;overflow:auto;overscroll-behavior:contain;}.playlist-table.svelte-1t6m8qs {table-layout:fixed;border-collapse:separate;border-spacing:0;}.playlist-table.svelte-1t6m8qs th:where(.svelte-1t6m8qs) {position:sticky;top:0;z-index:3;height:2.5rem;padding:0 0.75rem;border-bottom:1px solid light-dark(var(--color-surface-200), var(--color-surface-800));background:light-dark(var(--color-surface-100), var(--color-surface-900));color:var(--muted);font-size:0.71rem;font-weight:700;letter-spacing:0.02em;text-align:left;white-space:nowrap;user-select:none;}.playlist-th.drop-target.svelte-1t6m8qs {box-shadow:inset 2px 0 0 var(--color-primary-500);}.th-sort.svelte-1t6m8qs {display:inline-flex;align-items:center;gap:0.3rem;max-width:100%;padding:0;border:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;cursor:pointer;}.th-sort.svelte-1t6m8qs:disabled {cursor:default;}.th-sort.svelte-1t6m8qs:not(:disabled):hover .th-label:where(.svelte-1t6m8qs) {color:light-dark(var(--color-surface-900), var(--color-surface-100));}.th-sort.svelte-1t6m8qs:focus-visible {outline:2px solid var(--color-primary-500);outline-offset:2px;}.playlist-th.sorted.svelte-1t6m8qs .th-label:where(.svelte-1t6m8qs) {color:light-dark(var(--color-primary-700), var(--color-primary-300));}.sort-arrow.svelte-1t6m8qs {flex:none;font-size:0.55rem;line-height:1;color:var(--color-primary-500);}.playlist-td.svelte-1t6m8qs {height:48px;padding:0 0.75rem;overflow:hidden;vertical-align:middle;white-space:nowrap;}.playlist-table.svelte-1t6m8qs .col-select:where(.svelte-1t6m8qs) {padding:0;}.playlist-table.svelte-1t6m8qs .col-select:where(.svelte-1t6m8qs),\n  .playlist-table.svelte-1t6m8qs .col-index:where(.svelte-1t6m8qs),\n  .playlist-table.svelte-1t6m8qs .col-cover:where(.svelte-1t6m8qs) {text-align:center;}.col-index.svelte-1t6m8qs {color:var(--muted);font-size:0.78rem;font-variant-numeric:tabular-nums;}.cell-title.svelte-1t6m8qs {display:block;overflow:hidden;color:light-dark(var(--color-surface-950), var(--color-surface-50));font-size:0.82rem;font-weight:650;text-overflow:ellipsis;white-space:nowrap;}.cell-title.current.svelte-1t6m8qs {color:light-dark(var(--color-primary-600), var(--color-primary-400));font-weight:700;}.cell-muted.svelte-1t6m8qs {display:block;overflow:hidden;color:var(--muted);font-size:0.74rem;text-overflow:ellipsis;white-space:nowrap;}.cell-duration.svelte-1t6m8qs {color:var(--muted);font-size:0.74rem;font-variant-numeric:tabular-nums;}.cover[data-tone='0'].svelte-1t6m8qs {background-image:linear-gradient(135deg, var(--color-primary-400), var(--color-primary-700));}.cover[data-tone='1'].svelte-1t6m8qs {background-image:linear-gradient(135deg, var(--color-secondary-400), var(--color-secondary-700));}.cover[data-tone='2'].svelte-1t6m8qs {background-image:linear-gradient(135deg, var(--color-tertiary-400), var(--color-tertiary-700));}.data-row.svelte-1t6m8qs {transition:background-color 150ms ease;}.data-row.striped.svelte-1t6m8qs {background-color:color-mix(in srgb, var(--color-surface-500, #64748b) 5%, transparent);}.data-row.svelte-1t6m8qs:hover {background-color:color-mix(in srgb, var(--color-primary-500) 8%, transparent);}.data-row.selected.svelte-1t6m8qs {background-color:color-mix(in srgb, var(--color-primary-500) 6%, transparent);}.data-row.current.svelte-1t6m8qs {background-color:color-mix(in srgb, var(--color-primary-500) 12%, transparent);}.data-row.current.svelte-1t6m8qs:hover {background-color:color-mix(in srgb, var(--color-primary-500) 18%, transparent);}.spacer-row.svelte-1t6m8qs td:where(.svelte-1t6m8qs) {padding:0;border:0;}.empty-row.svelte-1t6m8qs td:where(.svelte-1t6m8qs) {height:12rem;color:var(--muted);font-size:0.82rem;text-align:center;}.playlist-table.svelte-1t6m8qs .row-check {display:inline-flex;align-items:center;justify-content:center;padding:0;border:0;background:none;color:var(--color-primary-contrast-500);cursor:pointer;}.check-box.svelte-1t6m8qs {display:inline-grid;place-items:center;width:1rem;height:1rem;border:1.5px solid color-mix(in srgb, var(--muted) 55%, transparent);border-radius:0.3rem;transition:background-color 140ms ease,\n      border-color 140ms ease;}.check-box[data-state='checked'].svelte-1t6m8qs,\n  .check-box[data-state='indeterminate'].svelte-1t6m8qs {border-color:var(--color-primary-500);background:var(--color-primary-500);}.check-dash.svelte-1t6m8qs {width:0.55rem;height:2px;border-radius:9999px;background:currentColor;}.col-resize.svelte-1t6m8qs {position:absolute;top:0;right:0;width:0.6rem;height:100%;cursor:col-resize;touch-action:none;}.col-resize.svelte-1t6m8qs::after {position:absolute;top:22%;right:0.22rem;bottom:22%;width:1px;background:color-mix(in srgb, var(--muted) 50%, transparent);content:'';opacity:0;transition:opacity 120ms ease;}.playlist-th.svelte-1t6m8qs:hover .col-resize:where(.svelte-1t6m8qs)::after,\n  .col-resize.svelte-1t6m8qs:hover::after {opacity:1;}.playlist-menu {z-index:60;min-width:11.5rem;padding:0.35rem;border:1px solid light-dark(var(--color-surface-200), var(--color-surface-700));border-radius:0.7rem;background:light-dark(var(--color-surface-50), var(--color-surface-900));box-shadow:0 20px 42px -24px rgb(0 0 0 / 0.6);color:light-dark(var(--color-surface-950), var(--color-surface-50));}.playlist-menu .menu-heading {padding:0.3rem 0.5rem;color:var(--muted);font-size:0.68rem;font-weight:700;letter-spacing:0.08em;}.playlist-menu .menu-item {display:flex;align-items:center;gap:0.45rem;padding:0.4rem 0.5rem;border-radius:0.45rem;font-size:0.78rem;cursor:pointer;outline:none;user-select:none;}.playlist-menu .menu-item[data-highlighted],\n  .playlist-menu .menu-item:hover {background:color-mix(in srgb, var(--color-primary-500) 13%, transparent);}.playlist-menu .menu-item[data-disabled] {opacity:0.45;pointer-events:none;}.playlist-menu .menu-check {display:inline-grid;place-items:center;width:0.95rem;height:0.95rem;color:light-dark(var(--color-primary-600), var(--color-primary-400));}.playlist-menu .menu-separator {height:1px;margin:0.3rem 0.25rem;background:light-dark(var(--color-surface-200), var(--color-surface-700));}.playlist-menu .danger-item {color:light-dark(var(--color-error-600), var(--color-error-400));}.track-delete-overlay {position:fixed;inset:0;z-index:70;background:rgb(0 0 0 / 0.55);backdrop-filter:blur(2px);}.track-delete-panel {position:fixed;inset:0;z-index:71;display:flex;flex-direction:column;gap:0.75rem;width:min(26rem, calc(100vw - 2rem));height:fit-content;margin:auto;padding:1.1rem 1.2rem;border:1px solid light-dark(var(--color-surface-200), var(--color-surface-700));border-radius:1rem;background:light-dark(var(--color-surface-50), var(--color-surface-900));box-shadow:0 28px 64px -24px rgb(0 0 0 / 0.5);color:light-dark(var(--color-surface-950), var(--color-surface-50));outline:none;}.track-delete-title {margin:0;font-size:1rem;font-weight:750;}.track-delete-description {margin:0;color:var(--muted);font-size:0.8rem;line-height:1.6;}.track-delete-name {margin:0;padding:0.45rem 0.6rem;border-radius:0.5rem;background:light-dark(var(--color-surface-100), var(--color-surface-800));color:light-dark(var(--color-surface-800), var(--color-surface-100));font-size:0.78rem;line-height:1.5;}.track-delete-actions {display:flex;justify-content:flex-end;gap:0.5rem;}.track-delete-cancel,\n  .track-delete-confirm {min-height:2rem;padding:0 0.8rem;border-radius:0.55rem;font-size:0.78rem;font-weight:650;cursor:pointer;}.track-delete-cancel {border:1px solid light-dark(var(--color-surface-300), var(--color-surface-700));background:transparent;color:light-dark(var(--color-surface-800), var(--color-surface-100));}.track-delete-cancel:hover:not(:disabled) {border-color:var(--color-primary-500);}.track-delete-confirm {border:0;background:var(--color-error-500);color:white;}.track-delete-confirm:hover:not(:disabled) {background:var(--color-error-600);}.track-delete-cancel:disabled,\n  .track-delete-confirm:disabled {cursor:not-allowed;opacity:0.6;}.track-delete-cancel:focus-visible,\n  .track-delete-confirm:focus-visible {outline:2px solid var(--color-primary-500);outline-offset:2px;}\n\n  @media (prefers-reduced-motion: reduce) {.data-row.svelte-1t6m8qs,\n    .select-toggle.svelte-1t6m8qs,\n    .check-box.svelte-1t6m8qs,\n    .col-resize.svelte-1t6m8qs::after {transition:none;}\n  }"
};
function ob(e, t) {
	C.push(t, !0), C.append_styles(e, ab);
	let n = C.prop(t, "searchQuery", 3, ""), r = C.prop(t, "canManageFiles", 3, !1), i = "select", a = typeof window > "u" ? null : window.matchMedia("(max-width: 640px)"), o = C.state(null), s = C.state(!1), c = C.state(null), l = C.state(null), u = C.state(null), d = C.state(null), f = C.state(!1), p = C.state(C.proxy([])), m = C.state(null), h = C.state(null), g = C.state(!1), _ = C.state(!1), v = C.derived(() => jy(t.tracks, n())), y = C.derived(() => t.tracks[t.current]?.id ?? null), b = C.derived(() => new Map(t.tracks.map((e, t) => [e.id, t]))), x = C.derived(() => new Map(t.tracks.map((e) => [e.id, e]))), S = C.derived(() => r() && C.get(p).length === 1 && !!C.get(p)[0]?.file), w = C.derived(() => r() && C.get(p).length > 0 && C.get(p).every((e) => !!e.file));
	function T(e) {
		let t = Y[e];
		return {
			initialWidth: t.initialWidth,
			minWidth: t.minWidth,
			maxWidth: t.maxWidth,
			disable: t.fixedWidth === !0
		};
	}
	let E = Fv(() => C.get(v), {
		select: Yv(),
		sort: ny({ disableMultiSort: !0 }),
		order: Iv({ initialColumnIdOrder: [...py] }),
		hide: Rv({ initialHiddenColumnIds: a?.matches ? [i, "cover"] : [i] }),
		virtualScroll: uy({
			estimatedRowHeight: 48,
			bufferSize: 8
		}),
		resize: Wv()
	}), D = E.createColumns([
		E.display({
			id: i,
			header: "",
			cell: () => "",
			plugins: { resize: T(i) }
		}),
		E.column({
			id: "index",
			header: "#",
			accessor: (e) => e.id,
			plugins: {
				resize: T("index"),
				sort: { disable: !0 }
			}
		}),
		E.column({
			id: "cover",
			header: "封面",
			accessor: (e) => e.cover ?? "",
			plugins: {
				resize: T("cover"),
				sort: { disable: !0 }
			}
		}),
		E.column({
			accessor: "title",
			header: "标题",
			plugins: { resize: T("title") }
		}),
		E.column({
			accessor: "album",
			header: "专辑",
			plugins: { resize: T("album") }
		}),
		E.column({
			accessor: "artist",
			header: "歌手",
			plugins: { resize: T("artist") }
		}),
		E.column({
			accessor: "duration",
			header: "时长",
			plugins: { resize: T("duration") }
		})
	]), O = E.createViewModel(D, { rowDataId: (e) => e.id }), k = O.pluginStates, A = k.select, { columnIdOrder: j } = k.order, { hiddenColumnIds: M } = k.hide, { columnWidths: ee } = k.resize, { virtualScroll: N, topSpacerHeight: te, bottomSpacerHeight: ne, measureRowAction: re, measureHeaderAction: ie } = k.virtualScroll, I = C.derived(() => Object.keys(A.selectedDataIds.current).length), ae = C.derived(() => Math.max(1, O.current.visibleColumns.length)), oe = C.derived(() => {
		let e = 0;
		for (let t of O.current.visibleColumns) {
			let n = t.id;
			e += ee.current[n] ?? Y[n]?.initialWidth ?? 120;
		}
		return Math.round(e);
	});
	C.user_effect(() => {
		let e = Object.keys(A.selectedDataIds.current);
		t.onSelectionChange?.(e);
	}), C.user_effect(() => {
		if (!a) return;
		let e = (e) => {
			P(() => {
				let t = M.current, n = e ? t.includes("cover") ? t : [...t, "cover"] : t.filter((e) => e !== "cover");
				n !== t && (M.current = n);
			});
		};
		e(a.matches);
		let t = (t) => e(t.matches);
		return a.addEventListener("change", t), () => a.removeEventListener("change", t);
	});
	function se(e) {
		e === void 0 || e < 0 || t.onPlay(e);
	}
	function ce(e) {
		if (e === C.get(s)) return;
		C.set(s, e, !0);
		let t = M.current;
		M.current = e ? t.filter((e) => e !== i) : [...t, i], e || (A.selectedDataIds.clear(), C.set(c, null), C.set(p, [], !0)), requestAnimationFrame(() => Se({ shrink: !0 }));
	}
	function le() {
		return O.current.rows.map((e) => e.original.id);
	}
	function ue(e) {
		A.selectedDataIds.current = Cy(e);
	}
	function de(e) {
		ue(Sy(le(), C.get(c), e));
	}
	function fe(e) {
		C.set(f, e.shiftKey, !0), e.stopPropagation();
	}
	function pe(e, t) {
		let n = C.get(f);
		if (C.set(f, !1), n && C.get(c)) {
			de(e);
			return;
		}
		let r = { ...A.selectedDataIds.current };
		t ? r[e] = !0 : delete r[e], A.selectedDataIds.current = r, C.set(c, e, !0);
	}
	function me(e, t) {
		C.get(s) && e.shiftKey && (e.preventDefault(), de(t));
	}
	function he(e, t) {
		let n = xy({
			selectionMode: C.get(s),
			targetId: t.id
		});
		n.ids.length ? (C.set(p, n.ids.map((e) => C.get(x).get(e)).filter((e) => !!e), !0), C.set(m, null)) : e.preventDefault();
	}
	async function ge() {
		let e = C.get(p).map((e) => e.id);
		if (e.length) try {
			await t.onAddToQueue?.(e), C.set(m, {
				tone: "success",
				text: `已将 ${e.length} 首歌曲插入播放队列，下一首播放。`
			}, !0);
		} catch (e) {
			C.set(m, {
				tone: "error",
				text: `添加到播放队列失败：${be(e)}`
			}, !0);
		}
	}
	async function _e() {
		let e = C.get(p)[0];
		if (e && C.get(p).length === 1) try {
			await t.onOpenFolder?.(e.id), C.set(m, {
				tone: "info",
				text: `已在文件管理器中定位「${e.title}」。`
			}, !0);
		} catch (e) {
			C.set(m, {
				tone: "error",
				text: `打开文件夹失败：${be(e)}`
			}, !0);
		}
	}
	function ve() {
		C.get(w) && (C.set(h, [...C.get(p)], !0), C.set(g, !0));
	}
	async function ye() {
		if (!C.get(h)?.length || C.get(_)) return;
		C.set(_, !0);
		let e = C.get(h);
		try {
			let n = await t.onDeleteTracks?.(e.map((e) => e.id));
			if (n) {
				let e = new Set(n.removedIds);
				if (e.size) {
					let t = { ...A.selectedDataIds.current };
					for (let n of e) delete t[n];
					A.selectedDataIds.current = t, C.get(c) && e.has(C.get(c)) && C.set(c, null);
				}
				if (!n.failures.length) C.set(m, {
					tone: "success",
					text: `已将 ${n.removedIds.length} 个文件移到系统回收站${n.missingCount ? `（其中 ${n.missingCount} 个已不存在）` : ""}。`
				}, !0);
				else {
					let e = n.failures[0];
					C.set(m, {
						tone: "error",
						text: `已删除 ${n.removedIds.length} 个文件，${n.failures.length} 个失败：${e.message}${n.failures.length > 1 ? "…" : ""}`
					}, !0);
				}
			}
		} catch (e) {
			C.set(m, {
				tone: "error",
				text: `删除失败：${be(e)}`
			}, !0);
		} finally {
			C.set(_, !1), C.set(g, !1), C.set(h, null);
		}
	}
	function be(e) {
		return e instanceof Error && e.message ? e.message : "未知错误";
	}
	function xe(e, t) {
		Y[e]?.hideable && (!t && O.current.visibleColumns.length <= 1 || (M.current = t ? M.current.filter((t) => t !== e) : [...M.current, e], requestAnimationFrame(() => Se({ shrink: !0 }))));
	}
	function Se({ shrink: e }) {
		let t = C.get(o);
		if (!t) return;
		let n = t.clientWidth;
		if (n <= 0) return;
		let r = O.current.visibleColumns.map((e) => e.id), i = { ...ee.current }, a = () => r.reduce((e, t) => e + (i[t] ?? 0), 0), s = a(), c = n - s;
		if (Math.abs(c) < 2) return;
		let l = r.filter((e) => Y[e]?.flexible), u = c > 0;
		if (u || e) {
			for (let e = 0; e < 3 && Math.abs(c) >= 2; e += 1) {
				let e = l.filter((e) => u ? i[e] < Y[e].maxWidth - 1 : i[e] > Y[e].minWidth);
				if (!e.length) break;
				let t = e.reduce((e, t) => e + i[t], 0) || e.length, n = 0;
				for (let r of e) {
					let e = Y[r], a = Math.floor(c * Math.max(1, i[r]) / t), o = u ? Math.min(e.maxWidth, i[r] + a) : Math.max(e.minWidth, i[r] + a);
					n += o - i[r], i[r] = o;
				}
				if (n === 0) break;
				c -= n;
			}
			a() !== s && (ee.current = i);
		}
	}
	C.user_effect(() => {
		let e = C.get(o);
		if (!e) return;
		let t = new ResizeObserver(() => Se({ shrink: !0 }));
		t.observe(e);
		let n = requestAnimationFrame(() => Se({ shrink: !0 }));
		return () => {
			cancelAnimationFrame(n), t.disconnect();
		};
	});
	let Ce = null;
	function we(e, t) {
		return e ? (Ce ??= document.createElement("canvas").getContext("2d"), Ce ? (Ce.font = t, Ce.measureText(e).width) : e.length * 8) : 0;
	}
	function Te(e) {
		let t = C.get(o)?.querySelector(`td[data-col-id="${e}"]`);
		if (!t) return "600 13px system-ui, sans-serif";
		let n = getComputedStyle(t);
		return `${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`;
	}
	function Ee(e) {
		if (!e.length) return;
		let n = { ...ee.current }, r = !1;
		for (let i of e) {
			if (Y[i]?.fixedWidth) continue;
			let e = Te(i);
			n[i] = _y(i, vy(i, t.tracks), (t) => we(t, e)), r = !0;
		}
		r && (ee.current = n);
	}
	function De() {
		Ee(O.current.visibleColumns.map((e) => e.id).filter((e) => !Y[e]?.fixedWidth));
	}
	function Oe(e) {
		let t = e.target, n = t?.closest("th[data-col-id]");
		C.set(l, n?.dataset.colId ?? null, !0), n || t?.closest("tr[data-row-id]") || e.preventDefault();
	}
	function ke(e, t) {
		t !== i && (C.set(u, t, !0), e.dataTransfer && (e.dataTransfer.effectAllowed = "move", e.dataTransfer.setData("text/plain", t)));
	}
	function Ae(e, t) {
		C.get(u) && C.get(u) !== t && t !== i && (e.preventDefault(), e.dataTransfer && (e.dataTransfer.dropEffect = "move"), C.set(d, t, !0));
	}
	function je(e, t) {
		let n = C.get(u);
		C.set(u, null), C.set(d, null), n && n !== t && (e.preventDefault(), j.current = yy(j.current, n, t));
	}
	function Me() {
		C.set(u, null), C.set(d, null);
	}
	var Ne = ib(), Pe = C.first_child(Ne), Fe = C.child(Pe), Ie = C.child(Fe), Le = (e) => {
		var n = My(), r = C.only_child(n);
		C.template_effect(() => C.set_text(r, `匹配 ${C.get(v).length ?? ""} / ${t.tracks.length ?? ""} 首`)), C.append(e, n);
	}, Re = C.derived(() => Oy(n()));
	C.if(Ie, (e) => {
		C.get(Re) && e(Le);
	});
	var ze = C.sibling(Ie, 2), Be = C.child(ze), Ve = (e) => {
		var t = Ny(), n = C.only_child(t);
		C.template_effect(() => C.set_text(n, `已选 ${C.get(I) ?? ""} 首`)), C.append(e, t);
	};
	C.if(Be, (e) => {
		C.get(s) && e(Ve);
	});
	var He = C.sibling(Be, 2);
	C.component(He, () => Pg, (e, t) => {
		t(e, {
			class: "select-toggle",
			get pressed() {
				return C.get(s);
			},
			onPressedChange: ce,
			"aria-label": "多选模式",
			title: "多选模式",
			children: (e, t) => {
				var n = Py();
				C.next(2), C.append(e, n);
			},
			$$slots: { default: !0 }
		});
	}), C.reset(ze), C.reset(Fe);
	var Ue = C.sibling(Fe, 2), We = (e) => {
		var t = Fy(), n = C.only_child(t, !0);
		C.template_effect(() => {
			C.set_attribute(t, "data-tone", C.get(m).tone), C.set_text(n, C.get(m).text);
		}), C.append(e, t);
	};
	C.if(Ue, (e) => {
		C.get(m) && e(We);
	});
	var Ge = C.sibling(Ue, 2), Ke = C.child(Ge);
	C.attribute_effect(Ke, () => ({
		class: "table playlist-table",
		"data-testid": "playlist-table",
		...O.current.tableAttrs,
		[C.STYLE]: { width: `${C.get(oe) ?? ""}px` }
	}), void 0, void 0, void 0, "svelte-1t6m8qs");
	var qe = C.child(Ke);
	C.component(qe, () => Gm, (e, t) => {
		t(e, {
			children: (e, t) => {
				var n = Gy(), r = C.first_child(n);
				{
					let e = (e, t) => {
						let n = () => (t?.()).props;
						var r = Uy();
						C.attribute_effect(r, () => ({ ...n() }), void 0, void 0, void 0, "svelte-1t6m8qs"), C.each(r, 21, () => O.current.headerRows, (e) => e.id, (e, t) => {
							var n = Hy();
							C.attribute_effect(n, () => ({ ...C.get(t).current.attrs }), void 0, void 0, void 0, "svelte-1t6m8qs"), C.each(n, 21, () => C.get(t).cells, (e) => e.id, (e, t) => {
								let n = C.derived(() => C.get(t).id), r = C.derived(() => C.get(t).current.props.sort.order);
								var a = Vy(), o = (e) => ke(e, C.get(t).id), s = (e) => Ae(e, C.get(t).id), c = () => C.get(d) === C.get(t).id ? C.set(d, null) : null, l = (e) => je(e, C.get(t).id);
								C.attribute_effect(a, () => ({
									...C.get(t).current.attrs,
									class: [
										"playlist-th",
										`col-${C.get(n)}`,
										{
											"drop-target": C.get(d) === C.get(t).id,
											sorted: !!C.get(r)
										}
									],
									"aria-sort": C.get(r) === "asc" ? "ascending" : C.get(r) === "desc" ? "descending" : void 0,
									"data-col-id": C.get(t).id,
									"data-testid": `column-${C.get(t).id}`,
									draggable: C.get(n) !== i,
									ondragstart: o,
									ondragover: s,
									ondragleave: c,
									ondrop: l,
									ondragend: Me
								}), void 0, void 0, void 0, "svelte-1t6m8qs");
								var u = C.child(a), f = (e) => {
									var t = C.comment(), n = C.first_child(t);
									{
										let e = (e, t) => {
											let n = () => (t?.()).checked, r = () => (t?.()).indeterminate;
											var i = Ry(), a = C.child(i), o = (e) => {
												var t = Iy();
												C.append(e, t);
											}, s = (e) => {
												var t = Ly();
												C.append(e, t);
											};
											C.if(a, (e) => {
												r() ? e(o) : n() && e(s, 1);
											}), C.reset(i), C.template_effect(() => C.set_attribute(i, "data-state", r() ? "indeterminate" : n() ? "checked" : "unchecked")), C.append(e, i);
										}, t = C.derived(() => A.someRowsSelected.current && !A.allRowsSelected.current);
										C.component(n, () => Sp, (n, r) => {
											r(n, {
												class: "row-check",
												get checked() {
													return A.allRowsSelected.current;
												},
												get indeterminate() {
													return C.get(t);
												},
												onCheckedChange: (e) => {
													A.allRowsSelected.current = e;
												},
												"aria-label": "全选当前列表",
												"data-testid": "select-all",
												children: e,
												$$slots: { default: !0 }
											});
										});
									}
									C.append(e, t);
								}, p = (e) => {
									let i = C.derived(() => C.get(t).current.props.sort);
									var a = By(), o = C.child(a), s = C.only_child(o, !0), c = C.sibling(o, 2), l = (e) => {
										var t = zy(), n = C.only_child(t, !0);
										C.template_effect(() => {
											C.set_attribute(t, "data-order", C.get(r)), C.set_text(n, C.get(r) === "asc" ? "▲" : "▼");
										}), C.append(e, t);
									};
									C.if(c, (e) => {
										C.get(r) && e(l);
									}), C.reset(a), C.template_effect(() => {
										a.disabled = C.get(i).disabled, C.set_attribute(a, "title", `按${Y[C.get(n)]?.label ?? C.get(t).id}排序`), C.set_attribute(a, "data-testid", `sort-${C.get(n)}`), C.set_text(s, Y[C.get(n)]?.label ?? C.get(t).id);
									}), C.delegated("click", a, (e) => C.get(i).toggle(e)), C.append(e, a);
								};
								C.if(u, (e) => {
									C.get(n) === i ? e(f) : e(p, -1);
								});
								var m = C.sibling(u, 2);
								C.action(m, (e) => C.get(t).current.props.resize.drag?.(e)), C.reset(a), C.action(a, (e) => C.get(t).current.props.resize?.(e)), C.template_effect(() => C.set_attribute(m, "aria-label", `调整${Y[C.get(n)]?.label ?? C.get(t).id}列宽`)), C.delegated("dblclick", m, (e) => {
									e.stopPropagation(), Ee([C.get(n)]);
								}), C.append(e, a);
							}), C.reset(n), C.append(e, n);
						}), C.reset(r), C.action(r, (e) => ie?.(e)), C.append(e, r);
					};
					C.component(r, () => oh, (t, n) => {
						n(t, {
							child: e,
							$$slots: { child: !0 }
						});
					});
				}
				var a = C.sibling(r, 2);
				C.component(a, () => rh, (e, t) => {
					t(e, {
						class: "playlist-menu",
						children: (e, t) => {
							var n = Ky(), r = C.first_child(n);
							C.component(r, () => Zm, (e, t) => {
								t(e, {
									children: (e, t) => {
										var n = Gy(), r = C.first_child(n);
										C.component(r, () => eh, (e, t) => {
											t(e, {
												class: "menu-heading",
												children: (e, t) => {
													C.next();
													var n = C.text("显示列");
													C.append(e, n);
												},
												$$slots: { default: !0 }
											});
										});
										var i = C.sibling(r, 2);
										C.each(i, 16, () => fy, (e) => e, (e, t) => {
											var n = C.comment(), r = C.first_child(n);
											{
												let e = (e, n) => {
													let r = () => (n?.()).checked;
													var i = Wy(), a = C.first_child(i), o = C.child(a), s = (e) => {
														var t = Ly();
														C.append(e, t);
													};
													C.if(o, (e) => {
														r() && e(s);
													}), C.reset(a);
													var c = C.sibling(a, 2), l = C.only_child(c, !0);
													C.template_effect(() => {
														C.set_attribute(a, "data-state", r() ? "checked" : "unchecked"), C.set_text(l, Y[t].label);
													}), C.append(e, i);
												}, n = C.derived(() => !M.current.includes(t)), i = C.derived(() => !Y[t].hideable);
												C.component(r, () => fh, (r, a) => {
													a(r, {
														class: "menu-item",
														get checked() {
															return C.get(n);
														},
														get disabled() {
															return C.get(i);
														},
														closeOnSelect: !1,
														onCheckedChange: (e) => xe(t, e),
														children: e,
														$$slots: { default: !0 }
													});
												});
											}
											C.append(e, n);
										}), C.append(e, n);
									},
									$$slots: { default: !0 }
								});
							});
							var i = C.sibling(r, 2);
							C.component(i, () => lh, (e, t) => {
								t(e, { class: "menu-separator" });
							});
							var a = C.sibling(i, 2);
							{
								let e = C.derived(() => !C.get(l) || Y[C.get(l)]?.fixedWidth);
								C.component(a, () => Jm, (t, n) => {
									n(t, {
										class: "menu-item",
										get disabled() {
											return C.get(e);
										},
										onSelect: () => C.get(l) && Ee([C.get(l)]),
										children: (e, t) => {
											C.next();
											var n = C.text("自适应此列宽");
											C.append(e, n);
										},
										$$slots: { default: !0 }
									});
								});
							}
							var o = C.sibling(a, 2);
							C.component(o, () => Jm, (e, t) => {
								t(e, {
									class: "menu-item",
									onSelect: () => De(),
									children: (e, t) => {
										C.next();
										var n = C.text("自适应所有列宽");
										C.append(e, n);
									},
									$$slots: { default: !0 }
								});
							}), C.append(e, n);
						},
						$$slots: { default: !0 }
					});
				}), C.append(e, n);
			},
			$$slots: { default: !0 }
		});
	});
	var Je = C.sibling(qe);
	C.component(Je, () => Gm, (e, a) => {
		a(e, {
			children: (e, a) => {
				var o = Gy(), c = C.first_child(o);
				{
					let e = (e, r) => {
						let a = () => (r?.()).props;
						var o = tb();
						C.attribute_effect(o, () => ({
							...O.current.tableBodyAttrs,
							...a()
						}), void 0, void 0, void 0, "svelte-1t6m8qs");
						var c = C.child(o), l = (e) => {
							var t = qy(), n = C.child(t);
							let r;
							C.reset(t), C.template_effect(() => {
								C.set_attribute(n, "colspan", C.get(ae)), r = C.set_style(n, "", r, { height: `${te.current ?? ""}px` });
							}), C.append(e, t);
						};
						C.if(c, (e) => {
							te.current > 0 && e(l);
						});
						var u = C.sibling(c);
						C.each(u, 17, () => O.current.pageRows, (e) => e.id, (e, n) => {
							let r = C.derived(() => C.get(n).original), a = C.derived(() => C.get(b).get(C.get(r).id)), o = C.derived(() => C.get(r).id === C.get(y)), c = C.derived(() => C.get(n).current.props.virtualScroll), l = C.derived(() => A.getRowState(C.get(n))), u = C.derived(() => C.get(s) && C.get(l).isSelected.current);
							var d = Hy(), f = (e) => me(e, C.get(r).id), p = (e) => he(e, C.get(r)), m = () => se(C.get(a));
							C.attribute_effect(d, () => ({
								...C.get(n).current.attrs,
								class: ["data-row", {
									striped: C.get(c).virtualIndex % 2 == 1,
									selected: C.get(u),
									current: C.get(o)
								}],
								"aria-current": C.get(o) ? "true" : void 0,
								"data-row-id": C.get(r).id,
								onclick: f,
								oncontextmenu: p,
								ondblclick: m
							}), void 0, void 0, void 0, "svelte-1t6m8qs"), C.each(d, 21, () => C.get(n).cells, (e) => e.id, (e, n) => {
								let s = C.derived(() => C.get(n).id);
								var c = $y();
								C.attribute_effect(c, () => ({
									...C.get(n).current.attrs,
									class: ["playlist-td", `col-${C.get(s)}`],
									"data-col-id": C.get(n).id
								}), void 0, void 0, void 0, "svelte-1t6m8qs");
								var u = C.child(c), d = (e) => {
									var t = C.comment(), n = C.first_child(t);
									{
										let e = (e, t) => {
											let n = () => (t?.()).checked;
											var r = Ry(), i = C.child(r), a = (e) => {
												var t = Ly();
												C.append(e, t);
											};
											C.if(i, (e) => {
												n() && e(a);
											}), C.reset(r), C.template_effect(() => C.set_attribute(r, "data-state", n() ? "checked" : "unchecked")), C.append(e, r);
										}, t = C.derived(() => `选择 ${C.get(r).title}`);
										C.component(n, () => Sp, (n, i) => {
											i(n, {
												class: "row-check",
												get checked() {
													return C.get(l).isSelected.current;
												},
												onCheckedChange: (e) => pe(C.get(r).id, e),
												onpointerdown: fe,
												onclick: (e) => e.stopPropagation(),
												ondblclick: (e) => e.stopPropagation(),
												get "aria-label"() {
													return C.get(t);
												},
												children: e,
												$$slots: { default: !0 }
											});
										});
									}
									C.append(e, t);
								}, f = (e) => {
									var n = C.comment(), r = C.first_child(n), i = (e) => {
										zg(e, { get playing() {
											return t.playing;
										} });
									}, s = (e) => {
										var t = C.text();
										C.template_effect(() => C.set_text(t, (C.get(a) ?? 0) + 1)), C.append(e, t);
									};
									C.if(r, (e) => {
										C.get(o) ? e(i) : e(s, -1);
									}), C.append(e, n);
								}, p = (e) => {
									var t = C.comment(), n = C.first_child(t), i = (e) => {
										var t = Jy();
										C.template_effect(() => {
											C.set_attribute(t, "src", C.get(r).cover), C.set_attribute(t, "alt", `${C.get(r).title ?? ""} 专辑封面`);
										}), C.append(e, t);
									}, o = (e) => {
										var t = Yy();
										F(C.child(t), {
											name: "music",
											size: 18
										}), C.reset(t), C.template_effect(() => C.set_attribute(t, "data-tone", (C.get(a) ?? 0) % 3)), C.append(e, t);
									};
									C.if(n, (e) => {
										C.get(r).cover ? e(i) : e(o, -1);
									}), C.append(e, t);
								}, m = (e) => {
									var t = Xy();
									let n;
									var i = C.only_child(t, !0);
									C.template_effect(() => {
										n = C.set_class(t, 1, "cell-title svelte-1t6m8qs", null, n, { current: C.get(o) }), C.set_attribute(t, "title", C.get(r).title), C.set_text(i, C.get(r).title);
									}), C.append(e, t);
								}, h = (e) => {
									var t = Zy(), n = C.only_child(t, !0);
									C.template_effect(() => {
										C.set_attribute(t, "title", C.get(r).album || void 0), C.set_text(n, C.get(r).album || "—");
									}), C.append(e, t);
								}, g = (e) => {
									var t = Zy(), n = C.only_child(t, !0);
									C.template_effect(() => {
										C.set_attribute(t, "title", C.get(r).artist), C.set_text(n, C.get(r).artist);
									}), C.append(e, t);
								}, _ = (e) => {
									var t = Qy(), n = C.only_child(t, !0);
									C.template_effect((e) => C.set_text(n, e), [() => by(C.get(r).duration)]), C.append(e, t);
								};
								C.if(u, (e) => {
									C.get(s) === i ? e(d) : C.get(s) === "index" ? e(f, 1) : C.get(s) === "cover" ? e(p, 2) : C.get(s) === "title" ? e(m, 3) : C.get(s) === "album" ? e(h, 4) : C.get(s) === "artist" ? e(g, 5) : C.get(s) === "duration" && e(_, 6);
								}), C.reset(c), C.append(e, c);
							}), C.reset(d), C.action(d, (e, t) => re?.(e, t), () => C.get(n).id), C.append(e, d);
						});
						var d = C.sibling(u), f = (e) => {
							var t = eb(), r = C.child(t), i = C.child(r), a = (e) => {
								var t = C.text();
								C.template_effect((e) => C.set_text(t, `没有匹配「${e ?? ""}」的曲目`), [() => n().trim()]), C.append(e, t);
							}, o = C.derived(() => Oy(n())), s = (e) => {
								var t = C.text("曲库中还没有可显示的曲目");
								C.append(e, t);
							};
							C.if(i, (e) => {
								C.get(o) ? e(a) : e(s, -1);
							}), C.reset(r), C.reset(t), C.template_effect(() => C.set_attribute(r, "colspan", C.get(ae))), C.append(e, t);
						};
						C.if(d, (e) => {
							C.get(v).length === 0 && e(f);
						});
						var p = C.sibling(d), m = (e) => {
							var t = qy(), n = C.child(t);
							let r;
							C.reset(t), C.template_effect(() => {
								C.set_attribute(n, "colspan", C.get(ae)), r = C.set_style(n, "", r, { height: `${ne.current ?? ""}px` });
							}), C.append(e, t);
						};
						C.if(p, (e) => {
							ne.current > 0 && e(m);
						}), C.reset(o), C.append(e, o);
					};
					C.component(c, () => oh, (t, n) => {
						n(t, {
							get disabled() {
								return C.get(s);
							},
							child: e,
							$$slots: { child: !0 }
						});
					});
				}
				var l = C.sibling(c, 2);
				C.component(l, () => rh, (e, t) => {
					t(e, {
						class: "playlist-menu track-menu",
						"data-testid": "track-context-menu",
						children: (e, t) => {
							var n = Ky(), i = C.first_child(n);
							C.component(i, () => Jm, (e, t) => {
								t(e, {
									class: "menu-item",
									onSelect: () => void ge(),
									children: (e, t) => {
										C.next();
										var n = C.text("添加到播放队列");
										C.append(e, n);
									},
									$$slots: { default: !0 }
								});
							});
							var a = C.sibling(i, 2);
							{
								let e = C.derived(() => !C.get(S)), t = C.derived(() => r() ? C.get(p).length > 1 ? "多选时无法定位单个文件" : void 0 : "当前宿主不支持文件操作");
								C.component(a, () => Jm, (n, r) => {
									r(n, {
										class: "menu-item",
										get disabled() {
											return C.get(e);
										},
										get title() {
											return C.get(t);
										},
										onSelect: () => void _e(),
										children: (e, t) => {
											C.next();
											var n = C.text("打开文件夹");
											C.append(e, n);
										},
										$$slots: { default: !0 }
									});
								});
							}
							var o = C.sibling(a, 2);
							C.component(o, () => lh, (e, t) => {
								t(e, { class: "menu-separator" });
							});
							var s = C.sibling(o, 2);
							{
								let e = C.derived(() => !C.get(w)), t = C.derived(() => r() ? void 0 : "当前宿主不支持文件操作");
								C.component(s, () => Jm, (n, r) => {
									r(n, {
										class: "menu-item danger-item",
										get disabled() {
											return C.get(e);
										},
										get title() {
											return C.get(t);
										},
										onSelect: () => ve(),
										children: (e, t) => {
											C.next();
											var n = C.text("从本地磁盘中删除");
											C.append(e, n);
										},
										$$slots: { default: !0 }
									});
								});
							}
							C.append(e, n);
						},
						$$slots: { default: !0 }
					});
				}), C.append(e, o);
			},
			$$slots: { default: !0 }
		});
	}), C.reset(Ke), C.reset(Ge), C.bind_this(Ge, (e) => C.set(o, e), () => C.get(o)), C.action(Ge, (e) => N?.(e)), C.reset(Pe);
	var Ye = C.sibling(Pe, 2);
	C.component(Ye, () => id, (e, t) => {
		t(e, {
			onOpenChange: (e) => {
				C.set(g, e, !0), !e && !C.get(_) && C.set(h, null);
			},
			get open() {
				return C.get(g);
			},
			set open(e) {
				C.set(g, e, !0);
			},
			children: (e, t) => {
				var n = C.comment(), r = C.first_child(n);
				C.component(r, () => yd, (e, t) => {
					t(e, {
						children: (e, t) => {
							var n = Gy(), r = C.first_child(n);
							C.component(r, () => rp, (e, t) => {
								t(e, { class: "track-delete-overlay" });
							});
							var i = C.sibling(r, 2);
							C.component(i, () => ep, (e, t) => {
								t(e, {
									class: "track-delete-panel",
									"data-testid": "track-delete-dialog",
									children: (e, t) => {
										var n = rb(), r = C.first_child(n);
										C.component(r, () => sd, (e, t) => {
											t(e, {
												class: "track-delete-title",
												children: (e, t) => {
													C.next();
													var n = C.text();
													C.template_effect(() => C.set_text(n, `从本地磁盘删除 ${C.get(h)?.length ?? 0 ?? ""} 首歌曲？`)), C.append(e, n);
												},
												$$slots: { default: !0 }
											});
										});
										var i = C.sibling(r, 2);
										C.component(i, () => op, (e, t) => {
											t(e, {
												class: "track-delete-description",
												children: (e, t) => {
													C.next();
													var n = C.text("文件会移动到系统回收站，可以从回收站恢复；曲库中的记录会同步移除。");
													C.append(e, n);
												},
												$$slots: { default: !0 }
											});
										});
										var a = C.sibling(i, 2), o = (e) => {
											var t = nb(), n = C.only_child(t);
											C.template_effect((e) => C.set_text(n, `${e ?? ""}${C.get(h).length > 3 ? ` 等 ${C.get(h).length} 首` : ""}`), [() => C.get(h).slice(0, 3).map((e) => e.title).join("、")]), C.append(e, t);
										};
										C.if(a, (e) => {
											C.get(h)?.length && e(o);
										});
										var s = C.sibling(a, 2), c = C.child(s);
										C.component(c, () => ud, (e, t) => {
											t(e, {
												class: "track-delete-cancel",
												get disabled() {
													return C.get(_);
												},
												children: (e, t) => {
													C.next();
													var n = C.text("取消");
													C.append(e, n);
												},
												$$slots: { default: !0 }
											});
										});
										var l = C.sibling(c, 2), u = C.only_child(l, !0);
										C.reset(s), C.template_effect(() => {
											l.disabled = C.get(_), C.set_text(u, C.get(_) ? "删除中…" : "移到回收站");
										}), C.delegated("click", l, () => void ye()), C.append(e, n);
									},
									$$slots: { default: !0 }
								});
							}), C.append(e, n);
						},
						$$slots: { default: !0 }
					});
				}), C.append(e, n);
			},
			$$slots: { default: !0 }
		});
	}), C.event("contextmenu", Ge, Oe, !0), C.append(e, Ne), C.pop();
}
C.delegate(["click", "dblclick"]);
// src/PlayerMain.svelte
var sb = C.from_html("<!> 播放列表", 1), cb = C.from_html("<!> <!>", 1), lb = C.from_html("<!> 专辑", 1), ub = C.from_html("<!> <!> <!>", 1), db = C.from_html("<div class=\"flex min-h-0 flex-1 flex-col gap-3\" data-testid=\"playlist-pane\"><!> <!></div>"), fb = C.from_html("<div class=\"empty grid flex-1 min-h-72 grid-cols-1 content-center justify-items-center gap-4 px-4 py-8 text-center\"><span class=\"empty-icon svelte-1oi3kxj\" aria-hidden=\"true\"><!></span> <h2 class=\"m-0 text-[1.15rem] font-bold\">还没有音乐</h2> <p class=\"max-w-88 text-[0.85rem] leading-[1.6] text-(--muted)\">添加本地音乐目录，支持 MP3、FLAC、OGG、Opus、WAV、M4A 等格式，自动读取音频中的 ID3 SYLT 同步歌词。</p> <button type=\"button\" class=\"directory-trigger svelte-1oi3kxj\"><!> 管理音乐目录</button></div>"), pb = C.from_html("<section class=\"flex h-full min-h-0 flex-col gap-4\"><header class=\"flex flex-wrap items-center justify-between gap-4 max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-3\"><div class=\"w-fit\"><!></div> <div class=\"flex flex-none items-center gap-4 max-[760px]:w-full max-[760px]:justify-between\"><span class=\"text-[0.8rem] tabular-nums text-(--muted)\"> </span> <button type=\"button\" class=\"directory-trigger svelte-1oi3kxj\"><!> 管理音乐目录</button></div></header> <!></section> <!>", 1), mb = {
	hash: "svelte-1oi3kxj",
	code: ".view-switch [data-part='control'] {position:relative;display:inline-flex;gap:0.25rem;padding:0.25rem;border:1px solid light-dark(var(--color-surface-200), var(--color-surface-800));border-radius:0.75rem;background:light-dark(var(--color-surface-100), var(--color-surface-900));}.view-switch [data-part='indicator'] {position:absolute;border-radius:0.55rem;background:var(--color-primary-500);box-shadow:0 4px 12px -6px var(--color-primary-500);transition:top 180ms ease, left 180ms ease, width 180ms ease, height 180ms ease;}.view-switch [data-part='item'] {position:relative;z-index:1;display:inline-flex;align-items:center;border-radius:0.55rem;cursor:pointer;user-select:none;}.view-switch [data-part='item-text'] {padding:0.45rem 0.75rem;color:var(--muted);font-size:0.8rem;font-weight:650;white-space:nowrap;transition:color 150ms ease;}.view-switch [data-part='item']:hover [data-part='item-text'] {color:light-dark(var(--color-surface-950), var(--color-surface-50));}.view-switch [data-part='item-text'][data-state='checked'] {color:var(--color-primary-contrast-500);}.view-switch [data-part='item']:has(input:focus-visible) {outline:2px solid var(--color-primary-500);outline-offset:2px;}.view-switch [data-part='item-hidden-input'] {position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;}.directory-trigger.svelte-1oi3kxj {display:inline-flex;flex:none;align-items:center;gap:0.45rem;padding:0.5rem 0.85rem;border:1px solid light-dark(var(--color-surface-200), var(--color-surface-700));border-radius:0.75rem;background:light-dark(var(--color-surface-50), var(--color-surface-900));color:light-dark(var(--color-surface-800), var(--color-surface-100));font-size:0.8rem;font-weight:650;white-space:nowrap;cursor:pointer;transition:background-color 150ms ease, border-color 150ms ease, color 150ms ease;}.directory-trigger.svelte-1oi3kxj:hover {border-color:var(--color-primary-500);background:color-mix(in srgb, var(--color-primary-500) 10%, transparent);color:light-dark(var(--color-primary-700), var(--color-primary-300));}.directory-trigger.svelte-1oi3kxj:focus-visible {outline:2px solid var(--color-primary-500);outline-offset:2px;}.empty-icon.svelte-1oi3kxj {display:grid;place-items:center;width:5rem;height:5rem;border:1px solid light-dark(var(--color-surface-200), var(--color-surface-800));border-radius:9999px;background:light-dark(var(--color-surface-100), var(--color-surface-900));color:light-dark(var(--color-primary-600), var(--color-primary-400));}\r\n\r\n  @media (prefers-reduced-motion: reduce) {.view-switch [data-part='indicator'],\r\n    .view-switch [data-part='item-text'],\r\n    .directory-trigger.svelte-1oi3kxj {transition:none;}\r\n  }"
};
function hb(e, n) {
	C.push(n, !0), C.append_styles(e, mb);
	let r = () => C.store_get(o, "$player", i), [i, a] = C.setup_stores(), { player: o, service: s, trackFiles: c, librarySync: l } = t(), u = C.state("playlist"), d = C.state(!1), f = C.state("");
	function p({ value: e }) {
		(e === "playlist" || e === "albums") && C.set(u, e, !0);
	}
	async function m(e) {
		await s.queue.add({
			trackIds: e,
			position: { kind: "next" }
		});
	}
	async function h(e) {
		let t = r().tracks.find((t) => t.id === e);
		if (!t) throw Error("歌曲不在当前曲库中");
		await c.reveal(t);
	}
	async function g(e) {
		let t = new Set(e), n = r().tracks.filter((e) => t.has(e.id)), i = r().current >= 0 ? r().tracks[r().current] : void 0;
		i && t.has(i.id) && await s.stop();
		let a = await c.trash(n), o = [...new Set(a.removed.map((e) => e.id))];
		return o.length && (await s.removeTracks(o), l.notifyRemoved(a.paths)), {
			removedIds: o,
			missingCount: new Set(a.missingIds).size,
			failures: [...new Map(a.failures.map((e) => [e.trackId, e])).values()].map(({ trackId: e, title: t, message: n }) => ({
				trackId: e,
				title: t,
				message: n
			}))
		};
	}
	var _ = pb(), v = C.first_child(_), y = C.child(v), b = C.child(y);
	Vc(C.child(b), {
		class: "view-switch",
		get value() {
			return C.get(u);
		},
		onValueChange: p,
		name: "library-view",
		children: (e, t) => {
			var n = cb(), r = C.first_child(n);
			C.component(r, () => Vc.Label, (e, t) => {
				t(e, {
					class: "sr-only",
					children: (e, t) => {
						C.next();
						var n = C.text("音乐库视图");
						C.append(e, n);
					},
					$$slots: { default: !0 }
				});
			});
			var i = C.sibling(r, 2);
			C.component(i, () => Vc.Control, (e, t) => {
				t(e, {
					children: (e, t) => {
						var n = ub(), r = C.first_child(n);
						C.component(r, () => Vc.Indicator, (e, t) => {
							t(e, {});
						});
						var i = C.sibling(r, 2);
						C.component(i, () => Vc.Item, (e, t) => {
							t(e, {
								value: "playlist",
								children: (e, t) => {
									var n = cb(), r = C.first_child(n);
									C.component(r, () => Vc.ItemText, (e, t) => {
										t(e, {
											class: "inline-flex items-center gap-2",
											children: (e, t) => {
												var n = sb();
												F(C.first_child(n), {
													name: "queue",
													size: 16
												}), C.next(), C.append(e, n);
											},
											$$slots: { default: !0 }
										});
									});
									var i = C.sibling(r, 2);
									C.component(i, () => Vc.ItemHiddenInput, (e, t) => {
										t(e, {});
									}), C.append(e, n);
								},
								$$slots: { default: !0 }
							});
						});
						var a = C.sibling(i, 2);
						C.component(a, () => Vc.Item, (e, t) => {
							t(e, {
								value: "albums",
								children: (e, t) => {
									var n = cb(), r = C.first_child(n);
									C.component(r, () => Vc.ItemText, (e, t) => {
										t(e, {
											class: "inline-flex items-center gap-2",
											children: (e, t) => {
												var n = lb();
												F(C.first_child(n), {
													name: "album",
													size: 16
												}), C.next(), C.append(e, n);
											},
											$$slots: { default: !0 }
										});
									});
									var i = C.sibling(r, 2);
									C.component(i, () => Vc.ItemHiddenInput, (e, t) => {
										t(e, {});
									}), C.append(e, n);
								},
								$$slots: { default: !0 }
							});
						}), C.append(e, n);
					},
					$$slots: { default: !0 }
				});
			}), C.append(e, n);
		},
		$$slots: { default: !0 }
	}), C.reset(b);
	var x = C.sibling(b, 2), S = C.child(x), w = C.only_child(S), T = C.sibling(S, 2);
	F(C.child(T), {
		name: "folder",
		size: 18
	}), C.next(), C.reset(T), C.reset(x), C.reset(y);
	var E = C.sibling(y, 2), D = (e) => {
		var t = C.comment(), n = C.first_child(t), i = (e) => {
			var t = db(), n = C.child(t);
			E_(n, {
				get value() {
					return C.get(f);
				},
				onValueChange: (e) => C.set(f, e, !0)
			}), ob(C.sibling(n, 2), {
				get tracks() {
					return r().tracks;
				},
				get current() {
					return r().current;
				},
				get playing() {
					return r().playing;
				},
				get searchQuery() {
					return C.get(f);
				},
				get canManageFiles() {
					return c.available;
				},
				onPlay: (e) => void s.playAt(e),
				onAddToQueue: m,
				onOpenFolder: h,
				onDeleteTracks: g
			}), C.reset(t), C.append(e, t);
		}, a = (e) => {
			t_(e, {
				get tracks() {
					return r().tracks;
				},
				get current() {
					return r().current;
				},
				get playing() {
					return r().playing;
				},
				onSelect: (e) => void s.playAt(e),
				onPlayAlbum: (e) => void s.playAlbum(e)
			});
		};
		C.if(n, (e) => {
			C.get(u) === "playlist" ? e(i) : e(a, -1);
		}), C.append(e, t);
	}, O = (e) => {
		var t = fb(), n = C.child(t);
		F(C.child(n), {
			name: "queue",
			size: 34
		}), C.reset(n);
		var r = C.sibling(n, 6);
		F(C.child(r), {
			name: "folder",
			size: 18
		}), C.next(), C.reset(r), C.reset(t), C.delegated("click", r, () => C.set(d, !0)), C.append(e, t);
	};
	C.if(E, (e) => {
		r().tracks.length ? e(D) : e(O, -1);
	}), C.reset(v), S_(C.sibling(v, 2), {
		get directories() {
			return r().musicDirectories;
		},
		onOpenChange: (e) => C.set(d, e, !0),
		onAddDirectory: (e) => s.addMusicDirectory(e),
		onRemoveDirectory: (e) => s.removeMusicDirectory(e),
		get open() {
			return C.get(d);
		},
		set open(e) {
			C.set(d, e, !0);
		}
	}), C.template_effect(() => C.set_text(w, `${r().tracks.length ?? ""} 首曲目 · ${r().musicDirectories.length ?? ""} 个目录`)), C.delegated("click", T, () => C.set(d, !0)), C.append(e, _), C.pop(), a();
}
C.delegate(["click"]);
// src/shared/shortcut-signal.ts
var gb = "local-player.shortcutSignal", _b = {
	p: "previous",
	n: "next"
}, vb = /^(\d+):([pn]*)$/;
function yb(e) {
	if (typeof e != "string") return {
		sequence: 0,
		actions: []
	};
	let t = vb.exec(e);
	if (!t) return {
		sequence: 0,
		actions: []
	};
	let n = Number(t[1]);
	return !Number.isSafeInteger(n) || n < 0 ? {
		sequence: 0,
		actions: []
	} : {
		sequence: n,
		actions: [...t[2]].map((e) => _b[e]).filter((e) => !!e)
	};
}
// src/sdk/settings.ts
var bb = "local-player.fade", xb = "local-player.autoPlayOnImport", Sb = gb;
function Cb(e, t, n) {
	try {
		let r = e?.plugins?.find((e) => e.id === "local-player")?.settings?.[t];
		return typeof r == "boolean" ? r : n;
	} catch {
		return n;
	}
}
function wb(e) {
	return Cb(e, bb, !0);
}
function Tb(e) {
	return Cb(e, xb, !1);
}
function Eb(e) {
	try {
		let t = e?.plugins?.find((e) => e.id === "local-player")?.settings?.[Sb];
		return typeof t == "string" ? t : void 0;
	} catch {
		return;
	}
}
// src/PlayerFooter.svelte
var Db = C.from_html("<img class=\"cover-image svelte-11wpg49\" decoding=\"async\"/>"), Ob = C.from_html("<button type=\"button\" class=\"icon-btn svelte-11wpg49\"><!></button>"), kb = C.from_html("<div class=\"footer svelte-11wpg49\"><div class=\"progress-row svelte-11wpg49\"><span class=\"clock svelte-11wpg49\"> </span> <input class=\"slider svelte-11wpg49\" type=\"range\" min=\"0\" step=\"0.1\" aria-label=\"播放进度\"/> <span class=\"clock right svelte-11wpg49\"> </span></div> <div class=\"bar svelte-11wpg49\"><div class=\"track-info svelte-11wpg49\"><span class=\"cover svelte-11wpg49\"><!></span> <div class=\"meta svelte-11wpg49\"><p class=\"title svelte-11wpg49\"> </p> <p class=\"subtitle svelte-11wpg49\"> </p></div></div> <div class=\"transport svelte-11wpg49\"><button type=\"button\" class=\"icon-btn svelte-11wpg49\" aria-label=\"上一首\" title=\"上一首\"><!></button> <button type=\"button\" class=\"play-btn svelte-11wpg49\"><!></button> <button type=\"button\" class=\"icon-btn svelte-11wpg49\" aria-label=\"下一首\" title=\"下一首\"><!></button></div> <div class=\"extras svelte-11wpg49\"><!> <button type=\"button\" class=\"icon-btn svelte-11wpg49\"><!></button> <input class=\"slider volume svelte-11wpg49\" type=\"range\" min=\"0\" max=\"1\" step=\"0.05\" aria-label=\"音量\"/></div></div></div>"), Ab = {
	hash: "svelte-11wpg49",
	code: ".footer.svelte-11wpg49 {display:flex;flex:1 1 100%;flex-direction:column;gap:0.15rem;min-width:0;}.progress-row.svelte-11wpg49 {display:flex;align-items:center;gap:0.5rem;min-width:0;}.clock.svelte-11wpg49 {flex:none;width:2.6rem;color:var(--muted);font-size:0.7rem;font-variant-numeric:tabular-nums;}.clock.right.svelte-11wpg49 {text-align:right;}.bar.svelte-11wpg49 {display:grid;grid-template-columns:minmax(0, 1fr) auto minmax(0, 1fr);align-items:center;gap:1rem;min-height:3.5rem;}.track-info.svelte-11wpg49 {display:flex;align-items:center;gap:0.7rem;min-width:0;}.cover.svelte-11wpg49 {display:grid;flex:none;place-items:center;width:3.5rem;height:3.5rem;border-radius:0.55rem;color:rgb(255 255 255 / 0.92);box-shadow:inset 0 1px rgb(255 255 255 / 0.18),\r\n      0 6px 14px -8px rgb(0 0 0 / 0.45);}.cover-image.svelte-11wpg49 {width:100%;height:100%;border-radius:inherit;object-fit:cover;}.cover[data-tone='0'].svelte-11wpg49 {background-image:linear-gradient(135deg, var(--color-primary-400), var(--color-primary-700));}.cover[data-tone='1'].svelte-11wpg49 {background-image:linear-gradient(\r\n      135deg,\r\n      var(--color-secondary-400),\r\n      var(--color-secondary-700)\r\n    );}.cover[data-tone='2'].svelte-11wpg49 {background-image:linear-gradient(\r\n      135deg,\r\n      var(--color-tertiary-400),\r\n      var(--color-tertiary-700)\r\n    );}.meta.svelte-11wpg49 {display:flex;flex-direction:column;gap:0.1rem;min-width:0;}.title.svelte-11wpg49,\r\n  .subtitle.svelte-11wpg49 {margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.title.svelte-11wpg49 {color:light-dark(var(--color-surface-950), var(--color-surface-50));font-size:0.92rem;font-weight:650;line-height:1.3;}.subtitle.svelte-11wpg49 {color:var(--muted);font-size:0.72rem;line-height:1.3;}.transport.svelte-11wpg49 {display:flex;align-items:center;justify-self:center;gap:0.5rem;}.icon-btn.svelte-11wpg49 {display:grid;place-items:center;width:2.5rem;height:2.5rem;border:0;border-radius:9999px;background:transparent;color:inherit;cursor:pointer;transition:background-color 0.15s ease;}.icon-btn.svelte-11wpg49:hover:not(:disabled) {background:light-dark(var(--color-surface-100), var(--color-surface-900));}.icon-btn.svelte-11wpg49:disabled {opacity:0.35;cursor:default;}.icon-btn[aria-pressed='true'].svelte-11wpg49 {background:color-mix(in srgb, var(--color-primary-500) 14%, transparent);color:var(--color-primary-500);}.icon-btn[aria-pressed='true'].svelte-11wpg49:hover:not(:disabled) {background:color-mix(in srgb, var(--color-primary-500) 22%, transparent);}.play-btn.svelte-11wpg49 {display:grid;place-items:center;width:2.5rem;height:2.5rem;border:0;border-radius:9999px;background:var(--color-primary-500);color:var(--color-primary-contrast-500);cursor:pointer;box-shadow:0 8px 18px -10px var(--color-primary-500);transition:filter 0.15s ease,\r\n      transform 0.15s ease;}.play-btn.svelte-11wpg49:hover:not(:disabled) {filter:brightness(1.06);transform:scale(1.04);}.play-btn.svelte-11wpg49:disabled {opacity:0.45;cursor:default;}.icon-btn.svelte-11wpg49:focus-visible,\r\n  .play-btn.svelte-11wpg49:focus-visible {outline:2px solid var(--color-primary-400);outline-offset:2px;}.extras.svelte-11wpg49 {display:flex;align-items:center;justify-content:flex-end;gap:0.4rem;min-width:0;}.slider.svelte-11wpg49 {--progress: 0%;flex:1;min-width:0;height:14px;margin:0;appearance:none;background:transparent;cursor:pointer;}.slider.svelte-11wpg49::-webkit-slider-runnable-track {height:4px;border-radius:9999px;background:linear-gradient(\r\n      to right,\r\n      var(--color-primary-500) var(--progress),\r\n      light-dark(var(--color-surface-300), var(--color-surface-700)) var(--progress)\r\n    );}.slider.svelte-11wpg49::-webkit-slider-thumb {width:12px;height:12px;margin-top:-4px;appearance:none;border:0;border-radius:50%;background:var(--color-primary-500);box-shadow:0 0 0 3px color-mix(in srgb, var(--color-primary-500) 18%, transparent);transition:transform 0.12s ease;}.slider.svelte-11wpg49:hover::-webkit-slider-thumb {transform:scale(1.1);}.slider.svelte-11wpg49:focus-visible {outline:2px solid var(--color-primary-400);outline-offset:4px;border-radius:9999px;}.slider.svelte-11wpg49:disabled {cursor:default;opacity:0.45;}.slider.volume.svelte-11wpg49 {flex:none;width:5.5rem;}\r\n\r\n  @media (max-width: 820px) {.extras.svelte-11wpg49 {display:none;}.bar.svelte-11wpg49 {grid-template-columns:minmax(0, 1fr) auto;}\r\n  }\r\n\r\n  @media (max-width: 520px) {.clock.svelte-11wpg49 {width:2.2rem;}.cover.svelte-11wpg49 {width:3rem;height:3rem;}\r\n  }"
};
function jb(e, n) {
	C.push(n, !0), C.append_styles(e, Ab);
	let r = () => C.store_get(s, "$player", a), i = () => C.store_get(l, "$footerActions", a), [a, o] = C.setup_stores(), { player: s, service: c, footerActions: l } = t();
	function u() {
		c.observeHostBoot(n.snapshot?.bootId), c.setFadeEnabled(wb(n.snapshot)), c.setAutoPlayOnImport(Tb(n.snapshot));
	}
	C.user_effect(u);
	let d = C.derived(() => r().tracks[r().current]), f = C.derived(() => r().duration || C.get(d)?.duration), p = C.derived(() => C.get(f) > 0 ? Math.min(100, r().position / C.get(f) * 100) : 0);
	function m(e) {
		if (!Number.isFinite(e)) return "0:00";
		let t = Math.max(0, Math.floor(e));
		return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
	}
	function h() {
		c.setMuted(!r().muted);
	}
	let g = C.derived(i);
	async function _(e) {
		try {
			await e.onClick();
		} catch (t) {
			console.error(`PlayerFooter 按钮 ${e.id} 执行失败`, t);
		}
	}
	var v = kb(), y = C.child(v), b = C.child(y), x = C.only_child(b, !0), S = C.sibling(b, 2);
	C.remove_input_defaults(S);
	let w;
	var T = C.sibling(S, 2), E = C.only_child(T, !0);
	C.reset(y);
	var D = C.sibling(y, 2), O = C.child(D), k = C.child(O), A = C.child(k), j = (e) => {
		var t = Db();
		C.template_effect(() => {
			C.set_attribute(t, "src", C.get(d).cover), C.set_attribute(t, "alt", `${C.get(d).title ?? ""} 专辑封面`);
		}), C.append(e, t);
	}, M = (e) => {
		F(e, {
			name: "music",
			size: 20
		});
	};
	C.if(A, (e) => {
		C.get(d)?.cover ? e(j) : e(M, -1);
	}), C.reset(k);
	var ee = C.sibling(k, 2), N = C.child(ee), P = C.only_child(N, !0), te = C.sibling(N, 2), ne = C.only_child(te, !0);
	C.reset(ee), C.reset(O);
	var re = C.sibling(O, 2), ie = C.child(re);
	F(C.child(ie), {
		name: "previous",
		size: 24
	}), C.reset(ie);
	var I = C.sibling(ie, 2), ae = C.child(I);
	{
		let e = C.derived(() => r().playing ? "pause" : "play");
		F(ae, {
			get name() {
				return C.get(e);
			},
			size: 24
		});
	}
	C.reset(I);
	var oe = C.sibling(I, 2);
	F(C.child(oe), {
		name: "next",
		size: 24
	}), C.reset(oe), C.reset(re);
	var se = C.sibling(re, 2), ce = C.child(se);
	C.each(ce, 17, () => C.get(g), (e) => e.id, (e, t) => {
		let n = C.derived(() => C.get(t).icon);
		var r = Ob(), i = C.child(r);
		C.component(i, () => C.get(n), (e, t) => {
			t(e, { size: 18 });
		}), C.reset(r), C.template_effect(() => {
			C.set_attribute(r, "aria-label", C.get(t).label), C.set_attribute(r, "title", C.get(t).label), C.set_attribute(r, "aria-pressed", C.get(t).pressed), r.disabled = C.get(t).disabled;
		}), C.delegated("click", r, () => void _(C.get(t))), C.append(e, r);
	});
	var le = C.sibling(ce, 2), ue = C.child(le);
	{
		let e = C.derived(() => r().muted ? "volumeOff" : r().volume < .5 ? "volumeDown" : "volumeUp");
		F(ue, {
			get name() {
				return C.get(e);
			},
			size: 18
		});
	}
	C.reset(le);
	var de = C.sibling(le, 2);
	C.remove_input_defaults(de);
	let fe;
	C.reset(se), C.reset(D), C.reset(v), C.template_effect((e, t) => {
		C.set_text(x, e), C.set_attribute(S, "max", C.get(f) || 1), C.set_value(S, r().position), S.disabled = !C.get(d) || !C.get(f), w = C.set_style(S, "", w, { "--progress": `${C.get(p) ?? ""}%` }), C.set_text(E, t), C.set_attribute(k, "data-tone", r().current >= 0 ? r().current % 3 : 0), C.set_attribute(N, "title", C.get(d)?.title), C.set_text(P, C.get(d)?.title || "未在播放"), C.set_text(ne, C.get(d) ? r().playing ? "播放中" : "已暂停" : "选择音乐开始播放"), ie.disabled = !C.get(d), C.set_attribute(I, "aria-label", r().playing ? "暂停" : "播放"), C.set_attribute(I, "title", r().playing ? "暂停" : "播放"), I.disabled = !C.get(d), oe.disabled = !C.get(d), C.set_attribute(le, "aria-label", r().muted ? "取消静音" : "静音"), C.set_attribute(le, "title", r().muted ? "取消静音" : "静音"), C.set_value(de, r().volume), fe = C.set_style(de, "", fe, { "--progress": `${r().volume * 100}%` });
	}, [() => m(r().position), () => m(C.get(f))]), C.delegated("input", S, (e) => c.seek(Number(e.currentTarget.value))), C.delegated("click", ie, () => void c.previous()), C.delegated("click", I, () => void c.toggle()), C.delegated("click", oe, () => void c.next()), C.delegated("click", le, h), C.delegated("input", de, (e) => c.setVolume(Number(e.currentTarget.value))), C.append(e, v), C.pop(), o();
}
C.delegate(["input", "click"]);
// src/PlayerScope.svelte
function Mb(e, t) {
	C.push(t, !0), n(P(() => t.scope));
	var r = C.comment(), i = C.first_child(r);
	C.component(i, () => t.view, (e, n) => {
		n(e, { get snapshot() {
			return t.snapshot;
		} });
	}), C.append(e, r), C.pop();
}
async function Nb(e) {
	let t = e.fileInfo.size;
	if (t >= 143) {
		let n = /* @__PURE__ */ new Uint8Array(15), r = e.position;
		await e.readBuffer(n, { position: t - 143 }), e.setPosition(r);
		let i = m(n, "latin1");
		if (i.substring(6) === "LYRICS200") return Number.parseInt(i.substring(0, 6), 10) + 15;
	}
	return 0;
}
// node_modules/.pnpm/content-type@3.1.1/node_modules/content-type/dist/index.js
var Pb = 32, Fb = 9, Ib = 59, Lb = 61, Rb = 34, zb = 92, Bb = 44, Vb = 1, Hb = 2, Ub = 4, Wb = 8, Gb = 16, Kb = 65280, qb = 65281, X = /* @__PURE__ */ new Uint8Array(256);
X[Fb] |= Hb, X[Pb] |= Hb, X[Ib] |= Ub, X[Bb] |= Wb;
for (let e = 128; e <= 255; e++) X[e] |= Vb;
for (let e of "!#$%&'*+-.^_`|~") X[e.charCodeAt(0)] |= Gb;
for (let e = 48; e <= 57; e++) X[e] |= Gb;
for (let e = 65; e <= 90; e++) X[e] |= 17;
for (let e = 97; e <= 122; e++) X[e] |= Gb;
var Jb = /* @__PURE__ */ (() => {
	let e = function() {};
	return e.prototype = Object.create(null), e;
})();
function Yb(e, t) {
	let n = Ub | (t?.comma === !0 ? Wb : 0), r = e.length, i = t?.start ?? 0;
	for (; (X[e.charCodeAt(i)] & Hb) !== 0;) i++;
	let a = i, o = 0, s = -1, c = t?.parameters === !1 ? Wb : 0;
	for (; a < r;) {
		let t = e.charCodeAt(a), r = X[t];
		if ((r & n) !== 0) {
			c |= r & Wb;
			break;
		}
		(r & Hb) === 0 ? s = -1 : s === -1 && (s = a), o |= t & Kb | r, a++;
	}
	let l = s === -1 ? a : s, u = e.slice(i, l), d = (o & qb) === 0 ? u : u.toLowerCase();
	return a === r || c !== 0 ? {
		type: d,
		index: a,
		parameters: new Jb()
	} : Xb(e, d, a, r, n);
}
function Xb(e, t, n, r, i) {
	let a = new Jb();
	parameter: for (; n < r;) {
		for (n++; (X[e.charCodeAt(n)] & Hb) !== 0;) n++;
		let t = n, o = 0, s = -1;
		for (; n < r;) {
			let c = e.charCodeAt(n), l = X[c];
			if ((l & i) !== 0) {
				if ((l & Wb) !== 0) break parameter;
				continue parameter;
			}
			if (c === Lb) {
				let c = s === -1 ? n : s, l = e.slice(t, c), u = (o & qb) === 0 ? l : l.toLowerCase();
				for (n++; (X[e.charCodeAt(n)] & Hb) !== 0;) n++;
				if (n < r && e.charCodeAt(n) === Rb) {
					let t = ++n, o = !1;
					for (; n < r;) {
						let s = e.charCodeAt(n);
						if (s === Rb) {
							a[u] === void 0 && (a[u] = o ? Zb(e, t, n) : e.slice(t, n)), n++;
							let s = 0;
							for (; n < r;) {
								let t = X[e.charCodeAt(n)];
								if ((t & i) !== 0) {
									s = t & Wb;
									break;
								}
								n++;
							}
							if (s !== 0) break parameter;
							continue parameter;
						}
						s === zb && n + 1 < r ? (o = !0, n += 2) : n++;
					}
					continue parameter;
				}
				let d = n, f = 0, p = -1;
				for (; n < r;) {
					let t = X[e.charCodeAt(n)];
					if ((t & i) !== 0) {
						f = t & Wb;
						break;
					}
					(t & Hb) === 0 ? p = -1 : p === -1 && (p = n), n++;
				}
				if (a[u] === void 0) {
					let t = p === -1 ? n : p;
					a[u] = e.slice(d, t);
				}
				if (f !== 0) break parameter;
				continue parameter;
			}
			(l & Hb) === 0 ? s = -1 : s === -1 && (s = n), o |= c & Kb | l, n++;
		}
	}
	return {
		type: t,
		index: n,
		parameters: a
	};
}
function Zb(e, t, n) {
	let r = "";
	for (let i = t; i < n; i++) e.charCodeAt(i) === zb && (r += e.slice(t, i), t = ++i);
	return r + e.slice(t, n);
}
// node_modules/.pnpm/media-typer@2.0.0/node_modules/media-typer/dist/index.js
var Qb = /* @__PURE__ */ e(o(), 1), $b = /^[A-Za-z0-9][A-Za-z0-9!#$&^_-]{0,126}\/[A-Za-z0-9][A-Za-z0-9!#$&^_.+-]{0,126}$/;
function ex(e) {
	if (!$b.test(e)) throw TypeError(`Invalid media type: ${e}`);
	let t = e.indexOf("/"), n = e.slice(0, t).toLowerCase(), r = e.slice(t + 1).toLowerCase(), i, a = r.lastIndexOf("+");
	return a !== -1 && (i = r.slice(a + 1), r = r.slice(0, a)), {
		type: n,
		subtype: r,
		suffix: i
	};
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/aiff/AiffLoader.js
var tx = {
	parserType: "aiff",
	extensions: [
		".aif",
		"aiff",
		"aifc"
	],
	mimeTypes: [
		"audio/aiff",
		"audio/aif",
		"audio/aifc",
		"application/aiff"
	],
	async load() {
		return (await import("./chunks/AiffParser-VQPD7jpE.js")).AIFFParser;
	}
}, nx = {
	parserType: "apev2",
	extensions: [".ape"],
	mimeTypes: ["audio/ape", "audio/monkeys-audio"],
	async load() {
		return (await import("./chunks/APEv2Parser-0oNEzuqY.js").then((e) => e.n)).APEv2Parser;
	}
}, rx = {
	parserType: "asf",
	extensions: [
		".asf",
		".wma",
		".wmv"
	],
	mimeTypes: [
		"audio/ms-wma",
		"video/ms-wmv",
		"audio/ms-asf",
		"video/ms-asf",
		"application/vnd.ms-asf"
	],
	async load() {
		return (await import("./chunks/AsfParser-BDDk_VEV.js")).AsfParser;
	}
}, ix = {
	parserType: "caf",
	extensions: [".caf", ".caff"],
	mimeTypes: ["audio/caf", "application/caf"],
	async load() {
		return (await import("./chunks/CafParser-6UMBO-Kg.js")).CafParser;
	}
}, ax = {
	parserType: "dsdiff",
	extensions: [".dff"],
	mimeTypes: [
		"audio/dsf",
		"audio/dsd",
		"audio/dff"
	],
	async load() {
		return (await import("./chunks/DsdiffParser-35bjzl0F.js")).DsdiffParser;
	}
}, ox = {
	parserType: "dsf",
	extensions: [".dsf"],
	mimeTypes: ["audio/dsf"],
	async load() {
		return (await import("./chunks/DsfParser-DD4T3qte.js")).DsfParser;
	}
}, sx = {
	parserType: "flac",
	extensions: [".flac"],
	mimeTypes: ["audio/flac"],
	async load() {
		return (await import("./chunks/FlacParser-CLZc3GGq.js").then((e) => e.n)).FlacParser;
	}
}, cx = {
	parserType: "matroska",
	extensions: [
		".mka",
		".mkv",
		".mk3d",
		".mks",
		"webm"
	],
	mimeTypes: [
		"audio/matroska",
		"video/matroska",
		"audio/webm",
		"video/webm"
	],
	async load() {
		return (await import("./chunks/MatroskaParser-Daw_wzO8.js")).MatroskaParser;
	}
}, lx = {
	parserType: "mp4",
	extensions: [
		".mp4",
		".m4a",
		".m4b",
		".m4pa",
		"m4v",
		"m4r",
		"3gp",
		".mov",
		".movie",
		".qt"
	],
	mimeTypes: [
		"audio/mp4",
		"audio/m4a",
		"video/m4v",
		"video/mp4",
		"video/quicktime"
	],
	async load() {
		return (await import("./chunks/MP4Parser-CsLox_vX.js")).MP4Parser;
	}
}, ux = {
	parserType: "mpeg",
	extensions: [
		".mp1",
		".mp2",
		".mp3",
		".m2a",
		".aac",
		"aacp"
	],
	mimeTypes: [
		"audio/mpeg",
		"audio/mp3",
		"audio/aac",
		"audio/aacs",
		"audio/aacp"
	],
	async load() {
		return (await import("./chunks/MpegParser-DyR0LBlG.js")).MpegParser;
	}
}, dx = {
	parserType: "musepack",
	extensions: [".mpc"],
	mimeTypes: ["audio/musepack"],
	async load() {
		return (await import("./chunks/MusepackParser-kL3mAUfu.js")).MusepackParser;
	}
}, fx = {
	parserType: "ogg",
	extensions: [
		".ogg",
		".ogv",
		".oga",
		".ogm",
		".ogx",
		".opus",
		".spx"
	],
	mimeTypes: [
		"application/ogg",
		"audio/ogg",
		"audio/opus",
		"audio/speex",
		"video/ogg"
	],
	async load() {
		return (await import("./chunks/OggParser-Cc1zoq6T.js")).OggParser;
	}
}, px = {
	parserType: "riff",
	extensions: [
		".wav",
		"wave",
		".bwf"
	],
	mimeTypes: [
		"audio/vnd.wave",
		"audio/wav",
		"audio/wave"
	],
	async load() {
		return (await import("./chunks/WaveParser-CCpLXISI.js")).WaveParser;
	}
}, mx = {
	parserType: "wavpack",
	extensions: [".wv", ".wvp"],
	mimeTypes: ["audio/wavpack"],
	async load() {
		return (await import("./chunks/WavPackParser-DS-1NXmV.js")).WavPackParser;
	}
}, hx = (0, Qb.default)("music-metadata:parser:factory");
function gx(e) {
	let t = Yb(e), n = ex(t.type);
	return {
		type: n.type,
		subtype: n.subtype,
		suffix: n.suffix,
		parameters: t.parameters
	};
}
var _x = class {
	parsers = [];
	constructor() {
		[
			sx,
			ux,
			nx,
			lx,
			cx,
			px,
			fx,
			rx,
			tx,
			mx,
			dx,
			ox,
			ax,
			ix
		].forEach((e) => {
			this.registerParser(e);
		});
	}
	registerParser(e) {
		this.parsers.push(e);
	}
	async parse(e, t, n = {}) {
		let r = c(n);
		if (f(n), u(n), !t && (e.fileInfo.mimeType && (t = this.findLoaderForContentType(e.fileInfo.mimeType)), !t && e.fileInfo.path && (t = this.findLoaderForExtension(e.fileInfo.path)), !t)) {
			hx("Guess parser on content...");
			let n = new Uint8Array(Math.min(y, r)), i = await e.peekBuffer(n, { mayBeLess: !0 }), a = n.subarray(0, i), o = g(a);
			if (!o) {
				let e = _(a);
				throw e ? new d(`Guessed MIME-type not supported: ${e}`) : new l("Failed to determine audio format");
			}
			hx(`Guessed parser type is ${o}`);
			let s = o === "adts" ? "mpeg" : o;
			if (t = this.parsers.find((e) => e.parserType === s), !t) throw new d(`Guessed parser type not supported: ${o}`);
		}
		t.parserType !== "ogg" && s(e) && (hx("tokenizer supports random-access, scanning for appending headers"), await Sx(e, n)), hx(`Loading ${t.parserType} parser...`);
		let i = new x(n), a = new (await (t.load()))(i, e, n);
		return hx(`Parser ${t.parserType} loaded`), await a.parse(), i.format.trackInfo.length === 0 && i.format.hasAudio === !0 && i.addStreamInfo(v(i.format)), i.format.trackInfo && (i.format.hasAudio === void 0 && i.setFormat("hasAudio", !!i.format.trackInfo.find((e) => e.type === S.audio)), i.format.hasVideo === void 0 && i.setFormat("hasVideo", !!i.format.trackInfo.find((e) => e.type === S.video))), b(i, e.fileInfo.size), i.toCommonMetadata();
	}
	findLoaderForExtension(e) {
		if (!e) return;
		let t = vx(e).toLocaleLowerCase() || e;
		return this.parsers.find((e) => e.extensions.indexOf(t) !== -1);
	}
	findLoaderForContentType(e) {
		let t;
		if (!e) return;
		try {
			t = gx(e);
		} catch {
			hx(`Invalid HTTP Content-Type header value: ${e}`);
			return;
		}
		let n = t.subtype.indexOf("x-") === 0 ? t.subtype.substring(2) : t.subtype;
		return this.parsers.find((e) => e.mimeTypes.find((e) => e.indexOf(`${t.type}/${n}`) !== -1));
	}
	getSupportedMimeTypes() {
		let e = /* @__PURE__ */ new Set();
		return this.parsers.forEach((t) => {
			t.mimeTypes.forEach((t) => {
				e.add(t), e.add(t.replace("/", "/x-"));
			});
		}), Array.from(e);
	}
};
function vx(e) {
	let t = e.lastIndexOf(".");
	return t === -1 ? "" : e.substring(t);
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/core.js
async function yx(e, t = {}) {
	let n = i(e, p(t));
	try {
		return await bx(n, t);
	} finally {
		await n.close();
	}
}
function bx(e, t) {
	return new _x().parse(e, void 0, t);
}
function xx(e) {
	return e?.find((e) => e.type && [
		"front",
		"cover",
		"cover (front)"
	].includes(e.type.toLowerCase())) ?? e?.[0] ?? null;
}
async function Sx(e, t = {}) {
	let n = e.fileInfo.size;
	if (await h(e)) {
		n -= 128;
		let t = await Nb(e);
		n -= t;
	}
	t.apeHeader = await a.findApeFooterOffset(e, n);
}
// src/audio/media-source.ts
var Cx = class {
	media;
	source;
	released = !1;
	constructor(e, t) {
		this.media = e, this.source = t, e.volume = 1, e.muted = !1, e.preload = "metadata";
	}
	load(e) {
		this.media.pause(), this.media.removeAttribute("src"), this.released = !1, this.media.src = e, this.media.load();
	}
	release() {
		this.released || (this.released = !0, this.media.pause(), this.media.removeAttribute("src"), this.media.load());
	}
	resume() {
		this.released = !1;
	}
	dispose() {
		this.release(), this.source.disconnect();
	}
}, wx = [
	31,
	62,
	125,
	250,
	500,
	1e3,
	2e3,
	4e3,
	8e3,
	16e3
];
function Tx(e, t) {
	if (typeof e.cancelAndHoldAtTime == "function") {
		e.cancelAndHoldAtTime(t);
		return;
	}
	let n = e.value;
	e.cancelScheduledValues(t), e.setValueAtTime(n, t);
}
var Ex = class {
	trackGain;
	masterGain;
	analyser;
	context;
	source;
	eqInput;
	eqOutput;
	filters;
	nodes;
	disposed = !1;
	constructor(e, t) {
		this.context = e, this.source = t, this.trackGain = e.createGain(), this.masterGain = e.createGain(), this.analyser = e.createAnalyser(), this.eqInput = e.createGain(), this.eqOutput = e.createGain(), this.filters = wx.map((t) => {
			let n = e.createBiquadFilter();
			return n.type = "peaking", n.frequency.value = t, n.Q.value = 1, n.gain.value = 0, n;
		}), this.analyser.fftSize = 2048, this.analyser.smoothingTimeConstant = .8, this.trackGain.gain.value = 1, this.masterGain.gain.value = 1, this.eqInput.gain.value = 1, this.eqOutput.gain.value = 1, this.nodes = [
			this.trackGain,
			this.eqInput,
			...this.filters,
			this.eqOutput,
			this.analyser,
			this.masterGain
		], this.source.connect(this.trackGain), this.trackGain.connect(this.eqInput), this.eqInput.connect(this.filters[0]);
		for (let e = 1; e < this.filters.length; e += 1) this.filters[e - 1].connect(this.filters[e]);
		this.filters[this.filters.length - 1].connect(this.eqOutput), this.eqOutput.connect(this.analyser), this.analyser.connect(this.masterGain), this.masterGain.connect(e.destination);
	}
	setVolume(e, t = 0) {
		if (this.disposed) return;
		let n = Math.max(0, Math.min(1, e)), r = this.context.currentTime, i = this.masterGain.gain;
		Tx(i, r), t > 0 ? i.linearRampToValueAtTime(n, r + t / 1e3) : i.setValueAtTime(n, r);
	}
	fadeTrackGain(e, t) {
		if (this.disposed) return;
		let n = this.context.currentTime, r = this.trackGain.gain;
		Tx(r, n), t > 0 ? r.linearRampToValueAtTime(e, n + t / 1e3) : r.setValueAtTime(e, n);
	}
	resetTrackGain() {
		this.fadeTrackGain(1, 0);
	}
	setEqualizer(e) {
		if (this.disposed) return;
		let t = this.context.currentTime;
		this.filters.forEach((n, r) => {
			let i = e?.[r];
			Tx(n.frequency, t), Tx(n.Q, t), Tx(n.gain, t), n.frequency.setTargetAtTime(i?.frequency ?? wx[r], t, .01), n.Q.setTargetAtTime(i?.q ?? 1, t, .01), n.gain.setTargetAtTime(i?.gainDb ?? 0, t, .01);
		});
	}
	dispose() {
		if (!this.disposed) {
			this.disposed = !0, this.source.disconnect();
			for (let e of this.nodes) e.disconnect();
		}
	}
}, Dx = {
	trackId: null,
	phase: "idle",
	position: 0,
	duration: 0,
	volume: .8,
	canSeek: !1,
	contextState: "not-created",
	needsUserGesture: !1
};
function Ox() {
	if (typeof DOMException == "function") return new DOMException("Playback command superseded", "AbortError");
	let e = /* @__PURE__ */ Error("Playback command superseded");
	return e.name = "AbortError", e;
}
function kx(e) {
	if (typeof DOMException == "function" && e instanceof DOMException) {
		if (e.name === "NotAllowedError") return {
			code: "autoplay-blocked",
			message: "需要用户交互后才能播放",
			cause: e
		};
		if (e.name === "AbortError") return {
			code: "aborted",
			message: "播放命令已取消",
			cause: e
		};
		if (e.name === "NotSupportedError") return {
			code: "unsupported",
			message: "当前环境不支持该音频",
			cause: e
		};
	}
	return e instanceof Error && e.name === "NotAllowedError" ? {
		code: "autoplay-blocked",
		message: "需要用户交互后才能播放",
		cause: e
	} : e instanceof Error && e.name === "AbortError" ? {
		code: "aborted",
		message: "播放命令已取消",
		cause: e
	} : e instanceof Error && e.name === "NotSupportedError" ? {
		code: "unsupported",
		message: "当前环境不支持该音频",
		cause: e
	} : {
		code: "unknown",
		message: e instanceof Error ? e.message : "音频播放失败",
		cause: e
	};
}
function Ax(e) {
	return e === "closed" || e === "running" || e === "suspended" || e === "interrupted" ? e : "suspended";
}
function jx(e) {
	return e ? e.code === 1 ? {
		code: "aborted",
		message: "音频加载已取消"
	} : e.code === 2 ? {
		code: "network",
		message: "音频文件读取失败"
	} : e.code === 3 ? {
		code: "decode",
		message: "音频解码失败"
	} : {
		code: "unsupported",
		message: "当前环境不支持该音频格式"
	} : {
		code: "unknown",
		message: "音频加载失败"
	};
}
var Mx = class {
	snapshot = { ...Dx };
	listeners = /* @__PURE__ */ new Set();
	options;
	context;
	media;
	session;
	graph;
	currentTrack;
	generation = 0;
	disposed = !1;
	releasing = !1;
	fadeEnabled = !0;
	fadeTimer;
	resolveFade;
	cancelMetadata;
	equalizer = null;
	acceptMediaEvents = !1;
	mediaListeners = [];
	constructor(e = {}) {
		this.options = {
			contextFactory: e.contextFactory,
			mediaElementFactory: e.mediaElementFactory,
			fadeDurationMs: e.fadeDurationMs ?? 500
		};
	}
	getSnapshot() {
		return { ...this.snapshot };
	}
	subscribe(e) {
		return this.disposed ? (e(this.getSnapshot()), () => {}) : (this.listeners.add(e), e(this.getSnapshot()), () => this.listeners.delete(e));
	}
	async unlock() {
		if (!this.disposed) try {
			let e = this.ensureContext();
			if (e.state === "suspended" && await e.resume(), this.disposed) return;
			this.patch({
				contextState: Ax(e.state),
				needsUserGesture: e.state !== "running"
			});
		} catch (e) {
			if (this.disposed) return;
			this.patch({
				needsUserGesture: !0,
				error: kx(e)
			});
		}
	}
	async load(e, t = {}) {
		if (this.disposed) return;
		let n = ++this.generation;
		this.cancelPending();
		let r = t.startAt ?? 0, i = Number.isFinite(r) ? Math.max(0, r) : 0;
		try {
			let { context: r, session: a, graph: o } = this.ensureRuntime();
			if (this.patch({
				trackId: e.id,
				phase: "loading",
				position: i,
				duration: e.durationHint ?? 0,
				canSeek: !1,
				error: void 0
			}), this.currentTrack && this.fadeEnabled && a.media.paused === !1 && this.options.fadeDurationMs > 0 && (await this.fadeTrackGain(0, this.options.fadeDurationMs, n), n !== this.generation) || (this.acceptMediaEvents = !1, this.currentTrack = e, a.load(e.url), this.acceptMediaEvents = !0, await this.waitForMetadata(n), n !== this.generation || this.disposed)) return;
			let s = this.readDuration(e);
			i > 0 && s > 0 && (a.media.currentTime = Math.min(i, s)), o.resetTrackGain(), this.patch({
				phase: a.media.paused ? "ready" : "playing",
				position: a.media.currentTime || i,
				duration: s,
				canSeek: this.canSeek(s),
				contextState: Ax(r.state)
			}), t.autoplay !== !1 && await this.playInternal(n, this.fadeEnabled);
		} catch (e) {
			if (n !== this.generation || this.disposed) return;
			this.handleError(kx(e));
		}
	}
	async play() {
		if (this.disposed || !this.currentTrack) return;
		if (this.snapshot.phase === "loading") {
			await this.load(this.currentTrack, {
				autoplay: !0,
				startAt: this.snapshot.position
			});
			return;
		}
		let e = ++this.generation;
		this.cancelPending();
		try {
			await this.playInternal(e, this.fadeEnabled);
		} catch (t) {
			e === this.generation && this.handleError(kx(t));
		}
	}
	async pause(e = { durationMs: this.options.fadeDurationMs }) {
		if (this.disposed) return;
		let t = ++this.generation;
		this.cancelPending(), !this.session || !this.currentTrack || this.session.media.paused ? this.patch({
			phase: "paused",
			needsUserGesture: !1
		}) : (this.patch({ phase: "pausing" }), this.fadeEnabled && this.context?.state === "running" && e.durationMs > 0 && (await this.fadeTrackGain(0, e.durationMs, t), t !== this.generation) || this.session && this.currentTrack && (this.session.media.pause(), this.patch({
			phase: "paused",
			position: this.readPosition()
		})));
	}
	stop() {
		this.disposed || (this.generation += 1, this.cancelPending(), this.releaseMedia(), this.currentTrack = void 0, this.graph?.resetTrackGain(), this.patch({
			trackId: null,
			phase: "idle",
			position: 0,
			duration: 0,
			canSeek: !1,
			error: void 0
		}));
	}
	async seek(e) {
		if (this.disposed || !this.session || !this.currentTrack || !Number.isFinite(e)) return;
		let t = this.readDuration(this.currentTrack);
		if (!this.canSeek(t)) return;
		this.cancelPending();
		let n = Math.max(0, Math.min(e, t));
		this.session.media.currentTime = n, this.patch({
			phase: "seeking",
			position: n,
			duration: t,
			canSeek: !0
		});
	}
	setVolume(e, t = 0) {
		if (this.disposed || !Number.isFinite(e)) return;
		let n = Math.max(0, Math.min(1, e));
		this.patch({ volume: n }), this.graph?.setVolume(n, t);
	}
	setFadeEnabled(e) {
		this.fadeEnabled = e, e || (this.cancelFade(), this.graph?.resetTrackGain());
	}
	setEqualizer(e) {
		this.equalizer = e, this.graph?.setEqualizer(e);
	}
	getAnalyserNode() {
		return this.graph?.analyser ?? null;
	}
	async dispose() {
		if (this.disposed) return;
		this.disposed = !0, this.generation += 1, this.acceptMediaEvents = !1, this.cancelPending(), this.context && (this.context.onstatechange = null);
		for (let [e, t] of this.mediaListeners) this.media?.removeEventListener(e, t);
		this.mediaListeners.length = 0, this.releaseMedia(), this.session?.dispose(), this.graph?.dispose();
		let e = this.context;
		this.currentTrack = void 0, this.context = void 0, this.graph = void 0, this.session = void 0, this.media = void 0, e && e.state !== "closed" && await e.close().catch(() => {}), this.patch({
			phase: "closed",
			contextState: "closed",
			canSeek: !1,
			trackId: null
		}), this.listeners.clear();
	}
	ensureContext() {
		if (this.context && this.context.state !== "closed") return this.context;
		let e = this.options.contextFactory ?? (() => new AudioContext({ latencyHint: "playback" }));
		if (typeof e != "function") throw Error("Web Audio API is unavailable");
		let t = e();
		return this.context = t, t.onstatechange = () => {
			this.context === t && this.patch({
				contextState: Ax(t.state),
				needsUserGesture: t.state === "suspended" || t.state === "interrupted"
			});
		}, this.patch({ contextState: Ax(t.state) }), t;
	}
	ensureRuntime() {
		let e = this.ensureContext();
		return this.media || (this.media = this.options.mediaElementFactory ? this.options.mediaElementFactory() : document.createElement("audio"), this.bindMediaEvents()), this.session ||= new Cx(this.media, e.createMediaElementSource(this.media)), this.graph || (this.graph = new Ex(e, this.session.source), this.graph.setVolume(this.snapshot.volume), this.graph.setEqualizer(this.equalizer)), this.session.resume(), {
			context: e,
			session: this.session,
			graph: this.graph
		};
	}
	bindMediaEvents() {
		if (!this.media) return;
		let e = (e, t) => {
			let n = (e) => {
				this.acceptMediaEvents && t(e);
			};
			this.media?.addEventListener(e, n), this.mediaListeners.push([e, n]);
		};
		e("loadedmetadata", () => this.updateMediaSnapshot()), e("durationchange", () => this.updateMediaSnapshot()), e("timeupdate", () => this.patch({ position: this.readPosition() })), e("seeking", () => this.patch({ phase: "seeking" })), e("seeked", () => {
			this.patch({
				phase: this.media?.paused === !1 ? "playing" : "paused",
				position: this.readPosition()
			});
		}), e("waiting", () => {
			this.media?.paused === !1 && this.patch({ phase: "buffering" });
		}), e("stalled", () => {
			this.media?.paused === !1 && this.patch({ phase: "buffering" });
		}), e("playing", () => this.patch({
			phase: "playing",
			needsUserGesture: !1,
			error: void 0
		})), e("pause", () => {
			!this.releasing && this.snapshot.phase !== "loading" && this.patch({ phase: "paused" });
		}), e("ended", () => {
			let e = this.readDuration(this.currentTrack);
			this.patch({
				phase: "ended",
				position: e,
				duration: e,
				canSeek: !1
			});
		}), e("error", () => {
			this.media?.error && this.handleError(jx(this.media.error));
		});
	}
	updateMediaSnapshot() {
		if (!this.media || !this.currentTrack) return;
		let e = this.readDuration(this.currentTrack);
		this.patch({
			duration: e,
			position: this.readPosition(),
			canSeek: this.canSeek(e)
		});
	}
	waitForMetadata(e) {
		let t = this.session?.media;
		return !t || t.readyState >= 1 ? Promise.resolve() : new Promise((e, n) => {
			let r = () => o(!0), i = () => o(!1, t.error), a = () => {
				t.removeEventListener("loadedmetadata", r), t.removeEventListener("error", i), this.cancelMetadata = void 0;
			}, o = (t, r) => {
				a(), t ? e() : n(r ? jx(r) : Ox());
			};
			this.cancelMetadata = () => o(!1), t.addEventListener("loadedmetadata", r), t.addEventListener("error", i);
		});
	}
	async playInternal(e, t) {
		let n = this.ensureContext(), r = this.session, i = this.graph;
		if (!r || !i || !this.currentTrack || (n.state === "suspended" && await n.resume(), e !== this.generation || this.disposed)) return;
		if (n.state !== "running") {
			let e = new DOMException("AudioContext requires a user gesture", "NotAllowedError");
			throw this.patch({
				needsUserGesture: !0,
				error: kx(e)
			}), e;
		}
		let a = t ? this.options.fadeDurationMs : 0;
		a > 0 ? i.fadeTrackGain(0, 0) : i.resetTrackGain(), await r.media.play(), e !== this.generation || this.disposed || (this.patch({
			phase: "playing",
			position: this.readPosition(),
			contextState: Ax(n.state),
			needsUserGesture: !1,
			error: void 0
		}), a > 0 && i.fadeTrackGain(1, a));
	}
	fadeTrackGain(e, t, n) {
		return !this.graph || !this.context || t <= 0 ? (this.graph?.fadeTrackGain(e, 0), Promise.resolve(!0)) : (this.graph.fadeTrackGain(e, t), new Promise((e) => {
			this.resolveFade = e, this.fadeTimer = setTimeout(() => {
				this.fadeTimer = void 0, this.resolveFade = void 0, e(n === this.generation);
			}, t);
		}));
	}
	cancelFade() {
		this.fadeTimer !== void 0 && clearTimeout(this.fadeTimer), this.fadeTimer = void 0;
		let e = this.resolveFade;
		this.resolveFade = void 0, e?.(!1);
	}
	cancelPending() {
		this.cancelMetadata?.(), this.cancelMetadata = void 0, this.cancelFade();
	}
	releaseMedia() {
		this.session && (this.acceptMediaEvents = !1, this.releasing = !0, this.session.release(), this.releasing = !1);
	}
	readDuration(e = this.currentTrack) {
		let t = this.media?.duration;
		return typeof t == "number" && Number.isFinite(t) && t > 0 ? t : Math.max(0, e?.durationHint ?? 0);
	}
	readPosition() {
		let e = this.media?.currentTime ?? 0;
		return Number.isFinite(e) ? Math.max(0, e) : 0;
	}
	canSeek(e) {
		return !this.media || e <= 0 ? !1 : this.media.seekable?.length > 0;
	}
	handleError(e) {
		this.patch({
			phase: e.code === "aborted" ? "paused" : "error",
			error: e,
			needsUserGesture: e.code === "autoplay-blocked"
		});
	}
	patch(e) {
		let t = this.snapshot, n = {
			...t,
			...e
		};
		if (!Object.keys(n).every((e) => Object.is(t[e], n[e]))) {
			this.snapshot = n;
			for (let e of this.listeners) e(this.getSnapshot());
		}
	}
}, Nx = /\.lrc$/i;
function Px(e) {
	return e.normalize("NFC").toLowerCase();
}
function Fx(e) {
	let t = e.replace(/\\/g, "/"), n = t.lastIndexOf("/"), r = n < 0 ? "" : t.slice(0, n), i = n < 0 ? t : t.slice(n + 1), a = i.lastIndexOf("."), o = a > 0 ? i.slice(0, a) : i;
	return {
		key: `${Px(r)}\u0000${Px(o)}`,
		base: o
	};
}
function Ix(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!Nx.test(n.file.name)) continue;
		let { key: e } = Fx(n.relativePath), r = t.get(e), i = {
			file: n.file,
			name: n.file.name
		};
		r ? r.push(i) : t.set(e, [i]);
	}
	for (let e of t.values()) e.sort((e, t) => e.name < t.name ? -1 : +(e.name > t.name));
	return { candidates: t };
}
function Lx(e, t) {
	let { key: n, base: r } = Fx(t), i = e.candidates.get(n);
	if (!i?.length) return;
	let a = `${r}.lrc`;
	return i.find((e) => e.name === a) ?? i[0];
}
// src/core/player-service.ts
var Rx = 0;
function zx() {
	return typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : (Rx += 1, `id-${Date.now()}-${Rx}`);
}
function Bx() {
	return {
		tracks: [],
		musicDirectories: [],
		current: -1,
		playing: !1,
		status: "idle",
		duration: 0,
		position: 0,
		volume: .8,
		muted: !1,
		lastVolume: .8,
		fadeEnabled: !0,
		autoPlayOnImport: !1,
		queueRevision: 0,
		revision: 0,
		error: null
	};
}
var Vx = class {
	state;
	sessionId;
	createAudioEngine;
	createId;
	now;
	engine;
	unsubscribeEngine;
	lastEngineSnapshot;
	hostBoot;
	playbackRevision = 0;
	playbackQueue = [];
	importRevision = 0;
	activeImports = /* @__PURE__ */ new Set();
	wantsPlayback = !1;
	resetting = !1;
	clockAnchor = 0;
	eventSequence = 0;
	stateListeners = /* @__PURE__ */ new Set();
	eventListeners = /* @__PURE__ */ new Set();
	constructor(e = {}) {
		this.createAudioEngine = e.createAudioEngine ?? (() => new Mx()), this.createId = e.createId ?? zx, this.now = e.now ?? (() => typeof performance > "u" ? Date.now() : performance.now()), this.sessionId = this.createId(), this.state = Bx(), this.clockAnchor = this.now();
	}
	getState() {
		return this.state;
	}
	setState(e) {
		this.playbackQueue = [], this.state = {
			...this.state,
			...e,
			revision: this.state.revision + 1
		}, this.clockAnchor = this.now(), this.notifyState();
	}
	subscribe(e) {
		return this.stateListeners.add(e), e(this.state), () => {
			this.stateListeners.delete(e);
		};
	}
	getCapabilities() {
		return {
			read: !0,
			control: !0,
			queueWrite: !0,
			clock: !0
		};
	}
	getCurrentTrack() {
		let e = this.state.tracks[this.state.current];
		return e ? this.toPublicTrack(e) : null;
	}
	getPlaybackState() {
		return this.state.status;
	}
	getClock() {
		let e = this.now(), t = this.state.status === "playing", n = +!!t, r = t ? Math.max(0, (e - this.clockAnchor) / 1e3) : 0, i = this.state.tracks[this.state.current];
		return {
			sessionId: this.sessionId,
			trackId: i?.id ?? null,
			state: this.state.status,
			positionSeconds: this.clampPosition(this.state.position + r * n),
			anchorMonotonicMs: e,
			rate: n
		};
	}
	getProgress() {
		return this.getProgressFrom(this.getClock());
	}
	getProgressFrom(e) {
		return {
			position: e.positionSeconds,
			duration: this.state.duration
		};
	}
	getVolume() {
		return {
			value: this.state.volume,
			muted: this.state.muted
		};
	}
	getPublicTrack(e) {
		let t = this.state.tracks.find((t) => t.id === e);
		return t ? this.toPublicTrack(t) : null;
	}
	getTrackSources(e) {
		let t = this.state.tracks.find((t) => t.id === e);
		return t ? {
			audio: t.file ? {
				id: `audio:${t.id}`,
				kind: "audio"
			} : null,
			lyricsSidecar: t.sidecar ? {
				id: `lyrics-sidecar:${t.id}`,
				kind: "lyrics-sidecar"
			} : null
		} : {
			audio: null,
			lyricsSidecar: null
		};
	}
	resolveSourceBlob(e, t) {
		let n = this.state.tracks.find((t) => t.id === e);
		return n ? t === "audio" ? n.file ?? null : n.sidecar?.file ?? null : null;
	}
	getSnapshot() {
		let e = this.getClock();
		return {
			sessionId: this.sessionId,
			revision: this.state.revision,
			state: this.state.status,
			currentTrack: this.getCurrentTrack(),
			progress: this.getProgressFrom(e),
			clock: e,
			volume: this.getVolume(),
			queueRevision: this.state.queueRevision,
			error: this.toPublicError(this.state.error)
		};
	}
	subscribeEvents(e) {
		let t = {
			events: e.events ? [...e.events] : void 0,
			listener: e.listener
		};
		this.eventListeners.add(t);
		let n = !1;
		return {
			id: this.createId(),
			get closed() {
				return n;
			},
			unsubscribe: () => {
				n || (n = !0, this.eventListeners.delete(t));
			}
		};
	}
	queue = {
		get: async (e) => {
			let t = Math.max(0, Math.trunc(e?.offset ?? 0)), n = Math.max(0, Math.trunc(e?.limit ?? this.state.tracks.length));
			return {
				revision: this.state.queueRevision,
				total: this.state.tracks.length,
				items: this.state.tracks.slice(t, t + n).map((e) => this.toPublicTrack(e))
			};
		},
		play: async (e) => {
			let t = this.state.tracks.findIndex((t) => t.id === e.trackId);
			t >= 0 && await this.playAt(t);
		},
		add: async (e) => {
			let t = new Map(this.state.tracks.map((e) => [e.id, e])), n = e.trackIds.map((e) => t.get(e)).filter((e) => !!e);
			if (!n.length) return;
			let r = [...this.state.tracks], i = e.position ?? { kind: "end" }, a = r.length;
			i.kind === "next" && (a = this.state.current + 1), i.kind === "index" && (a = Math.max(0, Math.min(r.length, Math.trunc(i.index))));
			let o = r[this.state.current];
			r.splice(a, 0, ...n.map((e) => ({ ...e })));
			let s = o ? r.indexOf(o) : -1;
			this.commit({
				tracks: r,
				current: s
			}), this.emit({
				type: "queue.changed",
				revision: this.state.queueRevision
			});
		},
		remove: async (e) => {
			let t = new Set(e.trackIds), n = this.state.tracks.filter((e) => t.has(e.id));
			n.length && this.commitTrackChange(this.state.tracks.filter((e) => !t.has(e.id)), n);
		},
		move: async (e) => {
			let t = this.state.tracks.findIndex((t) => t.id === e.trackId);
			if (t < 0) return;
			let n = Math.max(0, Math.min(this.state.tracks.length - 1, Math.trunc(e.toIndex)));
			if (t === n) return;
			let r = [...this.state.tracks], [i] = r.splice(t, 1);
			r.splice(n, 0, i);
			let a = this.state.tracks[this.state.current], o = a ? r.indexOf(a) : -1;
			this.commit({
				tracks: r,
				current: o
			}), this.emit({
				type: "queue.changed",
				revision: this.state.queueRevision
			});
		},
		clear: async (e) => {
			let t = this.state.tracks[this.state.current];
			e?.keepCurrent && t ? this.commitTrackChange([t], this.state.tracks.filter((e) => e.id !== t.id)) : (this.clearMedia(), this.commit({
				tracks: [],
				current: -1,
				playing: !1,
				status: "idle",
				position: 0,
				duration: 0,
				error: null
			}), this.emit({
				type: "track.changed",
				track: null,
				queueRevision: this.state.queueRevision
			}), this.emit({
				type: "state.changed",
				state: this.state.status
			}), this.emit({
				type: "queue.changed",
				revision: this.state.queueRevision
			}));
		}
	};
	async selectFolder(e) {
		await this.addMusicDirectory(e);
	}
	addMusicDirectory(e) {
		let t = this.importRevision, { promise: n, resolve: r, reject: i } = Promise.withResolvers();
		this.activeImports.add(n);
		let a = () => this.activeImports.delete(n);
		return n.then(a, a), this.importDirectories(e, t).then(r, i), n;
	}
	async importDirectories(e, t) {
		let n = Kx(e);
		if (!n.length) return [{
			status: "empty",
			directoryId: "",
			name: "",
			path: "",
			trackCount: 0,
			added: 0,
			removed: 0,
			warningCount: 0,
			message: "没有读取到文件，目录可能为空或没有访问权限。"
		}];
		let r = [];
		for (let e of qx(n)) {
			if (t !== this.importRevision) break;
			r.push(await this.importDirectory(e, t));
		}
		return r;
	}
	async removeTracks(e) {
		let t = new Set(e), n = this.state.tracks.filter((e) => t.has(e.id));
		if (!n.length) return 0;
		let r = /* @__PURE__ */ new Map();
		for (let e of n) r.set(e.directoryId, (r.get(e.directoryId) ?? 0) + 1);
		let i = this.state.musicDirectories.map((e) => {
			let t = r.get(e.id);
			if (!t) return e;
			let n = Math.max(0, e.trackCount - t);
			return {
				...e,
				trackCount: n,
				status: n === 0 && e.status === "ready" ? "empty" : e.status,
				updatedAt: Date.now()
			};
		});
		return this.commitTrackChange(this.state.tracks.filter((e) => !t.has(e.id)), n, { musicDirectories: i }), n.length;
	}
	async removeMusicDirectory(e) {
		if (!this.state.musicDirectories.find((t) => t.id === e)) return;
		let t = this.state.tracks.filter((t) => t.directoryId === e);
		this.commitTrackChange(this.state.tracks.filter((t) => t.directoryId !== e), t, { musicDirectories: this.state.musicDirectories.filter((t) => t.id !== e) });
	}
	async importDirectory(e, t) {
		let { rootName: n, rootKey: r } = e[0], i = Jx(e), a = this.state.musicDirectories.find((e) => e.pathKey === r), o = Date.now();
		if (a?.status === "importing") return {
			status: "duplicate",
			directoryId: a.id,
			name: a.name,
			path: a.path,
			trackCount: a.trackCount,
			added: 0,
			removed: 0,
			warningCount: a.warningCount,
			message: `「${a.name}」正在导入，请稍候。`
		};
		if (a && a.signature === i && a.status !== "error") return {
			status: "duplicate",
			directoryId: a.id,
			name: a.name,
			path: a.path,
			trackCount: a.trackCount,
			added: 0,
			removed: 0,
			warningCount: a.warningCount,
			message: `「${a.name}」已在音乐库中。`
		};
		let s = e.filter((e) => Hx.test(e.file.name)).sort((e, t) => e.relativePath.localeCompare(t.relativePath)), c = a?.id ?? this.createId(), l = {
			id: c,
			name: n,
			path: n,
			pathKey: r,
			signature: i,
			trackCount: a?.trackCount ?? 0,
			status: "importing",
			progress: {
				processed: 0,
				total: s.length
			},
			warningCount: 0,
			addedAt: a?.addedAt ?? o,
			updatedAt: o
		};
		if (this.commit({ musicDirectories: Yx(this.state.musicDirectories, l) }), !s.length) {
			let e = this.state.tracks.filter((e) => e.directoryId === c);
			return this.commitTrackChange(this.state.tracks.filter((e) => e.directoryId !== c), e, { musicDirectories: Yx(this.state.musicDirectories, {
				...l,
				trackCount: 0,
				status: "empty",
				progress: void 0,
				updatedAt: Date.now()
			}) }), {
				status: "empty",
				directoryId: c,
				name: n,
				path: n,
				trackCount: 0,
				added: 0,
				removed: e.length,
				warningCount: 0,
				message: `「${n}」中没有受支持的音频文件。`
			};
		}
		let u = /* @__PURE__ */ new Map();
		if (a) for (let e of this.state.tracks) e.directoryId === c && u.set(e.relativePath, e);
		let d = () => t === this.importRevision && this.state.musicDirectories.some((e) => e.id === c), f = () => ({
			status: "cancelled",
			directoryId: c,
			name: n,
			path: n,
			trackCount: 0,
			added: 0,
			removed: 0,
			warningCount: 0,
			message: `「${n}」的导入已取消。`
		}), p = [], m = [], h = 0;
		try {
			for (let e = 0; e < s.length && d(); e += Ux) {
				let t = s.slice(e, e + Ux), n = await Promise.allSettled(t.map(async (e) => {
					let t = u.get(e.relativePath);
					return t && t.sizeBytes === e.file.size && t.mtimeMs === e.file.lastModified ? {
						track: t,
						reused: !0,
						warning: void 0
					} : {
						...await this.createTrack(e.file, e.relativePath, c),
						reused: !1
					};
				}));
				for (let e of n) {
					if (e.status === "rejected") continue;
					let t = e.value;
					p.push(t.track), t.reused || (m.push(t.track), t.warning && (h += 1));
				}
				if (!d()) break;
				let r = n.find((e) => e.status === "rejected");
				if (r) throw r.reason;
				this.commit({ musicDirectories: Yx(this.state.musicDirectories, {
					...l,
					progress: {
						processed: p.length,
						total: s.length
					},
					warningCount: h
				}) });
			}
		} catch (e) {
			if (this.revokeTracks(m), !d()) return f();
			let t = Xx(e);
			return this.commit({ musicDirectories: Yx(this.state.musicDirectories, {
				...l,
				trackCount: a?.trackCount ?? 0,
				status: "error",
				progress: void 0,
				error: t,
				updatedAt: Date.now()
			}) }), {
				status: "error",
				directoryId: c,
				name: n,
				path: n,
				trackCount: a?.trackCount ?? 0,
				added: 0,
				removed: 0,
				warningCount: 0,
				message: `无法读取「${n}」：${t}`
			};
		}
		if (!d()) return this.revokeTracks(m), f();
		let g = Ix(e);
		for (let e of p) {
			let t = Lx(g, e.relativePath);
			e.sidecar = t ? {
				file: t.file,
				name: t.name
			} : void 0;
		}
		let _ = new Set(p.map((e) => e.id)), v = a ? this.state.tracks.filter((e) => e.directoryId === c && !_.has(e.id)) : [], y = this.state.tracks.filter((e) => e.directoryId !== c), b = this.state.tracks.findIndex((e) => e.directoryId === c), x = b < 0 ? y.length : Math.min(b, y.length), S = [
			...y.slice(0, x),
			...p,
			...y.slice(x)
		], C = new Set(u.keys()), w = p.filter((e) => !C.has(e.relativePath)).length;
		this.commitTrackChange(S, v, { musicDirectories: Yx(this.state.musicDirectories, {
			...l,
			trackCount: p.length,
			status: "ready",
			progress: void 0,
			error: void 0,
			warningCount: h,
			updatedAt: Date.now()
		}) }), p.length && await this.autoPlayImport(p[0].id);
		let T = a ? w || v.length ? `新增 ${w} 首，移除 ${v.length} 首，现共 ${p.length} 首。` : `已重新扫描，共 ${p.length} 首。` : `已添加 ${w} 首。`;
		return {
			status: a ? "refreshed" : "added",
			directoryId: c,
			name: n,
			path: n,
			trackCount: p.length,
			added: w,
			removed: v.length,
			warningCount: h,
			message: `${a ? "已更新" : "已添加"}「${n}」：${T}${h ? ` ${h} 个文件读取异常，已按文件名回退。` : ""}`
		};
	}
	async createTrack(e, t, n) {
		let r, i = await yx(e, { duration: !0 }).catch((e) => {
			r = Xx(e);
		}), a = i?.format.duration, o = xx(i?.common.picture?.filter((e) => /^image\//i.test(e.format))), s = this.createId(), c = URL.createObjectURL(e), l;
		try {
			o?.data.byteLength && (l = URL.createObjectURL(new Blob([new Uint8Array(o.data)], { type: o.format })));
		} catch (e) {
			throw URL.revokeObjectURL(c), e;
		}
		return {
			track: {
				id: s,
				name: e.name,
				title: i?.common.title?.trim() || e.name.replace(/\.[^.]+$/, "") || e.name,
				artist: i?.common.artist?.trim() || i?.common.artists?.map((e) => e.trim()).filter(Boolean).join("、") || "未知歌手",
				album: i?.common.album?.trim() || "",
				cover: l,
				coverMimeType: o?.format,
				duration: typeof a == "number" && Number.isFinite(a) ? a : 0,
				url: c,
				directoryId: n,
				relativePath: t,
				sizeBytes: e.size,
				mtimeMs: e.lastModified,
				file: e
			},
			warning: r
		};
	}
	async autoPlayImport(e) {
		if (!this.state.autoPlayOnImport || this.state.status !== "idle") return;
		let t = this.state.tracks.findIndex((t) => t.id === e);
		t < 0 || await this.playAt(t);
	}
	async playAt(e) {
		this.playbackQueue = [], await this.playTrack(e);
	}
	async playAlbum(e) {
		let t = [...new Set(e)].map((e) => this.state.tracks[e]).filter((e) => !!e);
		t.length && (this.playbackQueue = t, await this.playTrack(this.state.tracks.indexOf(t[0])));
	}
	async playTrack(e) {
		let t = this.state.tracks[e];
		if (!t) return;
		let n = ++this.playbackRevision;
		if (this.wantsPlayback = !0, this.commit({
			current: e,
			playing: !1,
			status: "loading",
			duration: t.duration,
			position: 0,
			error: null
		}), this.clockAnchor = this.now(), this.emit({
			type: "track.changed",
			track: this.toPublicTrack(t),
			queueRevision: this.state.queueRevision
		}), this.emit({
			type: "state.changed",
			state: this.state.status
		}), n !== this.playbackRevision || this.resetting) return;
		let r = this.ensureEngine();
		this.applyVolume(), await r.load({
			id: t.id,
			url: t.url,
			durationHint: t.duration
		}, { autoplay: !0 }), n !== this.playbackRevision || this.resetting || r.getSnapshot().phase === "error" && (this.wantsPlayback = !1);
	}
	async play(e) {
		if (e?.trackId) {
			await this.queue.play({ trackId: e.trackId });
			return;
		}
		if (this.state.current < 0) {
			this.state.tracks.length && await this.playAt(0);
			return;
		}
		let t = this.ensureEngine();
		if (this.applyVolume(), t.getSnapshot().trackId !== this.state.tracks[this.state.current]?.id) {
			await this.playAt(this.state.current);
			return;
		}
		let n = ++this.playbackRevision;
		this.wantsPlayback = !0, this.commit({
			status: "loading",
			playing: !1,
			error: null
		}), this.emit({
			type: "state.changed",
			state: this.state.status
		}), await t.play(), n !== this.playbackRevision || this.resetting || t.getSnapshot().phase === "error" && (this.wantsPlayback = !1);
	}
	async pause() {
		this.playbackRevision += 1, this.wantsPlayback = !1;
		let e = this.getClock().positionSeconds;
		this.commit({
			playing: !1,
			status: this.state.current < 0 ? "idle" : "paused",
			position: e
		}), this.clockAnchor = this.now(), this.emit({
			type: "state.changed",
			state: this.state.status
		}), await this.engine?.pause();
	}
	async stop() {
		this.playbackRevision += 1, this.wantsPlayback = !1, this.commit({
			playing: !1,
			status: this.state.current < 0 ? "idle" : "stopped",
			position: 0
		}), this.clockAnchor = this.now(), this.emit({
			type: "state.changed",
			state: this.state.status
		}), this.engine?.stop();
	}
	async toggle() {
		this.wantsPlayback || this.state.status === "playing" || this.state.status === "buffering" ? await this.pause() : await this.play();
	}
	async next() {
		if (!this.state.tracks.length) return;
		let e = this.state.tracks[this.state.current], t = e ? this.playbackQueue.indexOf(e) : -1;
		if (t >= 0) {
			let e = this.playbackQueue[(t + 1) % this.playbackQueue.length], n = this.state.tracks.indexOf(e);
			if (n >= 0) {
				await this.playTrack(n);
				return;
			}
		}
		this.playbackQueue = [], await this.playTrack((this.state.current + 1) % this.state.tracks.length);
	}
	async previous() {
		if (!this.state.tracks.length) return;
		let e = this.state.tracks[this.state.current], t = e ? this.playbackQueue.indexOf(e) : -1;
		if (t >= 0) {
			let e = this.playbackQueue[(t - 1 + this.playbackQueue.length) % this.playbackQueue.length], n = this.state.tracks.indexOf(e);
			if (n >= 0) {
				await this.playTrack(n);
				return;
			}
		}
		this.playbackQueue = [], await this.playTrack((this.state.current - 1 + this.state.tracks.length) % this.state.tracks.length);
	}
	async seek(e) {
		if (!Number.isFinite(e)) throw TypeError("seek seconds must be finite");
		let t = this.engine;
		if (!t) return this.getProgress();
		let n = t.getSnapshot(), r = this.state.tracks[this.state.current]?.duration || n.duration || 0, i = Math.max(0, Math.min(e, r)), a = t.seek(i);
		this.commit({ position: i }), this.clockAnchor = this.now();
		let o = this.getProgress();
		return this.emit({
			type: "progress",
			progress: o,
			clock: this.getClock()
		}), await a, o;
	}
	setVolume(e) {
		let t = typeof e == "number" ? { volume: e } : e;
		if (t.volume !== void 0) {
			if (!Number.isFinite(t.volume)) throw TypeError("volume must be finite");
			let e = Math.max(0, Math.min(1, t.volume));
			this.state = {
				...this.state,
				volume: e,
				lastVolume: e > 0 ? e : this.state.lastVolume,
				muted: t.muted ?? e === 0
			};
		} else this.state = {
			...this.state,
			muted: t.muted
		};
		this.state.revision += 1, this.applyVolume(), this.notifyState(), this.emit({
			type: "volume.changed",
			volume: this.getVolume()
		});
	}
	setMuted(e) {
		this.setVolume({ muted: e });
	}
	setFadeEnabled(e) {
		this.commit({ fadeEnabled: e }), this.engine?.setFadeEnabled(e);
	}
	setAutoPlayOnImport(e) {
		this.state.autoPlayOnImport !== e && this.commit({ autoPlayOnImport: e });
	}
	async dispose() {
		let e = [...this.activeImports];
		this.importRevision += 1, this.resetting = !0, this.clearMedia();
		let t = this.detachEngine();
		this.startSession(), this.state = Bx(), this.clockAnchor = this.now(), this.resetting = !1, this.notifyState(), this.emit({
			type: "track.changed",
			track: null,
			queueRevision: 0
		}), this.emit({
			type: "state.changed",
			state: "idle"
		}), await Promise.all([t, Promise.allSettled(e)]);
	}
	async observeHostBoot(e) {
		if (!e || e === this.hostBoot) return;
		let t = this.hostBoot === void 0;
		if (this.hostBoot = e, t) return;
		let n = [...this.activeImports];
		this.importRevision += 1, this.resetting = !0, this.clearMedia();
		let r = this.detachEngine(), { volume: i, muted: a, lastVolume: o, fadeEnabled: s, autoPlayOnImport: c } = this.state;
		this.startSession(), this.state = {
			...Bx(),
			volume: i,
			muted: a,
			lastVolume: o,
			fadeEnabled: s,
			autoPlayOnImport: c
		}, this.clockAnchor = this.now(), this.resetting = !1, this.notifyState(), this.emit({
			type: "track.changed",
			track: null,
			queueRevision: 0
		}), this.emit({
			type: "state.changed",
			state: "idle"
		}), await Promise.all([r, Promise.allSettled(n)]);
	}
	startSession() {
		this.sessionId = this.createId(), this.eventSequence = 0;
	}
	ensureEngine() {
		if (this.engine) return this.engine;
		let e = this.createAudioEngine();
		return this.engine = e, e.setFadeEnabled(this.state.fadeEnabled), this.applyVolume(), this.unsubscribeEngine = e.subscribe((t) => {
			this.handleEngineSnapshot(e, t);
		}), e;
	}
	async detachEngine() {
		let e = this.engine;
		e && (this.unsubscribeEngine?.(), this.unsubscribeEngine = void 0, this.engine = void 0, this.lastEngineSnapshot = void 0, await e.dispose());
	}
	handleEngineSnapshot(e, t) {
		if (e !== this.engine || this.resetting) return;
		let n = this.state.tracks[this.state.current]?.id;
		if (t.trackId !== n || !t.trackId && this.wantsPlayback) return;
		let r = this.state, i = this.lastEngineSnapshot;
		this.lastEngineSnapshot = t;
		let a = t.trackId !== i?.trackId, o = a || t.position !== i?.position, s = t.duration > 0 && (a || t.duration !== i?.duration), c = o && r.position !== t.position, l = s && r.duration !== t.duration, u = t.phase === "playing" ? "playing" : t.phase === "buffering" ? "buffering" : t.phase === "loading" ? "loading" : t.phase === "error" ? "error" : t.phase === "idle" || t.phase === "closed" ? r.current < 0 ? "idle" : "stopped" : "paused", d = r.status !== u || r.playing !== (t.phase === "playing"), f = t.error ? {
			code: t.error.code,
			message: t.error.message,
			fatal: !1
		} : null, p = r.error?.code !== f?.code || r.error?.message !== f?.message;
		if (t.phase === "error" && (this.wantsPlayback = !1), this.state = {
			...r,
			position: o ? t.position : r.position,
			duration: s ? t.duration : r.duration,
			playing: t.phase === "playing",
			status: u,
			error: f,
			revision: r.revision + 1
		}, (c || d) && (this.clockAnchor = this.now()), this.notifyState(), (c || l) && this.emit({
			type: "progress",
			progress: this.getProgress(),
			clock: this.getClock()
		}), p && f && this.emit({
			type: "error",
			error: f
		}), d && this.emit({
			type: "state.changed",
			state: u
		}), t.phase === "ended") {
			this.wantsPlayback = !1;
			let e = r.tracks[r.current];
			e && this.emit({
				type: "ended",
				track: this.toPublicTrack(e)
			}), this.next();
		}
	}
	clearMedia() {
		this.playbackRevision += 1, this.wantsPlayback = !1, this.playbackQueue = [], this.stopMedia(), this.revokeTracks(this.state.tracks);
	}
	stopMedia() {
		let e = this.resetting;
		this.resetting = !0;
		try {
			this.engine?.stop(), this.lastEngineSnapshot = void 0;
		} finally {
			this.resetting = e;
		}
	}
	commit(e) {
		this.state = {
			...this.state,
			...e,
			queueRevision: e.tracks ? this.state.queueRevision + 1 : this.state.queueRevision,
			revision: this.state.revision + 1
		}, this.notifyState();
	}
	commitTrackChange(e, t, n = {}) {
		let r = this.state.tracks[this.state.current], i = new Set(t.map((e) => e.id)), a = !!r && i.has(r.id), o = {
			...n,
			tracks: e
		};
		if (a) {
			this.playbackRevision += 1, this.wantsPlayback = !1, this.stopMedia(), this.playbackQueue = [];
			let t = e.length ? Math.min(Math.max(this.state.current, 0), e.length - 1) : -1;
			o = {
				...o,
				current: t,
				playing: !1,
				status: e.length ? "stopped" : "idle",
				position: 0,
				duration: e[t]?.duration ?? 0,
				error: null
			};
		} else if (r) {
			let t = new Set(e);
			o.current = t.has(r) ? e.indexOf(r) : e.findIndex((e) => e.id === r.id), this.playbackQueue = this.playbackQueue.filter((e) => t.has(e));
		}
		this.commit(o), this.revokeTracks(t), this.emit({
			type: "queue.changed",
			revision: this.state.queueRevision
		}), a && (this.emit({
			type: "track.changed",
			track: this.getCurrentTrack(),
			queueRevision: this.state.queueRevision
		}), this.emit({
			type: "state.changed",
			state: this.state.status
		}));
	}
	notifyState() {
		for (let e of [...this.stateListeners]) e(this.state);
	}
	emit(e) {
		this.eventSequence += 1;
		let t = {
			...e,
			...e.type === "error" ? { error: this.toPublicError(e.error) } : {},
			sessionId: this.sessionId,
			sequence: this.eventSequence,
			emittedAt: Date.now()
		};
		for (let e of [...this.eventListeners]) if (!e.events || e.events.includes(t.type)) try {
			e.listener(t);
		} catch (e) {
			typeof reportError == "function" ? reportError(e) : console.error(e);
		}
	}
	applyVolume() {
		this.engine?.setVolume(this.state.muted ? 0 : this.state.volume);
	}
	clampPosition(e) {
		return Number.isFinite(e) ? Math.max(0, Math.min(e, this.state.duration || Infinity)) : 0;
	}
	revokeTracks(e) {
		let t = /* @__PURE__ */ new Set();
		for (let n of e) t.add(n.url), n.cover && t.add(n.cover);
		for (let e of t) URL.revokeObjectURL(e);
	}
	toPublicTrack(e) {
		return {
			id: e.id,
			title: e.title,
			artist: e.artist,
			album: e.album,
			duration: e.duration,
			artwork: e.cover ? {
				id: e.id,
				mimeType: e.coverMimeType ?? "image/*"
			} : void 0,
			source: e.file ? {
				id: `audio:${e.id}`,
				kind: "audio"
			} : void 0
		};
	}
	toPublicError(e) {
		return e ? {
			code: e.code,
			message: e.message,
			fatal: e.fatal
		} : null;
	}
}, Hx = /\.(mp3|m4a|aac|ogg|opus|wav|flac|webm)$/i, Ux = 8, Wx = "所选目录";
function Gx(e) {
	return e.normalize("NFC").replace(/\\/g, "/").replace(/\/+$/, "").trim().toLowerCase();
}
function Kx(e) {
	let t = Array.from(e), n = t.some((e) => !!e.webkitRelativePath), r = [];
	for (let e of t) {
		let t = (e.webkitRelativePath || "").replace(/\\/g, "/"), i = t.indexOf("/"), a = i > 0 ? t.slice(0, i) : n ? "" : Wx;
		if (!a) continue;
		let o = i > 0 ? t.slice(i + 1) : t || e.name;
		r.push({
			file: e,
			relativePath: o,
			rootName: a,
			rootKey: Gx(a)
		});
	}
	return r;
}
function qx(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.rootKey);
		e ? e.push(n) : t.set(n.rootKey, [n]);
	}
	return [...t.values()];
}
function Jx(e) {
	let t = e.map((e) => `${e.relativePath.toLowerCase()}\u0000${e.file.size}\u0000${e.file.lastModified}`).sort(), n = 2166136261;
	for (let e of t) {
		for (let t = 0; t < e.length; t += 1) n ^= e.charCodeAt(t), n = Math.imul(n, 16777619);
		n ^= 31, n = Math.imul(n, 16777619);
	}
	return `${e.length.toString(36)}-${(n >>> 0).toString(36)}`;
}
function Yx(e, t) {
	let n = e.findIndex((e) => e.id === t.id);
	if (n < 0) return [...e, t];
	let r = [...e];
	return r[n] = t, r;
}
function Xx(e) {
	return e instanceof Error && e.message ? e.message : typeof e == "string" && e ? e : "无法读取音频文件";
}
// src/services/errors.ts
var Z = class extends Error {
	code;
	retryable;
	details;
	constructor(e, t, n = {}) {
		super(t), this.name = "ServiceError", this.code = e, this.retryable = n.retryable ?? !1, this.details = n.details;
	}
}, Q = class extends Z {
	name = "PlayerApiError";
}, Zx = class extends Z {
	name = "LyricsDocumentError";
}, Qx = class extends Z {
	name = "LibrarySourceError";
};
// src/services/register-service.ts
function $x(e, t, n) {
	let r = e.get?.(t, !1);
	if (r !== void 0) throw r !== n.api && n.dispose(), Error(`Service "${t}" is already provided in this scope; refusing to register twice.`);
	try {
		e.provide(t, n.api), e.effect(() => () => n.dispose());
	} catch (e) {
		throw n.dispose(), e;
	}
}
// src/services/player-api.ts
var eS = "player", tS = Object.freeze([
	"state.changed",
	"track.changed",
	"progress",
	"volume.changed",
	"queue.changed",
	"ended",
	"error"
]), nS = Object.freeze({
	read: !0,
	control: !0,
	queueWrite: !0,
	clock: !0
}), rS = new Set(tS);
function iS(e, t = {}) {
	let n = Object.freeze({ ...t.capabilities ?? nS }), r = /* @__PURE__ */ new Set(), i = !1, a = () => {
		if (i) throw new Q("PLUGIN_INACTIVE", "The player service has been unloaded; drop this reference and inject \"player\" again.");
	}, o = async (e, t) => {
		if (a(), !n[e]) throw new Q("PERMISSION_DENIED", `Player capability "${e}" is not granted.`);
		return t();
	}, s = (t) => {
		let n = uS(t, "trackId");
		if (!e.getState().tracks.some((e) => e.id === n)) throw new Q("NOT_FOUND", `Track "${n}" is not in the queue.`, { details: { trackId: n } });
		return n;
	};
	return {
		api: {
			version: 1,
			getCapabilities: async () => (a(), Object.freeze({ ...n })),
			getSnapshot: () => o("read", () => bS(e.getSnapshot())),
			getCurrentTrack: () => o("read", () => mS(e.getCurrentTrack())),
			getTrack: (t) => o("read", () => mS(e.getPublicTrack(uS(t?.trackId, "trackId")))),
			getTrackSources: (t) => o("read", () => {
				let n = uS(t?.trackId, "trackId");
				if (!e.getPublicTrack(n)) throw new Q("NOT_FOUND", `Track "${n}" is not in the queue.`, { details: { trackId: n } });
				return gS(e.getTrackSources(n));
			}),
			getPlaybackState: () => o("read", () => e.getPlaybackState()),
			getProgress: () => o("read", () => hS(e.getProgress())),
			getClock: () => o("clock", () => _S(e.getClock())),
			getVolume: () => o("read", () => vS(e.getVolume())),
			play: (t) => o("control", async () => {
				if (t?.trackId === void 0) {
					await e.play();
					return;
				}
				let n = s(t.trackId);
				await e.play({ trackId: n });
			}),
			pause: () => o("control", () => e.pause()),
			stop: () => o("control", () => e.stop()),
			next: () => o("control", () => e.next()),
			previous: () => o("control", () => e.previous()),
			seek: (t) => o("control", async () => {
				let n = fS(t?.seconds, "seconds");
				return hS(await e.seek(n));
			}),
			setVolume: (t) => o("control", () => {
				let n = lS(t);
				if (n.volume !== void 0 && (n.volume < 0 || n.volume > 1)) throw new Q("INVALID_ARGUMENT", "volume must be between 0 and 1.");
				e.setVolume(n);
			}),
			subscribe: (t) => {
				if (a(), !n.read) throw new Q("PERMISSION_DENIED", "Player capability \"read\" is not granted.");
				let i = t?.listener;
				if (typeof i != "function") throw new Q("INVALID_ARGUMENT", "subscribe requires a listener function.");
				let o = oS(t.events), s = e.subscribeEvents({
					events: o,
					listener: (e) => i(xS(e))
				}), c = !1, l, u = () => {
					c || (c = !0, s.unsubscribe());
				}, d = { close: () => {
					c || (u(), r.delete(d), l?.());
				} };
				if (t.scope) try {
					let e = t.scope.effect(() => u);
					typeof e == "function" && (l = e);
				} catch (e) {
					throw u(), e;
				}
				return r.add(d), {
					id: `player-event-subscription-${r.size}`,
					get closed() {
						return c;
					},
					unsubscribe() {
						d.close();
					}
				};
			},
			queue: {
				get: (t) => o("read", async () => yS(await e.queue.get(sS(t)))),
				play: (t) => o("queueWrite", async () => {
					await e.queue.play({ trackId: s(t?.trackId) });
				}),
				add: (t) => o("queueWrite", async () => {
					let n = pS(t?.trackIds).map(s);
					await e.queue.add({
						trackIds: n,
						position: cS(t.position)
					});
				}),
				remove: (t) => o("queueWrite", async () => {
					let n = pS(t?.trackIds).map((e) => uS(e, "trackIds[]"));
					await e.queue.remove({ trackIds: n });
				}),
				move: (t) => o("queueWrite", async () => {
					let n = s(t?.trackId), r = fS(t?.toIndex, "toIndex");
					await e.queue.move({
						trackId: n,
						toIndex: r
					});
				}),
				clear: (t) => o("queueWrite", async () => {
					let n = t?.keepCurrent;
					if (n !== void 0 && typeof n != "boolean") throw new Q("INVALID_ARGUMENT", "keepCurrent must be a boolean.");
					await e.queue.clear(n === void 0 ? void 0 : { keepCurrent: n });
				})
			}
		},
		dispose() {
			if (!i) {
				i = !0;
				for (let e of [...r]) e.close();
				r.clear();
			}
		}
	};
}
function aS(e, t) {
	$x(e, eS, t);
}
function oS(e) {
	if (e !== void 0) {
		if (!Array.isArray(e)) throw new Q("INVALID_ARGUMENT", "events must be an array of event types.");
		for (let t of e) if (typeof t != "string" || !rS.has(t)) throw new Q("INVALID_ARGUMENT", `Unknown player event type: ${String(t)}.`);
		return [...e];
	}
}
function sS(e) {
	let t = {};
	return e?.offset !== void 0 && (t.offset = fS(e.offset, "offset")), e?.limit !== void 0 && (t.limit = fS(e.limit, "limit")), t;
}
function cS(e) {
	if (e !== void 0) {
		if (e.kind === "end" || e.kind === "next") return { kind: e.kind };
		if (e.kind === "index") return {
			kind: "index",
			index: fS(e.index, "position.index")
		};
		throw new Q("INVALID_ARGUMENT", "Unknown queue position kind.");
	}
}
function lS(e) {
	if (!e || typeof e != "object") throw new Q("INVALID_ARGUMENT", "setVolume requires { volume } or { muted }.");
	let t = "volume" in e && e.volume !== void 0;
	if (t === ("muted" in e && e.muted !== void 0)) throw new Q("INVALID_ARGUMENT", "setVolume requires exactly one of volume or muted.");
	if (t) return { volume: dS(e.volume, "volume") };
	if (typeof e.muted != "boolean") throw new Q("INVALID_ARGUMENT", "muted must be a boolean.");
	return { muted: e.muted };
}
function uS(e, t) {
	if (typeof e != "string" || !e.trim()) throw new Q("INVALID_ARGUMENT", `${t} must be a non-empty string.`);
	return e;
}
function dS(e, t) {
	if (typeof e != "number" || !Number.isFinite(e)) throw new Q("INVALID_ARGUMENT", `${t} must be a finite number.`);
	return e;
}
function fS(e, t) {
	let n = dS(e, t);
	if (n < 0) throw new Q("INVALID_ARGUMENT", `${t} must not be negative.`);
	return n;
}
function pS(e) {
	if (!Array.isArray(e) || e.length === 0) throw new Q("INVALID_ARGUMENT", "trackIds must be a non-empty array.");
	return e;
}
function mS(e) {
	if (!e) return null;
	let t = { ...e };
	return t.artwork &&= Object.freeze({ ...t.artwork }), t.source &&= Object.freeze({ ...t.source }), Object.freeze(t);
}
function hS(e) {
	return Object.freeze({ ...e });
}
function gS(e) {
	return Object.freeze({
		audio: e.audio ? Object.freeze({ ...e.audio }) : null,
		lyricsSidecar: e.lyricsSidecar ? Object.freeze({ ...e.lyricsSidecar }) : null
	});
}
function _S(e) {
	return Object.freeze({ ...e });
}
function vS(e) {
	return Object.freeze({ ...e });
}
function yS(e) {
	let t = Object.freeze(e.items.map((e) => mS(e)));
	return Object.freeze({
		revision: e.revision,
		total: e.total,
		items: t
	});
}
function bS(e) {
	return Object.freeze({
		sessionId: e.sessionId,
		revision: e.revision,
		state: e.state,
		currentTrack: mS(e.currentTrack),
		progress: hS(e.progress),
		clock: _S(e.clock),
		volume: vS(e.volume),
		queueRevision: e.queueRevision,
		error: e.error ? Object.freeze({ ...e.error }) : null
	});
}
function xS(e) {
	let t = {
		sessionId: e.sessionId,
		sequence: e.sequence,
		emittedAt: e.emittedAt
	};
	switch (e.type) {
		case "state.changed": return Object.freeze({
			...t,
			type: e.type,
			state: e.state
		});
		case "track.changed": return Object.freeze({
			...t,
			type: e.type,
			track: mS(e.track),
			queueRevision: e.queueRevision
		});
		case "progress": return Object.freeze({
			...t,
			type: e.type,
			progress: hS(e.progress),
			clock: _S(e.clock)
		});
		case "volume.changed": return Object.freeze({
			...t,
			type: e.type,
			volume: vS(e.volume)
		});
		case "queue.changed": return Object.freeze({
			...t,
			type: e.type,
			revision: e.revision
		});
		case "ended": return Object.freeze({
			...t,
			type: e.type,
			track: mS(e.track)
		});
		case "error": return Object.freeze({
			...t,
			type: e.type,
			error: Object.freeze({ ...e.error })
		});
	}
}
// src/services/desktop-media.ts
function SS(e) {
	let t = {
		track: null,
		playback: "stopped"
	}, n = !1, r = !1, i = !1, a = /* @__PURE__ */ new Set(), o = (e) => {
		t = e;
		for (let e of [...a]) try {
			e(t);
		} catch (e) {
			console.error(e);
		}
	}, s = e.subscribe({
		events: ["track.changed", "state.changed"],
		listener: (e) => {
			n || (e.type === "track.changed" && (r = !0), e.type === "state.changed" && (i = !0), o(CS(t, e)));
		}
	}), c = e.getSnapshot().then((e) => {
		n || r && i || o({
			track: r ? t.track : wS(e.currentTrack),
			playback: i ? t.playback : TS(e.state)
		});
	}).catch((e) => {
		console.warn("无法读取播放器初始状态", e);
	}), l = () => {
		if (n) throw Error("Desktop media session is inactive");
	};
	return {
		id: "local-player",
		async getState() {
			return l(), await c, l(), t;
		},
		subscribe(e) {
			return l(), a.add(e), () => a.delete(e);
		},
		play: async () => {
			l(), await e.play();
		},
		pause: async () => {
			l(), await e.pause();
		},
		stop: async () => {
			l(), await e.stop();
		},
		previous: async () => {
			l(), await e.previous();
		},
		next: async () => {
			l(), await e.next();
		},
		dispose() {
			n || (n = !0, a.clear(), s.unsubscribe());
		}
	};
}
function CS(e, t) {
	return t.type === "state.changed" ? {
		...e,
		playback: TS(t.state)
	} : t.type === "track.changed" ? {
		...e,
		track: wS(t.track)
	} : e;
}
function wS(e) {
	if (!e) return null;
	let t = e.artist.trim();
	return {
		id: e.id,
		title: e.title,
		...t ? { artist: t } : {}
	};
}
function TS(e) {
	return e === "playing" || e === "paused" || e === "loading" ? e : e === "buffering" ? "loading" : "stopped";
}
// src/services/lyrics-document.ts
var ES = 2e4, DS = 2e3;
function $(e, t) {
	throw new Zx("INVALID_ARGUMENT", `Invalid lyrics document at ${e}: ${t}`, { details: { path: e } });
}
function OS(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function kS(e, t) {
	return typeof e == "number" && Number.isFinite(e) || $(t, "expected a finite number"), e;
}
function AS(e, t) {
	return typeof e != "string" && $(t, "expected a string"), e;
}
function jS(e) {
	if (OS(e) || $("$", "expected an object"), e.version !== 1) throw new Zx("VERSION_MISMATCH", `Unsupported lyrics document version: ${JSON.stringify(e.version)}`, { details: { version: String(e.version) } });
	typeof e.timed != "boolean" && $("$.timed", "expected a boolean");
	let t = e.timed, n = kS(e.offsetSeconds, "$.offsetSeconds"), r = e.lines;
	if (Array.isArray(r) || $("$.lines", "expected an array"), r.length > 2e4) throw new Zx("RESOURCE_EXHAUSTED", `Lyrics document has ${r.length} lines; the limit is ${ES}.`, { details: { limit: ES } });
	let i = [], a = -Infinity;
	r.forEach((e, n) => {
		let o = `$.lines[${n}]`;
		OS(e) || $(o, "expected an object");
		let s = kS(e.at, `${o}.at`);
		t ? (s < a && $(`${o}.at`, "lines must be ordered by at"), a = s) : s !== 0 && $(`${o}.at`, "untimed lyrics must use at = 0 for every line");
		let c;
		e.end !== void 0 && (t || $(`${o}.end`, "untimed lyrics cannot carry end times"), c = kS(e.end, `${o}.end`), c < s && $(`${o}.end`, "end must not be smaller than at"));
		let l = r[n + 1], u = t && OS(l) ? kS(l.at, `$.lines[${n + 1}].at`) : void 0;
		c !== void 0 && u !== void 0 && c > u && $(`${o}.end`, "end must not exceed the next line");
		let d;
		if (e.words !== void 0) {
			if (t || $(`${o}.words`, "untimed lyrics cannot carry word timings"), Array.isArray(e.words) || $(`${o}.words`, "expected an array"), e.words.length > 2e3) throw new Zx("RESOURCE_EXHAUSTED", `Line ${n} has ${e.words.length} words; the limit is ${DS}.`, { details: { limit: DS } });
			let r = c ?? u ?? Infinity, i = -Infinity;
			d = e.words.map((e, t) => {
				let n = `${o}.words[${t}]`;
				OS(e) || $(n, "expected an object");
				let a = kS(e.at, `${n}.at`), c = kS(e.end, `${n}.end`);
				return c < a && $(`${n}.end`, "end must not be smaller than at"), a < s && $(`${n}.at`, "word must not start before its line"), a < i && $(`${n}.at`, "words must be ordered by at"), c > r && $(`${n}.end`, "word must not end after its line"), i = a, Object.freeze({
					at: a,
					end: c,
					text: AS(e.text, `${n}.text`)
				});
			}), Object.freeze(d);
		}
		i.push(Object.freeze({
			at: s,
			...c === void 0 ? {} : { end: c },
			text: AS(e.text, `${o}.text`),
			...d === void 0 ? {} : { words: Object.freeze(d) }
		}));
	});
	let o = e.language === void 0 ? void 0 : AS(e.language, "$.language"), s = e.sourceId === void 0 ? void 0 : AS(e.sourceId, "$.sourceId");
	return Object.freeze({
		version: 1,
		timed: t,
		lines: Object.freeze(i),
		offsetSeconds: n,
		...o === void 0 ? {} : { language: o },
		...s === void 0 ? {} : { sourceId: s }
	});
}
// src/services/lyrics-service.ts
var MS = "lyrics";
function NS(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = Math.max(0, Math.trunc(e.cacheSize ?? 32)), a = e.timeoutMs ?? 3e3, o = e.onProviderError ?? RS, s = 0, c = 0, l = !1, u = () => {
		if (l) throw new Z("PLUGIN_INACTIVE", "The lyrics service has been unloaded; drop this reference and inject \"lyrics\" again.");
	}, d = () => {
		c += 1, n.clear();
	}, f = {
		register: (e, n) => {
			if (u(), PS(e), t.has(e.id)) throw new Z("INVALID_ARGUMENT", `Lyrics provider "${e.id}" is already registered.`, { details: { providerId: e.id } });
			let r = {
				provider: e,
				order: ++s
			};
			t.set(e.id, r), d();
			let i = !1, a, o = () => {
				i || (i = !0, t.get(e.id) === r && (t.delete(e.id), d()));
			}, c = () => {
				i || (o(), a?.());
			};
			if (n?.scope) try {
				let e = n.scope.effect(() => o);
				typeof e == "function" && (a = e);
			} catch (e) {
				throw o(), e;
			}
			return c;
		},
		getForTrack: async (t) => {
			u();
			let i = FS(t?.trackId), a = await e.player.getTrack({ trackId: i });
			if (!a) throw new Z("NOT_FOUND", `Track "${i}" is not in the queue.`, { details: { trackId: i } });
			u();
			let o = n.get(i), s = await e.player.getSnapshot().then((e) => e.queueRevision);
			if (o && o.providerRevision === c && o.queueRevision === s) return n.delete(i), n.set(i, o), o.document;
			let d = c, f = `${d}\u0000${s}\u0000${i}`, h = r.get(f);
			if (h) return h;
			let g = p(a, d).then((e) => (e && !l && c === d && m(i, d, s, e), e)).finally(() => r.delete(f));
			return r.set(f, g), g;
		}
	};
	async function p(n, r) {
		let i, a;
		try {
			let t = await e.player.getTrackSources({ trackId: n.id });
			i = t.audio ?? void 0, a = t.lyricsSidecar ?? void 0;
		} catch (e) {
			if (!(e instanceof Z && e.code === "NOT_FOUND")) throw e;
		}
		let s = [...t.values()].sort((e, t) => t.provider.priority - e.provider.priority || e.order - t.order);
		for (let { provider: e } of s) {
			if (l) return null;
			let t;
			try {
				let r = await LS(e.get({
					track: n,
					source: i,
					lyricsSource: a
				}), h(e));
				if (!r) continue;
				t = jS(r);
			} catch (t) {
				o({
					providerId: e.id,
					trackId: n.id,
					error: t
				});
				continue;
			}
			return t.sourceId ? t : Object.freeze({
				...t,
				sourceId: e.id
			});
		}
		return null;
	}
	function m(e, t, r, a) {
		if (i !== 0) for (n.delete(e), n.set(e, {
			providerRevision: t,
			queueRevision: r,
			document: a
		}); n.size > i;) {
			let e = n.keys().next();
			if (e.done) break;
			n.delete(e.value);
		}
	}
	function h(e) {
		return e.timeoutMs ?? a;
	}
	return {
		api: f,
		dispose() {
			l || (l = !0, t.clear(), n.clear(), r.clear(), d());
		}
	};
}
function PS(e) {
	if (!e || typeof e != "object") throw new Z("INVALID_ARGUMENT", "Lyrics provider must be an object.");
	if (typeof e.id != "string" || !/^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/.test(e.id)) throw new Z("INVALID_ARGUMENT", "Lyrics provider id must be 1-128 chars of [A-Za-z0-9._:-] and start alphanumeric.");
	if (typeof e.priority != "number" || !Number.isFinite(e.priority)) throw new Z("INVALID_ARGUMENT", "Lyrics provider priority must be a finite number.");
	if (e.timeoutMs !== void 0 && (typeof e.timeoutMs != "number" || !Number.isFinite(e.timeoutMs) || e.timeoutMs < 0)) throw new Z("INVALID_ARGUMENT", "Lyrics provider timeoutMs must be a non-negative number.");
	if (typeof e.get != "function") throw new Z("INVALID_ARGUMENT", "Lyrics provider must implement get().");
}
function FS(e) {
	if (typeof e != "string" || !e.trim()) throw new Z("INVALID_ARGUMENT", "trackId must be a non-empty string.");
	return e;
}
function IS(e) {
	return Number.isFinite(e) && e > 0 ? e : 0;
}
function LS(e, t) {
	let n = IS(t);
	return n ? new Promise((t, r) => {
		let i = setTimeout(() => {
			r(new Z("DEPENDENCY_UNAVAILABLE", `Lyrics provider timed out after ${n}ms.`, {
				retryable: !0,
				details: { timeoutMs: n }
			}));
		}, n);
		e.then((e) => {
			clearTimeout(i), t(e);
		}, (e) => {
			clearTimeout(i), r(e);
		});
	}) : e;
}
function RS({ providerId: e, trackId: t, error: n }) {
	let r = n instanceof Error ? n.message : String(n);
	console.warn(`[lyrics] provider "${e}" failed for ${t}: ${r}`);
}
function zS(e, t) {
	$x(e, MS, t);
}
// src/services/library-source-api.ts
var BS = "librarySource", VS = 8388608, HS = /^(audio|lyrics-sidecar):([A-Za-z0-9_-]{1,128})$/;
function US(e) {
	let t = /* @__PURE__ */ new Set(), n = !1, r = () => {
		if (n) throw new Z("PLUGIN_INACTIVE", "The library source service has been unloaded; drop this reference and inject \"librarySource\" again.");
	};
	return {
		api: { async open(n, i) {
			r();
			let a = WS(n), o = e.resolve(a.trackId, a.kind);
			if (!o) throw new Qx("NOT_FOUND", `No authorized ${a.kind} source for track "${a.trackId}".`, { details: { handleId: n.id } });
			let s = new GS(o, () => t.delete(s));
			if (t.add(s), i?.scope) try {
				i.scope.effect(() => () => s.close());
			} catch (e) {
				throw s.close(), e;
			}
			return s;
		} },
		dispose() {
			if (!n) {
				n = !0;
				for (let e of [...t]) e.close();
				t.clear();
			}
		}
	};
}
function WS(e) {
	if (!e || typeof e != "object") throw new Qx("INVALID_ARGUMENT", "Track source handle must be an object.");
	let { id: t, kind: n } = e;
	if (n !== "audio" && n !== "lyrics-sidecar") throw new Qx("INVALID_ARGUMENT", "Unknown track source kind.");
	if (typeof t != "string") throw new Qx("INVALID_ARGUMENT", "Track source handle id must be a string.");
	let r = HS.exec(t);
	if (!r || r[1] !== n) throw new Qx("INVALID_ARGUMENT", `Malformed track source handle: ${t}`, { details: { handleId: t } });
	return {
		kind: n,
		trackId: r[2]
	};
}
var GS = class {
	blob;
	closed = !1;
	release;
	constructor(e, t) {
		this.blob = e, this.release = t;
	}
	async size() {
		return this.current().size;
	}
	async read(e, t) {
		let n = this.current(), r = KS(e), i = qS(t);
		if (i > 8388608) throw new Qx("RESOURCE_EXHAUSTED", `read() is limited to ${VS} bytes per call.`, { details: {
			length: i,
			limit: VS
		} });
		if (i === 0 || r >= n.size) return /* @__PURE__ */ new Uint8Array();
		let a = Math.min(r + i, n.size);
		try {
			return new Uint8Array(await n.slice(r, a).arrayBuffer());
		} catch (e) {
			throw new Qx("INTERNAL_ERROR", "Failed to read track source bytes.", {
				retryable: !0,
				details: { message: e instanceof Error ? e.message : String(e) }
			});
		}
	}
	close() {
		this.closed || (this.closed = !0, this.blob = null, this.release());
	}
	current() {
		if (this.closed || !this.blob) throw new Qx("PLUGIN_INACTIVE", "This track source reader is closed.", { details: { reason: "closed" } });
		return this.blob;
	}
};
function KS(e) {
	if (typeof e != "number" || !Number.isFinite(e) || e < 0) throw new Qx("INVALID_ARGUMENT", "offset must be a non-negative finite number.");
	return Math.trunc(e);
}
function qS(e) {
	if (typeof e != "number" || !Number.isFinite(e) || e < 0) throw new Qx("INVALID_ARGUMENT", "length must be a non-negative finite number.");
	return Math.trunc(e);
}
function JS(e, t) {
	$x(e, BS, t);
}
// src/services/footer-actions.ts
var YS = "footerActions";
function XS() {
	let e = re([]), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), r = 0, i = !1;
	function a() {
		if (i) throw Error("Footer actions service is inactive");
	}
	function o() {
		e.set([...t.values()].sort((e, t) => (e.action.order ?? 0) - (t.action.order ?? 0) || e.sequence - t.sequence).filter(({ action: e }) => e.visible !== !1).map(({ action: e }) => e));
	}
	function s(e, n) {
		if (a(), ZS(e), t.has(e.id)) throw Error(`Duplicate footer action: ${e.id}`);
		let i = {
			action: { ...e },
			sequence: ++r
		};
		t.set(e.id, i);
		let s = !0, c = () => {
			s && (s = !1, t.get(e.id) === i && (t.delete(e.id), o()));
		};
		if (n?.scope) try {
			n.scope.effect(() => c);
		} catch (e) {
			throw c(), e;
		}
		return o(), c;
	}
	function c(e, n) {
		a();
		let r = t.get(e);
		if (!r) throw Error(`Unknown footer action: ${e}`);
		let i = {
			...r.action,
			...n,
			id: e
		};
		ZS(i), r.action = i, o();
	}
	function l(e) {
		return a(), t.get(e)?.action;
	}
	return {
		api: {
			subscribe(t) {
				a();
				let r = e.subscribe(t);
				return i ? (r(), () => {}) : (n.add(r), () => {
					n.delete(r) && r();
				});
			},
			register: s,
			update: c,
			get: l
		},
		subscribe: e.subscribe,
		dispose() {
			if (!i) {
				i = !0;
				for (let e of n) e();
				n.clear(), t.clear(), e.set([]);
			}
		}
	};
}
function ZS(e) {
	if (!e || typeof e != "object") throw Error("无效的 PlayerFooter 按钮");
	if (typeof e.id != "string" || !e.id.trim() || e.id.length > 64) throw Error("PlayerFooter 按钮需要 1-64 个字符的 id");
	if (typeof e.label != "string" || !e.label.trim()) throw Error(`PlayerFooter 按钮 ${e.id} 需要 label`);
	if (typeof e.onClick != "function") throw Error(`PlayerFooter 按钮 ${e.id} 需要 onClick`);
	if (!e.icon || typeof e.icon != "function" && typeof e.icon != "object") throw Error(`PlayerFooter 按钮 ${e.id} 需要 icon`);
	for (let t of [
		"disabled",
		"visible",
		"pressed"
	]) if (e[t] !== void 0 && typeof e[t] != "boolean") throw Error(`PlayerFooter 按钮 ${e.id} 的 ${t} 必须是布尔值`);
	if (e.order !== void 0 && !Number.isFinite(e.order)) throw Error(`PlayerFooter 按钮 ${e.id} 的 order 无效`);
}
// src/shared/library-sync.ts
var QS = "local-player.librarySync";
function $S(e, t) {
	return JSON.stringify({
		id: e,
		paths: [...t]
	});
}
function eC(e) {
	let t = [...new Set(e.filter((e) => typeof e == "string" && e))], n = [], r = [], i = 16;
	for (let e of t) {
		let t = JSON.stringify(e).length + 1;
		r.length && (r.length >= 40 || i + t > 3800) && (n.push(r), r = [], i = 16), r.push(e), i += t;
	}
	return r.length && n.push(r), n;
}
// src/services/library-sync.ts
function tC(e) {
	let t = 0, n = Promise.resolve();
	return { notifyRemoved(r) {
		for (let i of eC(r)) {
			let r = $S(nC(t++), i);
			n = n.then(() => e?.setSetting(QS, r)).catch((e) => {
				console.warn("无法同步曲库删除记录", e);
			});
		}
		return n.then(() => void 0);
	} };
}
function nC(e) {
	return typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now().toString(36)}-${e.toString(36)}`;
}
// src/services/shortcut-signal.ts
function rC(e) {
	let t = !1, n = 0, r = !1;
	function i(t) {
		try {
			let n = t === "previous" ? e.previous() : e.next();
			Promise.resolve(n).catch((e) => {
				console.warn(`播放快捷键动作失败：${t}`, e);
			});
		} catch (e) {
			console.warn(`播放快捷键动作失败：${t}`, e);
		}
	}
	return {
		apply(e) {
			if (r || e === void 0) return;
			let { sequence: a, actions: o } = yb(e);
			if (!t) {
				t = !0, n = a;
				return;
			}
			if (a <= n) {
				a < n && (n = a);
				return;
			}
			let s = Math.max(0, a - o.length);
			if (n < s) {
				let e = o.at(-1);
				e && i(e);
			} else {
				let e = n - s;
				for (let t = e; t < o.length; t += 1) i(o[t]);
			}
			n = a;
		},
		dispose() {
			r = !0;
		}
	};
}
// src/services/track-files.ts
var iC = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.name = "TrackFileError", this.code = e;
	}
}, aC = 200;
function oC(e) {
	let t = e?.files, n = !!t && typeof t.pathFor == "function" && typeof t.reveal == "function" && typeof t.trash == "function";
	function r(e) {
		if (!n || !e.file) return null;
		try {
			let n = t.pathFor(e.file);
			return typeof n == "string" && n ? n : null;
		} catch {
			return null;
		}
	}
	return {
		available: n,
		async reveal(e) {
			if (!n) throw new iC("UNAVAILABLE", "当前宿主不支持打开文件夹");
			let i = r(e);
			if (!i) throw new iC("NO_PATH", "无法获取歌曲的本地路径");
			let a;
			try {
				a = await t.reveal(i);
			} catch (e) {
				throw new iC("FAILED", cC(e, "打开文件夹失败"));
			}
			if (!a.ok) throw new iC(a.code ?? "FAILED", lC(a.code, a.message));
		},
		async trash(e) {
			if (!n) return {
				removed: [],
				missingIds: [],
				paths: [],
				failures: e.map((e) => sC(e, "UNAVAILABLE", "当前宿主不支持删除本地文件"))
			};
			let i = e.map((e) => ({
				track: e,
				path: r(e)
			})), a = [], o = [];
			for (let e of i) e.path ? o.push({
				track: e.track,
				path: e.path
			}) : a.push(sC(e.track, "NO_PATH", "无法获取歌曲的本地路径"));
			if (!o.length) return {
				removed: [],
				missingIds: [],
				paths: [],
				failures: a
			};
			let s = [...new Set(o.map((e) => e.path))], c = [], l;
			for (let e = 0; e < s.length; e += aC) try {
				c.push(...await t.trash(s.slice(e, e + aC)));
			} catch (e) {
				l = cC(e, "移动到系统回收站失败");
				break;
			}
			let u = new Map(c.map((e) => [e.path, e])), d = [], f = [], p = [];
			for (let e of o) {
				let t = u.get(e.path);
				t ? t.ok || t.missing ? (d.push(e.track), p.push(e.path), t.missing && f.push(e.track.id)) : a.push(sC(e.track, t.code ?? "FAILED", lC(t.code, t.message))) : a.push(sC(e.track, "FAILED", l ?? "宿主没有返回删除结果"));
			}
			return {
				removed: d,
				missingIds: f,
				paths: p,
				failures: a
			};
		}
	};
}
function sC(e, t, n) {
	return {
		trackId: e.id,
		title: e.title,
		code: t,
		message: n
	};
}
function cC(e, t) {
	return e instanceof Error && e.message ? e.message : t;
}
function lC(e, t) {
	return e === "NOT_FOUND" ? "文件不存在，可能已被移动或删除" : e === "PERMISSION_DENIED" ? "没有权限操作该文件" : e === "INVALID_PATH" ? "文件路径无效" : t ? `文件操作失败：${t}` : "文件操作失败";
}
// src/tailwind.css?inline
var uC = "/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-ease:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;--color-black:#000;--color-white:#fff;--spacing:.25rem;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--radius-2xl:1rem;--ease-in-out:cubic-bezier(.4, 0, .2, 1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.inset-0{inset:0}.inset-2{inset:calc(var(--spacing) * 2)}.right-1\\.5{right:calc(var(--spacing) * 1.5)}.left-2\\.5{left:calc(var(--spacing) * 2.5)}.z-20{z-index:20}.z-50{z-index:50}.container{width:100%}@media (width>=40rem){.container{max-width:40rem}}@media (width>=48rem){.container{max-width:48rem}}@media (width>=64rem){.container{max-width:64rem}}@media (width>=80rem){.container{max-width:80rem}}@media (width>=96rem){.container{max-width:96rem}}.m-0{margin:0}.m-auto{margin:auto}.mx-auto{margin-inline:auto}.mt-1{margin-top:var(--spacing)}.mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.mb-3{margin-bottom:calc(var(--spacing) * 3)}.contents{display:contents}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-flex{display:inline-flex}.inline-grid{display:inline-grid}.table{display:table}.size-6{width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.size-9{width:calc(var(--spacing) * 9);height:calc(var(--spacing) * 9)}.size-12{width:calc(var(--spacing) * 12);height:calc(var(--spacing) * 12)}.h-1{height:var(--spacing)}.h-9{height:calc(var(--spacing) * 9)}.h-fit{height:fit-content}.h-full{height:100%}.max-h-\\[min\\(38rem\\,calc\\(100vh-2rem\\)\\)\\]{max-height:min(38rem,100vh - 2rem)}.min-h-0{min-height:0}.min-h-72{min-height:calc(var(--spacing) * 72)}.w-\\[min\\(40rem\\,calc\\(100vw-2rem\\)\\)\\]{width:min(40rem,100vw - 2rem)}.w-fit{width:fit-content}.w-full{width:100%}.max-w-88{max-width:calc(var(--spacing) * 88)}.max-w-\\[22rem\\]{max-width:22rem}.max-w-\\[24rem\\]{max-width:24rem}.min-w-0{min-width:0}.flex-1{flex:1}.flex-none{flex:none}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.border-collapse{border-collapse:collapse}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.resize{resize:both}.list-none{list-style-type:none}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.place-items-center{place-items:center}.content-center{align-content:center}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.justify-items-center{justify-items:center}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-2\\.5{gap:calc(var(--spacing) * 2.5)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-\\[inherit\\]{border-radius:inherit}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-xl{border-radius:var(--radius-xl)}.border{border-style:var(--tw-border-style);border-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.bg-black\\/55{background-color:#0000008c}@supports (color:color-mix(in lab, red, red)){.bg-black\\/55{background-color:color-mix(in oklab, var(--color-black) 55%, transparent)}}.object-cover{object-fit:cover}.p-0{padding:0}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.px-6{padding-inline:calc(var(--spacing) * 6)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\\.5{padding-block:calc(var(--spacing) * 2.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-8{padding-block:calc(var(--spacing) * 8)}.py-10{padding-block:calc(var(--spacing) * 10)}.pt-4{padding-top:calc(var(--spacing) * 4)}.pr-9{padding-right:calc(var(--spacing) * 9)}.pl-8{padding-left:calc(var(--spacing) * 8)}.text-center{text-align:center}.text-\\[0\\.8rem\\]{font-size:.8rem}.text-\\[0\\.72rem\\]{font-size:.72rem}.text-\\[0\\.74rem\\]{font-size:.74rem}.text-\\[0\\.76rem\\]{font-size:.76rem}.text-\\[0\\.78rem\\]{font-size:.78rem}.text-\\[0\\.85rem\\]{font-size:.85rem}.text-\\[0\\.86rem\\]{font-size:.86rem}.text-\\[0\\.92rem\\]{font-size:.92rem}.text-\\[0\\.95rem\\]{font-size:.95rem}.text-\\[1\\.05rem\\]{font-size:1.05rem}.text-\\[1\\.15rem\\]{font-size:1.15rem}.leading-\\[1\\.5\\]{--tw-leading:1.5;line-height:1.5}.leading-\\[1\\.6\\]{--tw-leading:1.6;line-height:1.6}.leading-\\[1\\.55\\]{--tw-leading:1.55;line-height:1.55}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-\\(--muted\\){color:var(--muted)}.text-white\\/92{color:#ffffffeb}@supports (color:color-mix(in lab, red, red)){.text-white\\/92{color:color-mix(in oklab, var(--color-white) 92%, transparent)}}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.shadow-\\[inset_0_1px_rgb\\(255_255_255\\/0\\.18\\)\\]{--tw-shadow:inset 0 1px var(--tw-shadow-color,#ffffff2e);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.backdrop-blur-\\[2px\\]{--tw-backdrop-blur:blur(2px);-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.backdrop-filter{-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.ease-in-out{--tw-ease:var(--ease-in-out);transition-timing-function:var(--ease-in-out)}.outline-none{--tw-outline-style:none;outline-style:none}.select-all{-webkit-user-select:all;user-select:all}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}@media not all and (width>=760px){.max-\\[760px\\]\\:w-full{width:100%}.max-\\[760px\\]\\:flex-col{flex-direction:column}.max-\\[760px\\]\\:items-start{align-items:flex-start}.max-\\[760px\\]\\:justify-between{justify-content:space-between}.max-\\[760px\\]\\:gap-3{gap:calc(var(--spacing) * 3)}}}@property --tw-rotate-x{syntax:\"*\";inherits:false}@property --tw-rotate-y{syntax:\"*\";inherits:false}@property --tw-rotate-z{syntax:\"*\";inherits:false}@property --tw-skew-x{syntax:\"*\";inherits:false}@property --tw-skew-y{syntax:\"*\";inherits:false}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-ordinal{syntax:\"*\";inherits:false}@property --tw-slashed-zero{syntax:\"*\";inherits:false}@property --tw-numeric-figure{syntax:\"*\";inherits:false}@property --tw-numeric-spacing{syntax:\"*\";inherits:false}@property --tw-numeric-fraction{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-backdrop-blur{syntax:\"*\";inherits:false}@property --tw-backdrop-brightness{syntax:\"*\";inherits:false}@property --tw-backdrop-contrast{syntax:\"*\";inherits:false}@property --tw-backdrop-grayscale{syntax:\"*\";inherits:false}@property --tw-backdrop-hue-rotate{syntax:\"*\";inherits:false}@property --tw-backdrop-invert{syntax:\"*\";inherits:false}@property --tw-backdrop-opacity{syntax:\"*\";inherits:false}@property --tw-backdrop-saturate{syntax:\"*\";inherits:false}@property --tw-backdrop-sepia{syntax:\"*\";inherits:false}@property --tw-ease{syntax:\"*\";inherits:false}";
// src/client.ts
function dC(e, t) {
	return (n, r) => Mb(n, {
		scope: t,
		view: e,
		get snapshot() {
			return r.snapshot;
		}
	});
}
var fC = {
	inject: [
		"navRail",
		"surfaces",
		"mediaSession",
		"runtimeSnapshot",
		"desktop"
	],
	apply(e) {
		let t = new Vx(), n = oC(e.desktop), i = tC(e.desktop);
		e.effect(() => () => t.dispose());
		let a = rC(t);
		e.effect(() => {
			a.apply(Eb(e.runtimeSnapshot.get()));
			let t = e.runtimeSnapshot.subscribe((e) => {
				a.apply(Eb(e));
			});
			return () => {
				t(), a.dispose();
			};
		}), e.effect(() => {
			let e = document.createElement("style");
			return e.dataset.plugin = "kem-local-player", e.textContent = uC, document.head.append(e), () => e.remove();
		});
		let o = iS(t);
		aS(e, o);
		let s = XS();
		$x(e, YS, s), zS(e, NS({ player: o.api })), JS(e, US({ resolve: (e, n) => t.resolveSourceBlob(e, n) }));
		let c = {
			player: r(t),
			service: t,
			footerActions: s,
			trackFiles: n,
			librarySync: i
		};
		e.navRail.add({
			id: "local-player",
			label: "本地播放器",
			icon: F,
			view: dC((e) => hb(e, {}), c)
		}), e.surfaces.register("footer", "local-player", dC(jb, c));
		let l = SS(o.api);
		try {
			e.mediaSession.registerPlayer(l);
		} catch (e) {
			throw l.dispose?.(), e;
		}
	}
};
export { fC as default };
