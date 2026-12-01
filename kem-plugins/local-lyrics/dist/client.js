import { r as e } from "./chunks/rolldown-runtime-QGRDbDUS.js";
import { a as t, t as n } from "./chunks/APEv2Parser-h-SBgNbA.js";
import { R as r, U as i, V as a, a as o, d as s, i as c, o as l, s as u, z as d } from "./chunks/BasicParser-jjr9GkrK.js";
import { r as f } from "./chunks/ID3v1Parser-DYtqIb4E.js";
import { i as p, r as m } from "./chunks/MediaFileType-CEkCNXub.js";
import { n as h, r as g, t as _ } from "./chunks/MetadataCollector-D4et_mvf.js";
import { t as v } from "./chunks/ID3v2Loader-C0ye6VO5.js";
import { t as y } from "./chunks/type-DUomsZZE.js";
import "svelte/internal/disclose-version";
import * as b from "svelte/internal/client";
// src/LyricsIcon.svelte
var x = b.from_svg("<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 6h9M4 11h6M4 16h7\"></path><path d=\"M17.5 4.5v8.2\"></path><circle cx=\"15.2\" cy=\"15.3\" r=\"2.4\"></circle><path d=\"M17.5 4.5c1.4.3 2.3.9 2.5 2\"></path></svg>");
function S(e, t) {
	let n = b.prop(t, "size", 3, 24);
	var r = x();
	b.template_effect(() => {
		b.set_attribute(r, "width", n()), b.set_attribute(r, "height", n());
	}), b.append(e, r);
}
// src/sync.ts
function C() {
	return typeof performance > "u" ? Date.now() : performance.now();
}
function w(e, t = C()) {
	if (!e) return 0;
	if (e.rate === 0) return e.positionSeconds;
	let n = Math.max(0, (t - e.anchorMonotonicMs) / 1e3);
	return Math.max(0, e.positionSeconds + n * e.rate);
}
var T = Object.freeze({
	index: -1,
	wordIndex: -1
});
function E(e, t, n = 0) {
	if (!e || !e.timed || !e.lines.length || !Number.isFinite(t) || !Number.isFinite(n)) return T;
	let r = t - e.offsetSeconds - n, i = e.lines, a = 0, o = i.length - 1, s = -1;
	for (; a <= o;) {
		let e = a + o >> 1;
		i[e].at <= r ? (s = e, a = e + 1) : o = e - 1;
	}
	if (s < 0) return T;
	let c = i[s];
	if (c.end !== void 0 && r > c.end) return T;
	let l = -1, u = c.words;
	if (u?.length) {
		let e = 0, t = u.length - 1;
		for (; e <= t;) {
			let n = e + t >> 1;
			u[n].at <= r ? (l = n, e = n + 1) : t = n - 1;
		}
	}
	return {
		index: s,
		wordIndex: l
	};
}
function ee(e, t) {
	return !e || t.index < 0 ? null : e.lines[t.index]?.text?.trim() || null;
}
function te(e, t) {
	if (!e?.timed || t.index < 0) return null;
	let n = e.lines, r = n[t.index]?.text?.trim();
	if (!r) return null;
	let i = n[t.index + 1]?.text?.trim();
	if (i && i !== r) return {
		current: r,
		adjacent: i,
		adjacentIsNext: !0
	};
	if (t.index + 1 < n.length) return {
		current: r,
		adjacent: null,
		adjacentIsNext: !0
	};
	let a = t.index > 0 ? n[t.index - 1]?.text?.trim() : "";
	return a && a !== r ? {
		current: r,
		adjacent: a,
		adjacentIsNext: !1
	} : {
		current: r,
		adjacent: null,
		adjacentIsNext: !0
	};
}
function ne(e, t, n = 0) {
	let r = e.lines[t];
	return !r || !Number.isFinite(n) ? null : Math.max(0, r.at + e.offsetSeconds + n);
}
// src/controller.ts
var D = Object.freeze({
	offsetSeconds: 0,
	desktopCaption: !0,
	lineMode: "single",
	captionLayout: "center",
	dimNextLine: !0,
	shrinkNextLine: !0
}), O = 500, k = Object.freeze({
	track: null,
	status: "idle",
	document: null,
	frame: T,
	position: 0,
	error: null,
	settings: D
});
function A(e, t, n = {}) {
	let r = k, i = 0, a = !1, o = !1, s = null, c = null, l = 0, u = 0, d = /* @__PURE__ */ new Set(), f = setInterval(() => void y(), Math.max(16, n.tickMs ?? 100));
	function p(e) {
		r = {
			...r,
			...e
		};
		for (let e of [...d]) try {
			e(r);
		} catch (e) {
			console.error(e);
		}
	}
	function m(e) {
		let t = re(e);
		if (t !== s) {
			s = t;
			try {
				n.caption?.(e);
			} catch {}
		}
	}
	function h(e) {
		a || (r.settings.desktopCaption ? m(j(r.document, e, r.settings, r.track)) : m(null));
	}
	async function g(e, n = !1) {
		if (a) return;
		if (e && !n && r.track?.id === e.id && r.status !== "error" && r.status !== "idle") {
			p({ track: e });
			return;
		}
		let o = ++i;
		if (c = null, l = 0, m(null), !e) p({
			track: null,
			status: "idle",
			document: null,
			frame: T,
			position: 0,
			error: null
		});
		else {
			p({
				track: e,
				status: "loading",
				document: null,
				frame: T,
				position: 0,
				error: null
			}), h(T);
			try {
				let n = await t.getForTrack({ trackId: e.id });
				if (a || o !== i) return;
				if (!n) {
					p({
						status: "empty",
						document: null,
						frame: T
					}), h(T);
					return;
				}
				p({
					status: "ready",
					document: n,
					frame: T
				}), await _();
			} catch (e) {
				if (a || o !== i) return;
				if (ie(e) === "NOT_FOUND") {
					p({
						track: null,
						status: "idle",
						document: null,
						frame: T,
						error: null
					}), h(T);
					return;
				}
				p({
					status: "error",
					document: null,
					frame: T,
					error: e instanceof Error ? e.message : String(e)
				}), h(T);
			}
		}
	}
	async function _() {
		if (a) return;
		let t = i, n = ++u;
		try {
			let o = await e.getClock();
			if (a || t !== i || n !== u || o.trackId !== r.track?.id) return;
			c = o, l = C(), v(o.positionSeconds);
		} catch {}
	}
	function v(e) {
		if (!r.document) return;
		let t = E(r.document, e, r.settings.offsetSeconds);
		(t.index !== r.frame.index || t.wordIndex !== r.frame.wordIndex || e !== r.position) && p({
			frame: t,
			position: e
		}), h(t);
	}
	async function y() {
		if (!(a || o || !r.document)) {
			o = !0;
			try {
				if (!c || C() - l >= O) {
					await _();
					return;
				}
				v(w(c, C()));
			} finally {
				o = !1;
			}
		}
	}
	function b(e) {
		if (a) return;
		let t = Number.isFinite(e) ? e : 0;
		t !== r.settings.offsetSeconds && (p({ settings: Object.freeze({
			...r.settings,
			offsetSeconds: t
		}) }), r.document && c ? v(w(c, C())) : r.document && _());
	}
	function x(e) {
		a || e !== r.settings.desktopCaption && (p({ settings: Object.freeze({
			...r.settings,
			desktopCaption: e
		}) }), e ? r.document && c ? v(w(c, C())) : r.document && _() : m(null));
	}
	function S(e) {
		if (a) return;
		let t = r.settings, n = e.lineMode ?? t.lineMode, i = e.captionLayout ?? t.captionLayout, o = e.dimNextLine ?? t.dimNextLine, s = e.shrinkNextLine ?? t.shrinkNextLine;
		(n !== t.lineMode || i !== t.captionLayout || o !== t.dimNextLine || s !== t.shrinkNextLine) && (p({ settings: Object.freeze({
			...t,
			lineMode: n,
			captionLayout: i,
			dimNextLine: o,
			shrinkNextLine: s
		}) }), h(r.frame));
	}
	return {
		getState: () => r,
		subscribe(e) {
			return d.add(e), e(r), () => d.delete(e);
		},
		trackChanged(e) {
			g(e);
		},
		async reload() {
			if (a) return;
			let t = ++i;
			try {
				let n = await e.getCurrentTrack();
				if (a || t !== i) return;
				await g(n, !0);
			} catch (e) {
				if (a || t !== i) return;
				c = null, m(null), p({
					status: "error",
					document: null,
					frame: T,
					position: 0,
					error: e instanceof Error ? e.message : String(e)
				}), h(T);
			}
		},
		tick: y,
		refreshClock: _,
		async seekToLine(t) {
			if (a || !r.document?.timed) return;
			let n = ne(r.document, t, r.settings.offsetSeconds);
			n !== null && (await e.seek({ seconds: n }), await _());
		},
		updateOffset: b,
		setDesktopCaption: x,
		updateSettings(e) {
			b(e.offsetSeconds), S(e);
		},
		dispose() {
			a || (a = !0, i += 1, clearInterval(f), d.clear(), m(null));
		}
	};
}
function j(e, t, n, r) {
	if (n.lineMode === "single") {
		let r = ee(e, t);
		return r === null ? null : n.captionLayout === "center" || n.captionLayout === "split" ? r : {
			dual: !1,
			layout: n.captionLayout,
			lines: [{ text: r }]
		};
	}
	let i = te(e, t);
	if (i) {
		let e = { text: i.current }, t;
		if (i.adjacent === null) t = [e];
		else {
			let r = {
				text: i.adjacent,
				...n.dimNextLine && { dim: !0 },
				...n.shrinkNextLine && { smaller: !0 }
			};
			t = n.captionLayout === "split" || i.adjacentIsNext ? [e, r] : [r, e];
		}
		return {
			dual: !0,
			layout: n.captionLayout,
			lines: t
		};
	}
	if (!e || !e.timed || e.lines.length === 0) {
		let e = r?.title?.trim();
		if (e) return {
			dual: !0,
			layout: n.captionLayout,
			lines: [{ text: e }]
		};
	}
	return null;
}
function re(e) {
	return e === null ? "null" : typeof e == "string" ? `text:${e}` : `content:${JSON.stringify(e)}`;
}
function ie(e) {
	if (typeof e != "object" || !e || !("code" in e)) return;
	let t = e.code;
	return typeof t == "string" ? t : void 0;
}
// src/lyrics/lrc.ts
var M = /\[(\d{1,3}):([0-5]\d)(?:[.:](\d{1,3}))?\]/g, ae = /^\[[A-Za-z#][^:\]]*:[^\]]*\]$/, oe = /^\[offset:\s*([+-]?\d+)\s*\]$/i, N = 2e4;
function se(e) {
	let t = e.replace(/^\uFEFF/, "").split(/\r\n|\r|\n/), n = [], r = [], i = 0;
	for (let e of t) {
		let t = e.trim();
		if (!t) continue;
		let a = oe.exec(t);
		if (a) {
			let e = -Number(a[1]) / 1e3;
			Number.isFinite(e) && (i = e);
			continue;
		}
		let o = [...t.matchAll(M)], s = t.replace(M, "").trim();
		if (o.length) for (let e of o) {
			let t = Number(e[1]), r = Number(e[2]), i = e[3] ? Number(`0.${e[3]}`) : 0;
			if (n.length >= N) break;
			n.push({
				at: t * 60 + r + i,
				text: s
			});
		}
		else ae.test(t) || r.length >= N || r.push(t);
	}
	return n.length ? (n.sort((e, t) => e.at - t.at), {
		version: 1,
		timed: !0,
		lines: n.map((e) => ({
			at: e.at,
			text: e.text
		})),
		offsetSeconds: i
	}) : r.length ? {
		version: 1,
		timed: !1,
		lines: r.map((e) => ({
			at: 0,
			text: e
		})),
		offsetSeconds: 0
	} : null;
}
async function ce(e) {
	let t = e.fileInfo.size;
	if (t >= 143) {
		let n = /* @__PURE__ */ new Uint8Array(15), r = e.position;
		await e.readBuffer(n, { position: t - 143 }), e.setPosition(r);
		let i = d(n, "latin1");
		if (i.substring(6) === "LYRICS200") return Number.parseInt(i.substring(0, 6), 10) + 15;
	}
	return 0;
}
// node_modules/.pnpm/content-type@3.1.1/node_modules/content-type/dist/index.js
var le = 32, ue = 9, de = 59, fe = 61, P = 34, F = 92, I = 44, L = 1, R = 2, z = 4, B = 8, V = 16, H = 65280, U = 65281, W = /* @__PURE__ */ new Uint8Array(256);
W[ue] |= R, W[le] |= R, W[de] |= z, W[I] |= B;
for (let e = 128; e <= 255; e++) W[e] |= L;
for (let e of "!#$%&'*+-.^_`|~") W[e.charCodeAt(0)] |= V;
for (let e = 48; e <= 57; e++) W[e] |= V;
for (let e = 65; e <= 90; e++) W[e] |= 17;
for (let e = 97; e <= 122; e++) W[e] |= V;
var G = /* @__PURE__ */ (() => {
	let e = function() {};
	return e.prototype = Object.create(null), e;
})();
function pe(e, t) {
	let n = z | (t?.comma === !0 ? B : 0), r = e.length, i = t?.start ?? 0;
	for (; (W[e.charCodeAt(i)] & R) !== 0;) i++;
	let a = i, o = 0, s = -1, c = t?.parameters === !1 ? B : 0;
	for (; a < r;) {
		let t = e.charCodeAt(a), r = W[t];
		if ((r & n) !== 0) {
			c |= r & B;
			break;
		}
		(r & R) === 0 ? s = -1 : s === -1 && (s = a), o |= t & H | r, a++;
	}
	let l = s === -1 ? a : s, u = e.slice(i, l), d = (o & U) === 0 ? u : u.toLowerCase();
	return a === r || c !== 0 ? {
		type: d,
		index: a,
		parameters: new G()
	} : me(e, d, a, r, n);
}
function me(e, t, n, r, i) {
	let a = new G();
	parameter: for (; n < r;) {
		for (n++; (W[e.charCodeAt(n)] & R) !== 0;) n++;
		let t = n, o = 0, s = -1;
		for (; n < r;) {
			let c = e.charCodeAt(n), l = W[c];
			if ((l & i) !== 0) {
				if ((l & B) !== 0) break parameter;
				continue parameter;
			}
			if (c === fe) {
				let c = s === -1 ? n : s, l = e.slice(t, c), u = (o & U) === 0 ? l : l.toLowerCase();
				for (n++; (W[e.charCodeAt(n)] & R) !== 0;) n++;
				if (n < r && e.charCodeAt(n) === P) {
					let t = ++n, o = !1;
					for (; n < r;) {
						let s = e.charCodeAt(n);
						if (s === P) {
							a[u] === void 0 && (a[u] = o ? he(e, t, n) : e.slice(t, n)), n++;
							let s = 0;
							for (; n < r;) {
								let t = W[e.charCodeAt(n)];
								if ((t & i) !== 0) {
									s = t & B;
									break;
								}
								n++;
							}
							if (s !== 0) break parameter;
							continue parameter;
						}
						s === F && n + 1 < r ? (o = !0, n += 2) : n++;
					}
					continue parameter;
				}
				let d = n, f = 0, p = -1;
				for (; n < r;) {
					let t = W[e.charCodeAt(n)];
					if ((t & i) !== 0) {
						f = t & B;
						break;
					}
					(t & R) === 0 ? p = -1 : p === -1 && (p = n), n++;
				}
				if (a[u] === void 0) {
					let t = p === -1 ? n : p;
					a[u] = e.slice(d, t);
				}
				if (f !== 0) break parameter;
				continue parameter;
			}
			(l & R) === 0 ? s = -1 : s === -1 && (s = n), o |= c & H | l, n++;
		}
	}
	return {
		type: t,
		index: n,
		parameters: a
	};
}
function he(e, t, n) {
	let r = "";
	for (let i = t; i < n; i++) e.charCodeAt(i) === F && (r += e.slice(t, i), t = ++i);
	return r + e.slice(t, n);
}
// node_modules/.pnpm/media-typer@2.0.0/node_modules/media-typer/dist/index.js
var ge = /* @__PURE__ */ e(r(), 1), _e = /^[A-Za-z0-9][A-Za-z0-9!#$&^_-]{0,126}\/[A-Za-z0-9][A-Za-z0-9!#$&^_.+-]{0,126}$/;
function ve(e) {
	if (!_e.test(e)) throw TypeError(`Invalid media type: ${e}`);
	let t = e.indexOf("/"), n = e.slice(0, t).toLowerCase(), r = e.slice(t + 1).toLowerCase(), i, a = r.lastIndexOf("+");
	return a !== -1 && (i = r.slice(a + 1), r = r.slice(0, a)), {
		type: n,
		subtype: r,
		suffix: i
	};
}
// node_modules/.pnpm/music-metadata@13.0.3/node_modules/music-metadata/lib/aiff/AiffLoader.js
var ye = {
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
		return (await import("./chunks/AiffParser-CPqLRhMe.js")).AIFFParser;
	}
}, be = {
	parserType: "apev2",
	extensions: [".ape"],
	mimeTypes: ["audio/ape", "audio/monkeys-audio"],
	async load() {
		return (await import("./chunks/APEv2Parser-h-SBgNbA.js").then((e) => e.n)).APEv2Parser;
	}
}, xe = {
	parserType: "ape-tag",
	leadingHeader: !0,
	extensions: [],
	mimeTypes: [],
	async load() {
		return (await import("./chunks/APEv2Parser-h-SBgNbA.js").then((e) => e.n)).APEv2TagParser;
	}
}, Se = {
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
		return (await import("./chunks/AsfParser-ClKZu7Lf.js")).AsfParser;
	}
}, Ce = {
	parserType: "caf",
	extensions: [".caf", ".caff"],
	mimeTypes: ["audio/caf", "application/caf"],
	async load() {
		return (await import("./chunks/CafParser-CXThb4U_.js")).CafParser;
	}
}, we = {
	parserType: "dsdiff",
	extensions: [".dff"],
	mimeTypes: [
		"audio/dsf",
		"audio/dsd",
		"audio/dff"
	],
	async load() {
		return (await import("./chunks/DsdiffParser-7INdJMJG.js")).DsdiffParser;
	}
}, Te = {
	parserType: "dsf",
	extensions: [".dsf"],
	mimeTypes: ["audio/dsf"],
	async load() {
		return (await import("./chunks/DsfParser-DRGVLAqe.js")).DsfParser;
	}
}, Ee = {
	parserType: "flac",
	extensions: [".flac"],
	mimeTypes: ["audio/flac"],
	async load() {
		return (await import("./chunks/FlacParser-Bt15--9h.js")).FlacParser;
	}
}, De = {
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
		return (await import("./chunks/MatroskaParser-4txwUHNC.js")).MatroskaParser;
	}
}, Oe = {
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
		return (await import("./chunks/MP4Parser-C-wy0sk5.js")).MP4Parser;
	}
}, ke = {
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
		return (await import("./chunks/MpegParser-DGJlgvyj.js")).MpegParser;
	}
}, Ae = {
	parserType: "musepack",
	extensions: [".mpc"],
	mimeTypes: ["audio/musepack"],
	async load() {
		return (await import("./chunks/MusepackParser-bmfSEL4u.js")).MusepackParser;
	}
}, je = {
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
		return (await import("./chunks/OggParser-DZ2eaHKf.js")).OggParser;
	}
}, Me = {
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
		return (await import("./chunks/WaveParser-E4_vOXd9.js")).WaveParser;
	}
}, Ne = {
	parserType: "wavpack",
	extensions: [".wv", ".wvp"],
	mimeTypes: ["audio/wavpack"],
	async load() {
		return (await import("./chunks/WavPackParser-Bd0XvvZp.js")).WavPackParser;
	}
}, Pe = (0, ge.default)("music-metadata:parser:factory");
function Fe(e) {
	let t = pe(e), n = ve(t.type);
	return {
		type: n.type,
		subtype: n.subtype,
		suffix: n.suffix,
		parameters: t.parameters
	};
}
var Ie = class {
	parsers = [];
	constructor() {
		[
			v,
			xe,
			Ee,
			ke,
			be,
			Oe,
			De,
			Me,
			je,
			Se,
			ye,
			Ne,
			Ae,
			Te,
			we,
			Ce
		].forEach((e) => {
			this.registerParser(e);
		});
	}
	registerParser(e) {
		this.parsers.push(e);
	}
	async parse(e, t = {}) {
		let n = o(t);
		l(t), c(t);
		let r = new _(t), u = !1, d = !1, f = await m(e, n);
		for (; f || !u;) {
			let o = f?.type ? this.findLoaderForParserType(f.type) : this.findFallbackLoader(e, f?.fallbackType ?? (d ? "mpeg" : void 0));
			if (!o) throw new s("Failed to determine audio format");
			!o.leadingHeader && o.parserType !== "ogg" && a(e) && await Be(e, t);
			let c = await o.load();
			try {
				await new c(r, e, t).parse();
			} catch (e) {
				if (o.parserType === "id3v2" && e instanceof i) break;
				throw e;
			}
			if (!o.leadingHeader) break;
			u = !0, f = await m(e, n), o.parserType === "id3v2" && (d = !0, f && !f.type && (await p(e), f = await m(e, n)));
		}
		return r.format.trackInfo.length === 0 && r.format.hasAudio === !0 && r.addStreamInfo(h(r.format)), r.format.trackInfo && (r.format.hasAudio === void 0 && r.setFormat("hasAudio", !!r.format.trackInfo.find((e) => e.type === y.audio)), r.format.hasVideo === void 0 && r.setFormat("hasVideo", !!r.format.trackInfo.find((e) => e.type === y.video))), g(r, e.fileInfo.size), r.toCommonMetadata();
	}
	findFallbackLoader(e, t) {
		let { mimeType: n, path: r } = e.fileInfo;
		return n && this.findLoaderForContentType(n) || this.findLoaderForExtension(r) || t && this.findLoaderForParserType(t);
	}
	findLoaderForParserType(e) {
		let t = e === "adts" ? "mpeg" : e;
		return this.parsers.find((e) => e.parserType === t);
	}
	findLoaderForExtension(e) {
		if (!e) return;
		let t = Le(e).toLocaleLowerCase() || e;
		return this.parsers.find((e) => e.extensions.indexOf(t) !== -1);
	}
	findLoaderForContentType(e) {
		let t;
		if (!e) return;
		try {
			t = Fe(e);
		} catch {
			Pe(`Invalid HTTP Content-Type header value: ${e}`);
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
function Le(e) {
	let t = e.lastIndexOf(".");
	return t === -1 ? "" : e.substring(t);
}
// node_modules/.pnpm/music-metadata@13.0.3/node_modules/music-metadata/lib/core.js
async function Re(e, n = {}) {
	let r = t(e, u(n));
	try {
		return await ze(r, n);
	} finally {
		await r.close();
	}
}
function ze(e, t) {
	return new Ie().parse(e, t);
}
async function Be(e, t = {}) {
	let r = e.fileInfo.size;
	if (await f(e)) {
		r -= 128;
		let t = await ce(e);
		r -= t;
	}
	t.apeHeader = await n.findApeFooterOffset(e, r);
}
// src/lyrics/embedded.ts
var Ve = 4194304, He = 65536, Ue = 32, K = 2e4;
function We(e) {
	let t = new Uint8Array(e.reduce((e, t) => e + t.byteLength, 0)), n = 0;
	for (let r of e) t.set(r, n), n += r.byteLength;
	return t;
}
function Ge(e) {
	let t = /* @__PURE__ */ new Map();
	return {
		read(n) {
			let r = t.get(n.id);
			if (r) return r;
			let i = Ke(e, n).catch((e) => {
				throw t.get(n.id) === i && t.delete(n.id), e;
			});
			return t.set(n.id, i), t.size > Ue && t.delete(t.keys().next().value), i;
		},
		clear() {
			t.clear();
		}
	};
}
async function Ke(e, t) {
	let n = await e.open(t);
	try {
		let e = await n.size(), t = Math.min(e, Ve), r = [], i = 0;
		for (; i < t;) {
			let e = await n.read(i, Math.min(He, t - i));
			if (!e.byteLength) break;
			r.push(e), i += e.byteLength;
		}
		let a;
		try {
			a = (await Re(new Blob([We(r)]), { duration: !1 })).common.lyrics;
		} catch {
			a = void 0;
		}
		return {
			sylt: qe(a),
			uslt: Je(a)
		};
	} finally {
		n.close();
	}
}
function qe(e) {
	for (let t of e ?? []) {
		if (t.timeStampFormat !== 2 || !t.syncText?.length) continue;
		let e = t.syncText.filter((e) => typeof e.timestamp == "number" && Number.isFinite(e.timestamp)).map((e) => ({
			at: Number(e.timestamp) / 1e3,
			text: e.text.trim()
		})).filter((e) => e.text.length > 0).sort((e, t) => e.at - t.at);
		if (e.length) return {
			version: 1,
			timed: !0,
			lines: e.slice(0, K).map((t, n) => {
				let r = e[n + 1]?.at;
				return {
					at: t.at,
					...r === void 0 ? {} : { end: r },
					text: t.text,
					words: [{
						at: t.at,
						end: r ?? t.at,
						text: t.text
					}]
				};
			}),
			offsetSeconds: 0,
			...t.language ? { language: t.language } : {}
		};
	}
	return null;
}
function Je(e) {
	for (let t of e ?? []) {
		let e = t.text?.trim();
		if (!e) continue;
		let n = e.split(/\r\n|\r|\n/).map((e) => e.trimEnd()), r = 0, i = n.length;
		for (; r < i && !n[r];) r += 1;
		for (; i > r && !n[i - 1];) --i;
		let a = n.slice(r, Math.min(i, r + K));
		if (a.length) return {
			version: 1,
			timed: !1,
			lines: a.map((e) => ({
				at: 0,
				text: e
			})),
			offsetSeconds: 0,
			...t.language ? { language: t.language } : {}
		};
	}
	return null;
}
// src/lyrics/providers.ts
var Ye = "local-lyrics.lrc", Xe = "local-lyrics.sylt", Ze = "local-lyrics.uslt", Qe = 524288, $e = 32768;
function et(e) {
	let t = Ge(e);
	return {
		providers: [
			tt(e),
			{
				id: Xe,
				priority: 20,
				timeoutMs: 4e3,
				async get({ source: e }) {
					return e ? (await t.read(e)).sylt : null;
				}
			},
			{
				id: Ze,
				priority: 10,
				timeoutMs: 4e3,
				async get({ source: e }) {
					return e ? (await t.read(e)).uslt : null;
				}
			}
		],
		dispose: () => t.clear()
	};
}
function tt(e) {
	return {
		id: Ye,
		priority: 30,
		timeoutMs: 2e3,
		async get({ lyricsSource: t }) {
			if (!t) return null;
			let n = await nt(e, t);
			return n === null ? null : se(n);
		}
	};
}
async function nt(e, t, n = Qe) {
	let r = await e.open(t);
	try {
		let e = await r.size();
		if (e > n) return null;
		let t = e, i = [], a = 0;
		for (; a < t;) {
			let e = await r.read(a, Math.min($e, t - a));
			if (!e.byteLength) break;
			i.push(e), a += e.byteLength;
		}
		let o = new Uint8Array(i.reduce((e, t) => e + t.byteLength, 0)), s = 0;
		for (let e of i) o.set(e, s), s += e.byteLength;
		return new TextDecoder("utf-8").decode(o);
	} finally {
		r.close();
	}
}
// src/plugin.ts
function rt(e, t = {}) {
	let n = A(e.player, e.lyrics, t);
	return e.effect(() => n.dispose), e.player.subscribe({
		events: ["track.changed", "state.changed"],
		scope: e,
		listener: (e) => {
			e.type === "track.changed" ? n.trackChanged(e.track) : e.type === "state.changed" && n.refreshClock();
		}
	}), n.reload(), n;
}
function it(e, t, n) {
	e.effect(function* () {
		yield () => {
			n.reload();
		};
		let r = at(e.librarySource);
		yield r.close;
		let i = et(r.api);
		yield i.dispose;
		for (let e of i.providers) yield t.register(e);
	}), n.reload();
}
function at(e) {
	let t = /* @__PURE__ */ new Set(), n = !1, r = () => /* @__PURE__ */ Error("歌词来源已卸载");
	return {
		api: { async open(i) {
			if (n) throw r();
			let a = await e.open(i);
			if (n) throw a.close(), r();
			return t.add(a), {
				size: () => a.size(),
				read: (e, t) => a.read(e, t),
				close() {
					t.delete(a) && a.close();
				}
			};
		} },
		close() {
			n = !0;
			for (let e of t) e.close();
			t.clear();
		}
	};
}
// src/desktop-caption.ts
var q = 2048;
function ot(e) {
	let t = !1, n, r, i, a, o, s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = Promise.resolve().then(() => t ? null : e.openCaption()).catch((e) => (d(e), null));
	l.then((e) => {
		e && !t && n === void 0 && (o = e.onAction?.((e) => {
			if (!(t || n !== void 0)) for (let t of [...c]) try {
				t(e);
			} catch (e) {
				console.error(e);
			}
		}));
	});
	function u() {
		return a ??= l.then((e) => e?.close()), a;
	}
	function d(e) {
		if (!(t || n !== void 0)) {
			n = e ?? /* @__PURE__ */ Error("桌面歌词窗口不可用"), r = void 0, o?.(), o = void 0, c.clear();
			for (let e of [...s]) try {
				e(n);
			} catch (e) {
				console.error(e);
			}
			u().catch(() => {});
		}
	}
	function f() {
		if (t) throw Error("桌面歌词窗口已卸载");
		if (n !== void 0) throw n;
	}
	function p() {
		return i ??= (async () => {
			let e = await l;
			for (; !t && e && n === void 0 && r !== void 0;) {
				let t = r;
				r = void 0;
				try {
					await e.set(t);
				} catch (e) {
					d(e);
				}
			}
		})().finally(() => {
			i = void 0, !t && n === void 0 && r !== void 0 && p();
		}), i;
	}
	function m(e) {
		return e.length > q ? e.slice(0, q).replace(/[\uD800-\uDBFF]$/, "") : e;
	}
	function h(e) {
		if (e === null) return null;
		if (typeof e == "string") return m(e);
		let t = e.lines.map((e) => ({
			...e,
			text: m(e.text)
		}));
		return {
			...e,
			lines: t
		};
	}
	async function g(e) {
		f(), r = h(e);
		do
			await p(), f();
		while (i);
	}
	return {
		set(e) {
			!t && n === void 0 && g(e).catch(() => {});
		},
		write: g,
		close() {
			return t = !0, r = void 0, o?.(), o = void 0, c.clear(), s.clear(), u();
		},
		isAvailable: () => !t && n === void 0,
		onError(e) {
			return s.add(e), n !== void 0 && e(n), () => s.delete(e);
		},
		onAction(e) {
			return c.add(e), () => c.delete(e);
		}
	};
}
// src/desktop-lyrics.ts
function J(e) {
	let { controller: t, caption: n, persist: r } = e, i = e.initialEnabled && n?.isAvailable() === !0;
	t.setDesktopCaption(i);
	let a = !1, o = Promise.resolve(), s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = n?.onError((e) => {
		console.warn("桌面歌词窗口不可用", e), p();
	});
	function u() {
		return {
			available: !a && n !== null && n.isAvailable(),
			enabled: i
		};
	}
	function d(e) {
		let t = u();
		for (let e of [...s]) try {
			e(t);
		} catch (e) {
			console.error(e);
		}
		if (t.enabled !== e) for (let e of [...c]) try {
			e(t.enabled);
		} catch (e) {
			console.error(e);
		}
	}
	function f(e) {
		return e !== i && (i = e, t.setDesktopCaption(e), !0);
	}
	function p() {
		if (a) return;
		let e = i;
		i && f(!1), d(e);
	}
	function m() {
		if (a) throw Error("桌面歌词能力已卸载");
	}
	async function h(e) {
		if (m(), e && !n?.isAvailable()) throw Error("桌面歌词不可用");
		if (e === i) return;
		if (e && n) {
			let { document: e, frame: r, settings: i, track: a } = t.getState();
			await n.write(j(e, r, i, a)), m();
		}
		try {
			await r(e);
		} catch (t) {
			throw e && !a && n?.set(null), t;
		}
		if (m(), e && !n?.isAvailable()) throw Error("桌面歌词窗口不可用");
		let o = i;
		f(e) && d(o);
	}
	function g(e) {
		let t = o.then(e, e);
		return o = t.catch(() => {}), t;
	}
	return {
		isAvailable: () => !a && n !== null && n.isAvailable(),
		getEnabled: () => i,
		getState: u,
		setEnabled(e) {
			return typeof e == "boolean" ? g(() => h(e)) : Promise.reject(/* @__PURE__ */ Error("桌面歌词开关必须是布尔值"));
		},
		toggle() {
			return g(async () => {
				await h(!i);
			});
		},
		onEnabledChange(e) {
			return m(), c.add(e), () => c.delete(e);
		},
		onStateChange(e) {
			return m(), s.add(e), () => s.delete(e);
		},
		dispose() {
			a || (a = !0, f(!1), l?.(), s.clear(), c.clear());
		}
	};
}
// src/settings.ts
var st = "local-lyrics.offsetSeconds", Y = "local-lyrics.desktopCaption", X = "local-lyrics.lineMode", Z = "local-lyrics.captionLayout", ct = "local-lyrics.dimNextLine", lt = "local-lyrics.shrinkNextLine";
function Q(e) {
	let t = ut(e), n = t?.[st], r = t?.[Y];
	return {
		offsetSeconds: typeof n == "number" && Number.isFinite(n) ? n : 0,
		desktopCaption: typeof r != "boolean" || r,
		lineMode: dt(t?.[X]),
		captionLayout: ft(t?.[Z]),
		dimNextLine: $(t?.[ct], !0),
		shrinkNextLine: $(t?.[lt], !0)
	};
}
function ut(e) {
	try {
		return e?.plugins?.find((e) => e.id === "local-lyrics")?.settings;
	} catch {
		return;
	}
}
function $(e, t) {
	return typeof e == "boolean" ? e : t;
}
function dt(e) {
	return e === "双行" ? "dual" : "single";
}
function ft(e) {
	return e === "左对齐" ? "left" : e === "右对齐" ? "right" : e === "左右分离" ? "split" : "center";
}
function pt(e) {
	return e === "dual" ? "双行" : "单行";
}
function mt(e) {
	return e === "left" ? "左对齐" : e === "right" ? "右对齐" : e === "split" ? "左右分离" : "居中";
}
// src/client.ts
var ht = {
	inject: [
		"player",
		"lyrics",
		"tray",
		"settingBindings",
		"runtimeSnapshot",
		"desktop"
	],
	apply(e) {
		let t = Q(e.runtimeSnapshot.get()), n = ot(e.desktop);
		e.effect(() => n.close);
		let r = rt(e, { caption: (e) => n.set(e) });
		r.updateSettings(t);
		let i = J({
			controller: r,
			caption: n,
			initialEnabled: t.desktopCaption,
			persist: (t) => e.desktop.setSetting(Y, t)
		});
		e.effect(() => i.dispose), e.effect(() => n.onAction((t) => {
			if (t.type === "close") {
				i.setEnabled(!1).catch((e) => {
					console.warn("无法关闭桌面歌词", e);
				});
				return;
			}
			let n = r.getState().settings;
			if (t.type === "line-mode") {
				let i = t.dual ? "dual" : "single";
				if (n.lineMode === i) return;
				r.updateSettings({
					...n,
					lineMode: i
				}), e.desktop.setSetting(X, pt(i)).catch((e) => {
					console.warn("无法保存歌词行数设置", e);
					let t = r.getState().settings;
					t.lineMode === i && r.updateSettings({
						...t,
						lineMode: n.lineMode
					});
				});
			} else n.captionLayout !== t.layout && (r.updateSettings({
				...n,
				captionLayout: t.layout
			}), e.desktop.setSetting(Z, mt(t.layout)).catch((e) => {
				console.warn("无法保存歌词布局设置", e);
				let i = r.getState().settings;
				i.captionLayout === t.layout && r.updateSettings({
					...i,
					captionLayout: n.captionLayout
				});
			}));
		})), e.effect(() => e.runtimeSnapshot.subscribe((e) => {
			r.updateSettings(Q(e));
		}));
		let a = {
			id: "local-lyrics.desktop",
			label: "桌面歌词",
			type: "checkbox",
			checked: i.getEnabled(),
			enabled: i.isAvailable(),
			visible: i.isAvailable(),
			order: 0,
			onSelect: () => i.toggle()
		};
		e.tray.registerItem(a), e.effect(() => i.onStateChange((t) => {
			e.tray.updateItem(a.id, {
				checked: t.enabled,
				enabled: t.available,
				visible: t.available
			});
		}));
		let o = {
			key: Y,
			get: () => i.getEnabled(),
			set: (e) => {
				if (typeof e != "boolean") throw Error("桌面歌词设置必须是布尔值");
				return i.setEnabled(e);
			},
			subscribe: (e) => i.onStateChange((t) => e(t.enabled)),
			available: () => i.isAvailable()
		};
		e.settingBindings.bind(o), e.inject(["librarySource"], (t) => {
			try {
				it(t, e.lyrics, r);
			} catch (e) {
				console.warn("无法注册本地歌词 Provider", e);
			}
		}), e.inject(["footerActions"], (e) => {
			let { footerActions: t } = e, n = (e) => ({
				label: e.enabled ? "隐藏桌面歌词" : "显示桌面歌词",
				pressed: e.enabled,
				visible: e.available
			}), r = {
				id: "local-lyrics.desktop",
				icon: S,
				order: 0,
				onClick: () => i.toggle(),
				...n(i.getState())
			};
			try {
				t.register(r, { scope: e }), e.effect(() => i.onStateChange((e) => {
					t.update(r.id, n(e));
				}));
			} catch (e) {
				console.warn("无法注册桌面歌词底栏入口", e);
			}
		});
	}
};
export { ht as default };
