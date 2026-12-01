import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { D as t, E as n, F as r, I as i, M as a, O as o, P as s, R as c, S as l, U as u, V as d, a as f, h as p, j as m, k as h, l as g, o as _, t as v } from "./BasicParser-jjr9GkrK.js";
import { n as y, t as b } from "./MetadataCollector-D4et_mvf.js";
import { t as x } from "./type-DUomsZZE.js";
import { a as S, f as C } from "./Util-Bjo5zIEB.js";
import { t as w } from "./VorbisStream-DQZjXE8U.js";
// node_modules/.pnpm/music-metadata@13.0.3/node_modules/music-metadata/lib/ogg/OggCrc.js
var T = /* @__PURE__ */ e(c(), 1), E = 79764919, D = (() => {
	let e = /* @__PURE__ */ new Uint32Array(256);
	for (let t = 0; t < 256; ++t) {
		let n = t << 24;
		for (let e = 0; e < 8; ++e) n = n << 1 ^ (n & 2147483648 ? E : 0);
		e[t] = n >>> 0;
	}
	return e;
})();
function O(e, t = 0) {
	let n = t;
	for (let t of e) n = (n << 8 ^ D[(n >>> 24 ^ t) & 255]) >>> 0;
	return n;
}
// node_modules/.pnpm/music-metadata@13.0.3/node_modules/music-metadata/lib/ogg/OggStreamMetadata.js
var k = class extends b {
	parent;
	constructor(e) {
		super(), this.parent = e, this.native = e.native, this.quality = e.quality;
	}
	setFormat(e, t) {
		super.setFormat(e, t), (e !== "hasAudio" && e !== "hasVideo" || t === !0) && this.parent.setFormat(e, t);
	}
	registerTagType(e) {
		this.parent.registerTagType(e);
	}
	addTag(e, t, n) {
		return this.parent.addTag(e, t, n);
	}
	addWarning(e) {
		this.parent.addWarning(e);
	}
}, A = {
	len: 27,
	get: (e, t) => {
		let i = s.get(e, t + 6);
		return {
			capturePattern: new n(4, "latin1").get(e, t),
			version: r.get(e, t + 4),
			headerType: {
				continued: S(e, t + 5, 0),
				firstPage: S(e, t + 5, 1),
				lastPage: S(e, t + 5, 2)
			},
			absoluteGranulePosition: i === 18446744073709551615n ? -1 : Number(i),
			streamSerialNumber: a.get(e, t + 14),
			pageSequenceNo: a.get(e, t + 18),
			pageChecksum: a.get(e, t + 22),
			page_segments: r.get(e, t + 26)
		};
	}
}, j = class {
	len;
	constructor(e) {
		this.len = e.page_segments;
	}
	get(e, t) {
		let n = Uint8Array.from(e.subarray(t, t + this.len));
		return {
			totalPageSize: n.reduce((e, t) => e + t, 0),
			lacingValues: n
		};
	}
}, M = class extends p("Opus") {}, N = class {
	len;
	constructor(e) {
		if (e < 19) throw new M("ID-header-page 0 should be at least 19 bytes long");
		this.len = e;
	}
	get(e, t) {
		return {
			magicSignature: new n(8, "ascii").get(e, t + 0),
			version: r.get(e, t + 8),
			channelCount: r.get(e, t + 9),
			preSkip: o.get(e, t + 10),
			inputSampleRate: a.get(e, t + 12),
			outputGain: o.get(e, t + 16),
			channelMapping: r.get(e, t + 18)
		};
	}
}, P = class extends w {
	idHeader = null;
	audioOffset = -1;
	tokenizer;
	constructor(e, t, n) {
		super(e, t), this.tokenizer = n, this.durationOnLastPage = !0, this.parsePacketsOnPageEnd = !0;
	}
	parseFirstPage(e, t) {
		if (this.metadata.setFormat("codec", "Opus"), this.metadata.setFormat("lossless", !1), this.idHeader = new N(t.length).get(t, 0), this.idHeader.magicSignature !== "OpusHead") throw new M("Illegal ogg/Opus magic-signature");
		this.metadata.setFormat("sampleRate", this.idHeader.inputSampleRate), this.metadata.setFormat("numberOfChannels", this.idHeader.channelCount), this.metadata.setAudioOnly();
	}
	async parseFullPage(e) {
		new n(8, "ascii").get(e, 0) === "OpusTags" && (await this.parseUserCommentList(e, 8), this.audioOffset = this.tokenizer.position);
	}
	calculateDuration(e, t = this.lastPageHeader) {
		if (t && (e || t.headerType.lastPage) && this.metadata.format.sampleRate && t.absoluteGranulePosition >= 0) {
			let e = t.absoluteGranulePosition - this.idHeader.preSkip;
			if (this.metadata.setFormat("numberOfSamples", e), this.metadata.setFormat("duration", e / 48e3), this.audioOffset !== -1 && this.tokenizer.fileInfo.size && this.metadata.format.duration) {
				let e = this.tokenizer.fileInfo.size - this.audioOffset;
				this.metadata.setFormat("bitrate", 8 * e / this.metadata.format.duration);
			}
		}
	}
}, F = {
	len: 80,
	get: (e, t) => ({
		speex: new n(8, "ascii").get(e, t + 0),
		version: C(new n(20, "ascii").get(e, t + 8)),
		version_id: l.get(e, t + 28),
		header_size: l.get(e, t + 32),
		rate: l.get(e, t + 36),
		mode: l.get(e, t + 40),
		mode_bitstream_version: l.get(e, t + 44),
		nb_channels: l.get(e, t + 48),
		bitrate: l.get(e, t + 52),
		frame_size: l.get(e, t + 56),
		vbr: l.get(e, t + 60),
		frames_per_packet: l.get(e, t + 64),
		extra_headers: l.get(e, t + 68),
		reserved1: l.get(e, t + 72),
		reserved2: l.get(e, t + 76)
	})
}, I = class extends p("Speex") {}, L = (0, T.default)("music-metadata:parser:ogg:speex"), R = class extends w {
	commentHeaderParsed = !1;
	constructor(e, t, n) {
		super(e, t);
	}
	parseFirstPage(e, t) {
		if (L("First Ogg/Speex page"), t.length < F.len) throw new I("Truncated Speex identification header");
		let n = F.get(t, 0);
		this.metadata.setFormat("codec", `Speex ${n.version}`), this.metadata.setFormat("lossless", !1), this.metadata.setFormat("numberOfChannels", n.nb_channels), this.metadata.setFormat("sampleRate", n.rate), n.bitrate !== -1 && this.metadata.setFormat("bitrate", n.bitrate), this.metadata.setAudioOnly();
	}
	async parseFullPage(e) {
		this.commentHeaderParsed || (this.commentHeaderParsed = !0, L("Parse Ogg/Speex comment header"), await this.parseUserCommentList(e, 0));
	}
}, z = {
	len: 42,
	get: (e, i) => ({
		id: new n(7, "ascii").get(e, i),
		vmaj: r.get(e, i + 7),
		vmin: r.get(e, i + 8),
		vrev: r.get(e, i + 9),
		vmbw: t.get(e, i + 10),
		vmbh: t.get(e, i + 12),
		picw: h.get(e, i + 14),
		pich: h.get(e, i + 17),
		frn: m.get(e, i + 22),
		frd: m.get(e, i + 26),
		nombr: h.get(e, i + 37),
		nqual: t.get(e, i + 40) >> 10,
		keyframeGranuleShift: t.get(e, i + 40) >> 5 & 31
	})
}, B = class extends p("Theora") {}, V = (0, T.default)("music-metadata:parser:ogg:theora"), H = class {
	metadata;
	durationOnLastPage = !0;
	identification;
	lastPageHeader;
	lastGranulePosition;
	constructor(e, t, n) {
		this.metadata = e;
	}
	async parsePage(e, t) {
		this.lastPageHeader = e, Number.isSafeInteger(e.absoluteGranulePosition) && e.absoluteGranulePosition >= 0 && (this.lastGranulePosition = e.absoluteGranulePosition), e.headerType.firstPage && await this.parseFirstPage(e, t);
	}
	calculateDuration(e) {
		let t = this.identification, n = this.lastGranulePosition;
		if (!t || !this.lastPageHeader || !(e || this.lastPageHeader.headerType.lastPage) || n === void 0 || t.frn <= 0 || t.frd <= 0) return;
		let r = 2 ** t.keyframeGranuleShift, i = t.vmaj * 65536 + t.vmin * 256 + t.vrev < 197121, a = Math.floor(n / r) + n % r + Number(i);
		if (a > 0) {
			let e = a * t.frd / t.frn;
			this.metadata.format.trackInfo[0].duration = e;
		}
	}
	async parseFirstPage(e, t) {
		if (V("First Ogg/Theora page"), this.metadata.setFormat("codec", "Theora"), t.length < z.len) throw new B("Truncated Theora identification header");
		let n = z.get(t, 0);
		this.identification = n, this.metadata.setFormat("bitrate", n.nombr), this.metadata.setFormat("hasVideo", !0), this.metadata.addStreamInfo({
			type: x.video,
			codecName: "Theora",
			...n.nombr > 0 ? { bitrate: n.nombr } : {},
			video: {
				pixelWidth: n.vmbw * 16,
				pixelHeight: n.vmbh * 16,
				displayWidth: n.picw,
				displayHeight: n.pich,
				...n.frd > 0 && n.frn > 0 ? { frameRate: n.frn / n.frd } : {}
			}
		});
	}
	flush() {
		return Promise.resolve();
	}
}, U = class extends p("Ogg") {}, W = (0, T.default)("music-metadata:parser:ogg"), G = A.len + 255 + 65025, K = /* @__PURE__ */ new Uint8Array(4), q = class {
	metadata;
	streamSerial;
	lastPageHeader;
	payloadBytes = 0;
	closed = !1;
	options;
	pageConsumer;
	isSkeleton = !1;
	constructor(e, t, n) {
		this.metadata = new k(e), this.streamSerial = t, this.options = n;
	}
	async parsePage(e, t, n) {
		if (W("serial=%s page#=%s, Ogg.id=%s", t.streamSerialNumber, t.pageSequenceNo, t.capturePattern), n) {
			if (await e.ignore(t.page_segments) !== t.page_segments) throw new u();
		} else n = await e.readToken(new j(t));
		if (W("totalPageSize=%s", n.totalPageSize), !t.headerType.firstPage && this.pageConsumer instanceof P && this.pageConsumer.isMetadataComplete) {
			if (e.fileInfo.size !== void 0 && n.totalPageSize > e.fileInfo.size - e.position) throw new u();
			if (n.totalPageSize > 0) {
				if (await e.ignore(n.totalPageSize - 1) !== n.totalPageSize - 1) throw new u();
				await e.readNumber(r);
			}
			this.payloadBytes += n.totalPageSize, this.lastPageHeader = t, this.closed ||= t.headerType.lastPage;
			return;
		}
		let a = await g(e, new i(n.totalPageSize), this.options);
		if (this.payloadBytes += a.length, this.lastPageHeader = t, W("firstPage=%s, lastPage=%s, continued=%s", t.headerType.firstPage, t.headerType.lastPage, t.headerType.continued), t.headerType.firstPage) {
			this.metadata.setFormat("container", "Ogg");
			let n = a.subarray(0, 7), r = Array.from(n).filter((e) => e >= 32 && e <= 126).map((e) => String.fromCharCode(e)).join("");
			switch (r) {
				case "vorbis":
					W(`Set Ogg stream serial ${t.streamSerialNumber}, codec=Vorbis`), this.pageConsumer = new w(this.metadata, this.options);
					break;
				case "OpusHea":
					W("Set page consumer to Ogg/Opus"), this.pageConsumer = new P(this.metadata, this.options, e);
					break;
				case "Speex  ":
					W("Set page consumer to Ogg/Speex"), this.pageConsumer = new R(this.metadata, this.options, e);
					break;
				case "fishead":
					this.isSkeleton = !0;
					break;
				case "theora":
					W("Set page consumer to Ogg/Theora"), this.pageConsumer = new H(this.metadata, this.options, e);
					break;
				case "FLAC": {
					W("Set page consumer to Ogg/FLAC");
					let { FlacStream: t } = await import("./FlacStream-_O2VSk3F.js");
					this.pageConsumer = new t(this.metadata, this.options, e);
					break;
				}
				default: throw new U(`Ogg codec not recognized (id=${r}`);
			}
		}
		if (t.headerType.lastPage && (this.closed = !0), !this.isSkeleton) {
			if (this.pageConsumer) await this.pageConsumer.parsePage(t, a, n.lacingValues);
			else throw Error("pageConsumer should be initialized");
		}
	}
}, J = class extends v {
	streams = /* @__PURE__ */ new Map();
	async parse() {
		this.streams = /* @__PURE__ */ new Map();
		let e = _(this.options), t = !1, n = !1, r = !1, i, a = f(this.options) >= A.len + 255 ? new Uint8Array(A.len + 255) : void 0;
		try {
			do {
				let { header: t, segmentTable: o } = await this.readPageHeader(a), s = this.streams.get(t.streamSerialNumber);
				if (!s) {
					if (this.streams.size >= e) throw new U("Logical stream count exceeds entry limit");
					s = new q(this.metadata, t.streamSerialNumber, this.options), this.streams.set(t.streamSerialNumber, s);
				}
				let c = s.pageConsumer?.isMetadataComplete;
				if (await s.parsePage(this.tokenizer, t, o), this.options.duration && !r && this.streams.size === 1 && !s.closed && s.pageConsumer instanceof P && s.pageConsumer.isMetadataComplete) {
					r = !0;
					let e = await this.peekOpusTail(t);
					if (e) {
						i = e.header, s.payloadBytes += e.payloadBytes, s.closed = !0, n = !0;
						break;
					}
				}
				if (t.pageSequenceNo > 12 && !(s.pageConsumer instanceof P && c === !1) && [...this.streams.values()].every((e) => e.pageConsumer?.isMetadataComplete !== !1) && !(this.options.duration && [...this.streams.values()].some((e) => e.pageConsumer?.durationOnLastPage))) {
					n = !0, W("Stop processing Ogg stream");
					break;
				}
			} while (![...this.streams.values()].every((e) => e.closed));
		} catch (e) {
			if (e instanceof u) W("Reached end-of-stream"), t = !0;
			else if (e instanceof U) this.metadata.addWarning(`Corrupt Ogg content at ${this.tokenizer.position}`);
			else throw e;
		}
		for (let e of this.streams.values()) {
			e.closed || (n || this.metadata.addWarning(`End-of-stream reached before reaching last page in Ogg stream serial=${e.streamSerial}`), await e.pageConsumer?.flush()), e.pageConsumer instanceof P ? e.pageConsumer.calculateDuration(t, i ?? e.lastPageHeader) : e.pageConsumer?.calculateDuration(t);
			let r = e.metadata.format;
			if (r.hasAudio) {
				let t = y(r);
				t.id = e.streamSerial, r.codec === "Opus" && (delete t.bitrate, t.duration && t.duration > 0 && e.closed && (t.bitrate = e.payloadBytes * 8 / t.duration)), r.codec === "Opus" && t.audio && (t.audio.outputSamplingFrequency = 48e3), this.metadata.addStreamInfo(t);
			} else if (r.hasVideo) {
				let n = r.trackInfo[0] ?? {
					type: x.video,
					codecName: r.codec
				};
				n.id = e.streamSerial, n.duration && n.duration > 0 && (e.closed || t) && (n.bitrate = e.payloadBytes * 8 / n.duration), this.metadata.addStreamInfo(n);
			}
		}
		for (let e of ["hasAudio", "hasVideo"]) {
			let t = [...this.streams.values()].some((t) => t.metadata.format[e] === !0);
			this.metadata.format[e] !== t && this.metadata.setFormat(e, t);
		}
	}
	async readPageHeader(e) {
		d(this.tokenizer) || (e = void 0);
		let t = e ? await this.tokenizer.peekBuffer(e, { mayBeLess: !0 }) : 0;
		if (e && t < A.len) throw new u();
		let n = e ? A.get(e, 0) : await this.tokenizer.readToken(A);
		if (e && await this.tokenizer.ignore(A.len) !== A.len) throw new u();
		if (n.capturePattern !== "OggS") throw new U("Invalid Ogg capture pattern");
		if (!e) return { header: n };
		let r = new j(n);
		return t < A.len + r.len ? { header: n } : {
			header: n,
			segmentTable: r.get(e, A.len)
		};
	}
	async peekOpusTail(e) {
		let t = this.tokenizer.fileInfo.size, n = G;
		if (t === void 0 || t - this.tokenizer.position <= n || n > f(this.options) || !d(this.tokenizer)) return;
		let r = new Uint8Array(n);
		try {
			if (await this.tokenizer.peekBuffer(r, {
				position: t - n,
				mayBeLess: !0
			}) !== n) return;
		} catch (e) {
			if (e instanceof u) return;
			throw e;
		}
		for (let i = r.indexOf(79); i >= 0 && i <= r.length - A.len; i = r.indexOf(79, i + 1)) {
			if (r[i + 1] !== 103 || r[i + 2] !== 103 || r[i + 3] !== 83) continue;
			let a = A.get(r, i), o = i + A.len + a.page_segments;
			if (o > r.length) continue;
			let s = o;
			for (let e = i + A.len; e < o; ++e) s += r[e];
			if (s !== r.length) continue;
			if (a.version !== 0 || (r[i + 5] & -2) != 4 || a.streamSerialNumber !== e.streamSerialNumber || a.pageSequenceNo <= e.pageSequenceNo || !Number.isSafeInteger(a.absoluteGranulePosition) || a.absoluteGranulePosition < Math.max(0, e.absoluteGranulePosition)) return;
			let c = O(r.subarray(i, i + 22));
			if (c = O(K, c), O(r.subarray(i + 26, s), c) === a.pageChecksum) {
				let c = await this.scanOpusTail(e, t - n + i);
				if (!c || a.absoluteGranulePosition < c.granule) return;
				let l = r.slice(i, s);
				try {
					if (await this.tokenizer.peekBuffer(r, {
						position: t - n + i,
						length: l.length,
						mayBeLess: !0
					}) !== l.length || !l.every((e, t) => e === r[t])) return;
				} catch (e) {
					if (e instanceof u) return;
					throw e;
				}
				return {
					header: a,
					payloadBytes: c.payloadBytes + s - o
				};
			}
			return;
		}
	}
	async scanOpusTail(e, t) {
		let n = this.tokenizer.position, r = 0, i = Math.max(0, e.absoluteGranulePosition), a = G, o = new Uint8Array(a), s = n, c = 0, l = n;
		try {
			for (; l < t;) {
				if (l + A.len > s + c && (s = l, c = await this.tokenizer.peekBuffer(o, {
					position: s,
					length: Math.min(a, t - s),
					mayBeLess: !0
				}), c < A.len)) return;
				let n = l - s;
				if (o[n] !== 79 || o[n + 1] !== 103 || o[n + 2] !== 103 || o[n + 3] !== 83) return;
				let u = A.get(o, n);
				if (n + A.len + u.page_segments > c) {
					if (s = l, c = await this.tokenizer.peekBuffer(o, {
						position: s,
						length: Math.min(a, t - s),
						mayBeLess: !0
					}), c < A.len || (n = 0, o[n] !== 79 || o[n + 1] !== 103 || o[n + 2] !== 103 || o[n + 3] !== 83)) return;
					u = A.get(o, n);
				}
				if (n + A.len + u.page_segments > c) return;
				let d = 0;
				for (let e = n + A.len; e < n + A.len + u.page_segments; ++e) d += o[e];
				let f = A.len + u.page_segments + d;
				if (l + f > t || u.streamSerialNumber !== e.streamSerialNumber || u.headerType.lastPage || u.headerType.firstPage) return;
				r += d, u.absoluteGranulePosition >= 0 && (i = u.absoluteGranulePosition), l += f;
			}
		} catch {
			return;
		} finally {
			let e = this.tokenizer;
			d(e) && e.setPosition(n);
		}
		return {
			payloadBytes: r,
			granule: i
		};
	}
};
export { J as OggParser };
