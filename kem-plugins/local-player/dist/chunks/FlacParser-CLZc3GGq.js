import { n as e, r as t } from "./rolldown-runtime-QGRDbDUS.js";
import { D as n, E as r, F as i, I as a, M as o, R as s, S as c, U as l, V as u, a as d, h as f, j as p, k as m, o as h, u as g, z as _ } from "./BasicParser-B-KlIGBy.js";
import { i as v } from "./APEv2Parser-0oNEzuqY.js";
import { t as y } from "./AbstractID3Parser-hAOm9ZfS.js";
import { r as b } from "./id3v2-CBWbGCIT.js";
import { o as x } from "./Util-BXADrsde.js";
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/tokens/flac.js
var S = /* @__PURE__ */ t(s(), 1), C = {
	STREAMINFO: 0,
	PADDING: 1,
	APPLICATION: 2,
	SEEKTABLE: 3,
	VORBIS_COMMENT: 4,
	CUESHEET: 5,
	PICTURE: 6
};
function w(e, t, n, r) {
	if (!Number.isSafeInteger(t) || !Number.isSafeInteger(n) || t < 0 || n < 0 || t + n > e.length) throw r(`Cannot read ${n} byte(s) at offset ${t} from a ${e.length}-byte buffer`);
}
var T = 16777215, E = {
	len: 4,
	get(e, t) {
		return w(e, t, E.len, (e) => RangeError(e)), {
			lastBlock: !!(e[t] & 128),
			type: e[t] & 127,
			length: m.get(e, t + 1)
		};
	},
	put(e, t, n) {
		if (w(e, t, E.len, (e) => RangeError(e)), !Number.isSafeInteger(n.length) || n.length < 0 || n.length > T) throw RangeError(`FLAC metadata block length must be between 0 and ${T}, got ${n.length}`);
		if (!Number.isSafeInteger(n.type) || n.type < 0 || n.type > 126) throw RangeError(`FLAC metadata block type must be between 0 and 126, got ${n.type}`);
		return e[t] = (n.lastBlock ? 128 : 0) | n.type, m.put(e, t + 1, n.length);
	}
};
function D(e, t = 0, n = {}) {
	let r = n.createError ?? ((e) => RangeError(e));
	w(e, t, 32, r);
	let i = t, a = p.get(e, i);
	i += 4;
	let o = p.get(e, i);
	i += 4, w(e, i, o, r);
	let s = _(e.subarray(i, i + o), "utf-8");
	i += o, w(e, i, 4, r);
	let c = p.get(e, i);
	i += 4, w(e, i, c, r);
	let l = _(e.subarray(i, i + c), "utf-8");
	i += c, w(e, i, 20, r);
	let u = p.get(e, i);
	i += 4;
	let d = p.get(e, i);
	i += 4;
	let f = p.get(e, i);
	i += 4;
	let m = p.get(e, i);
	i += 4;
	let h = p.get(e, i);
	i += 4, w(e, i, h, r);
	let g = new Uint8Array(e.subarray(i, i + h));
	if (i += h, n.requireExactData && i !== e.length) throw r(`FLAC PICTURE has ${e.length - i} trailing byte(s)`);
	return {
		typeId: a,
		type: b(a),
		format: s,
		description: l,
		width: u,
		height: d,
		colour_depth: f,
		indexed_color: m,
		colourDepth: f,
		colours: m,
		data: g
	};
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/common/Base64.js
function O(e) {
	if (typeof Buffer < "u") {
		let t = Buffer.from(e, "base64");
		return new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
	}
	let t = atob(e.replace(/\s/g, "")), n = new Uint8Array(t.length);
	for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
	return n;
}
function k(e) {
	if (e !== Infinity && (!Number.isSafeInteger(e) || e < 0)) throw RangeError("maxComments must be a non-negative safe integer or Infinity");
}
var A = class extends Error {
	constructor(e) {
		super(e), this.name = "VorbisCommentError";
	}
}, j = class {
	data;
	offset;
	createError;
	maxComments;
	constructor(e, t = 0, n = {}) {
		if (!Number.isSafeInteger(t) || t < 0 || t > e.length) throw RangeError(`Invalid Vorbis Comment offset ${t} for a ${e.length}-byte buffer`);
		this.data = e, this.offset = t, this.createError = n.createError ?? ((e) => new A(e)), this.maxComments = n.maxComments ?? 1e5, k(this.maxComments);
	}
	get remaining() {
		return this.data.length - this.offset;
	}
	readInt32() {
		if (this.remaining < 4) throw this.createError("Truncated Vorbis comment length");
		let e = o.get(this.data, this.offset);
		return this.offset += 4, e;
	}
	readStringUtf8() {
		let e = this.readInt32();
		if (e > this.remaining) throw this.createError(`Vorbis comment length ${e} exceeds remaining data ${this.remaining}`);
		let t = _(this.data.subarray(this.offset, this.offset + e), "utf-8");
		return this.offset += e, t;
	}
	parseCommentList(e = this.createError, t = this.maxComments) {
		k(t);
		let n = this.readStringUtf8(), r = this.readInt32();
		if (r > Math.floor(this.remaining / 4)) throw e(`Vorbis comment count ${r} exceeds remaining data`);
		if (r > t) throw e(`Vorbis comment count ${r} exceeds entry limit ${t}`);
		return {
			vendor: n,
			comments: this.parseUserComments(r)
		};
	}
	parseUserComment() {
		let e = this.offset, t = this.readStringUtf8(), n = t.indexOf("=");
		return {
			key: t.substring(0, n),
			value: t.substring(n + 1),
			len: this.offset - e
		};
	}
	*parseUserComments(e) {
		for (let t = 0; t < e; t++) yield this.parseUserComment();
	}
}, M = class e {
	options;
	static fromBase64(t) {
		return e.fromBuffer(O(t));
	}
	static fromBuffer(t) {
		return new e(t.length).get(t, 0);
	}
	len;
	constructor(e, t = {}) {
		this.options = t, this.len = e;
	}
	get(e, t) {
		return D(e.subarray(t, t + this.len), 0, this.options);
	}
}, N = {
	len: 7,
	get: (e, t) => ({
		packetType: i.get(e, t),
		vorbis: new r(6, "ascii").get(e, t + 1)
	})
}, P = {
	len: 23,
	get: (e, t) => ({
		version: o.get(e, t + 0),
		channelMode: i.get(e, t + 4),
		sampleRate: o.get(e, t + 5),
		bitrateMax: c.get(e, t + 9),
		bitrateNominal: c.get(e, t + 13),
		bitrateMin: c.get(e, t + 17)
	})
}, F = class extends f("Vorbis") {}, I = class extends j {
	constructor(e, t = 0, n = {}) {
		super(e, t, {
			createError: (e) => new F(e),
			maxComments: n.maxComments ?? 1e5
		});
	}
	parseUserComment() {
		let e = super.parseUserComment();
		return {
			...e,
			key: e.key.toUpperCase()
		};
	}
	parseCommentList(e, t) {
		return super.parseCommentList(e, t);
	}
}, L = (0, S.default)("music-metadata:parser:ogg:vorbis1"), R = class extends f("Vorbis") {}, z = class {
	pageSegments = [];
	bufferedPageLength = 0;
	metadata;
	options;
	lastPageHeader;
	parsePacketsOnPageEnd = !1;
	maxBufferedSegments;
	durationOnLastPage = !0;
	isMetadataComplete = !1;
	constructor(e, t) {
		this.metadata = e, this.options = t, this.maxBufferedSegments = h(t);
	}
	async parsePage(e, t, n) {
		if (this.lastPageHeader = e, e.headerType.firstPage) this.parseFirstPage(e, t);
		else {
			let r = this.parsePacketsOnPageEnd && n !== void 0;
			if (e.headerType.continued && this.pageSegments.length === 0) throw new R("Cannot continue on previous page");
			if (e.headerType.continued || await this.flush(), !e.headerType.lastPage || e.headerType.continued || r) {
				if (g(this.bufferedPageLength + t.length, this.options), e.headerType.continued && this.pageSegments.length >= this.maxBufferedSegments) throw new R("Buffered Ogg page count exceeds entry limit");
				this.pageSegments.push(t), this.bufferedPageLength += t.length;
			}
			(e.headerType.lastPage || r && n.length > 0 && n[n.length - 1] < 255) && await this.flush();
		}
	}
	mergeUint8Arrays(e) {
		if (e.length === 1) return e[0];
		let t = e.reduce((e, t) => e + t.length, 0);
		g(t, this.options);
		let n = new Uint8Array(t), r = 0;
		for (let t of e) n.set(t, r), r += t.length;
		return n;
	}
	async flush() {
		this.pageSegments.length !== 0 && (await this.parseFullPage(this.mergeUint8Arrays(this.pageSegments)), this.pageSegments = [], this.bufferedPageLength = 0);
	}
	async parseUserComment(e, t) {
		let n = new I(e, t).parseUserComment();
		return await this.addTag(n.key, n.value), n.len;
	}
	async addTag(e, t) {
		if (e === "METADATA_BLOCK_PICTURE" && typeof t == "string") {
			if (this.options.skipCovers) {
				L("Ignore picture");
				return;
			}
			try {
				t = M.fromBase64(t);
			} catch (e) {
				if (typeof e == "object" && e && "name" in e && e.name === "InvalidCharacterError") {
					this.metadata.addWarning("Invalid base64 in METADATA_BLOCK_PICTURE; picture skipped");
					return;
				}
				throw e;
			}
			L(`Push picture: id=${e}, format=${t.format}`);
		} else L(`Push tag: id=${e}, value=${t}`);
		await this.metadata.addTag("vorbis", e, t);
	}
	calculateDuration(e) {
		this.lastPageHeader && (e || this.lastPageHeader.headerType.lastPage) && this.metadata.format.sampleRate && this.lastPageHeader.absoluteGranulePosition >= 0 && (this.metadata.setFormat("numberOfSamples", this.lastPageHeader.absoluteGranulePosition), this.metadata.setFormat("duration", this.lastPageHeader.absoluteGranulePosition / this.metadata.format.sampleRate));
	}
	parseFirstPage(e, t) {
		if (this.metadata.setFormat("codec", "Vorbis I"), this.metadata.setFormat("lossless", !1), this.metadata.setFormat("hasAudio", !0), L("Parse first page"), t.length < N.len) throw new R("Truncated Vorbis packet header");
		let n = N.get(t, 0);
		if (n.vorbis !== "vorbis") throw new R("Metadata does not look like Vorbis");
		if (n.packetType === 1) {
			if (t.length < N.len + P.len) throw new R("Truncated Vorbis identification header");
			let e = P.get(t, N.len);
			this.metadata.setFormat("sampleRate", e.sampleRate), this.metadata.setFormat("bitrate", e.bitrateNominal), this.metadata.setFormat("numberOfChannels", e.channelMode), L("sample-rate=%s[hz], bitrate=%s[b/s], channel-mode=%s", e.sampleRate, e.bitrateNominal, e.channelMode);
		} else throw new R("First Ogg page should be type 1: the identification header");
	}
	async parseFullPage(e) {
		if (e.length > 0 && !(e[0] & 1)) return;
		if (e.length < N.len) throw new R("Truncated Vorbis packet header");
		let t = N.get(e, 0);
		if (L("Parse full page: type=%s, byteLength=%s", t.packetType, e.byteLength), t.packetType === 3) return this.parseUserCommentList(e, N.len);
	}
	async parseUserCommentList(e, t) {
		let { comments: n } = new I(e, t).parseCommentList((e) => new R(e), h(this.options));
		for (let e of n) await this.addTag(e.key, e.value);
		this.isMetadataComplete = !0;
	}
}, B = class extends f("FLAC") {}, V = {
	len: 34,
	get: (e, t) => ({
		minimumBlockSize: n.get(e, t),
		maximumBlockSize: n.get(e, t + 2),
		minimumFrameSize: m.get(e, t + 4),
		maximumFrameSize: m.get(e, t + 7),
		sampleRate: m.get(e, t + 10) >> 4,
		channels: x(e, t + 12, 4, 3) + 1,
		bitsPerSample: x(e, t + 12, 7, 5) + 1,
		totalSamples: x(e, t + 13, 4, 36),
		fileMD5: new a(16).get(e, t + 18)
	})
}, H = (() => {
	let e = /* @__PURE__ */ new Uint8Array(256);
	for (let t = 0; t < 256; ++t) {
		let n = t;
		for (let e = 0; e < 8; ++e) n = n & 128 ? (n << 1 ^ 7) & 255 : n << 1 & 255;
		e[t] = n;
	}
	return e;
})();
function U(e, t, n) {
	let r = 0;
	for (let i = t; i < n; ++i) r = H[r ^ e[i]];
	return r;
}
function W(e, t) {
	if (t >= e.length) throw new B("Missing UTF-8 coded number");
	let n = e[t];
	if (n < 128) return {
		value: n,
		bytesRead: 1
	};
	let r = 0, i = 128;
	for (; (n & i) !== 0;) if (++r, i >>= 1, r > 7) throw new B("UTF-8 coded number exceeds 7 bytes");
	if (r < 2 || t + r > e.length) throw new B("Invalid or truncated UTF-8 coded number");
	let a = n & 127 >> r;
	for (let n = 1; n < r; ++n) {
		let r = e[t + n];
		if ((r & 192) != 128) throw new B("Invalid UTF-8 coded number continuation byte");
		a = a * 64 + (r & 63);
	}
	return {
		value: a,
		bytesRead: r
	};
}
function G(e, t) {
	if (!Number.isSafeInteger(t) || t < 0 || e.length - t < 6) throw new B(`Truncated or invalid FLAC frame header at offset ${t}`);
	if (e[t] !== 255) throw new B(`Invalid FLAC frame sync byte at offset ${t}: 0x${e[t].toString(16)}`);
	let r = e[t + 1];
	if ((r & 252) != 248) throw new B(`Invalid FLAC frame sync code at offset ${t}`);
	if (r & 2) throw new B(`FLAC frame reserved bit set at offset ${t}`);
	let i = !!(r & 1), a = e[t + 2], o = a >> 4 & 15, s = a & 15, c = e[t + 3], l = c >> 4 & 15, u = c >> 1 & 7, d = c & 1;
	if (l > 10 || u === 3) throw new B(`FLAC frame reserved channel assignment or sample size at offset ${t}`);
	if (d !== 0) throw new B(`FLAC frame sample size reserved bit set at offset ${t}`);
	let f;
	if (o === 0) throw new B(`FLAC frame block size bits reserved at offset ${t}`);
	f = o === 1 ? 192 : o >= 2 && o <= 5 ? 576 * 2 ** (o - 2) : 2 ** o;
	let p, m = {
		1: 88200,
		2: 176400,
		3: 192e3,
		4: 8e3,
		5: 16e3,
		6: 22050,
		7: 24e3,
		8: 32e3,
		9: 44100,
		10: 48e3,
		11: 96e3
	};
	if (s >= 1 && s <= 11) p = m[s];
	else if (s === 15) throw new B(`FLAC frame sample rate bits forbidden at offset ${t}`);
	let h = t + 4, g = W(e, h), _ = g.value;
	if (h += g.bytesRead, !i && _ > 2147483647) throw new B("FLAC frame number exceeds 31 bits");
	let v = o === 6 ? 1 : o === 7 ? 2 : 0, y = s === 12 ? 1 : s === 13 || s === 14 ? 2 : 0;
	if (h + v + y >= e.length) throw new B("Truncated FLAC frame extensions or missing CRC-8");
	if (o === 6) f = e[h] + 1;
	else if (o === 7 && (f = n.get(e, h) + 1, f === 65536)) throw new B("FLAC frame block size 65536 is forbidden");
	h += v, s === 12 ? p = e[h] * 1e3 : (s === 13 || s === 14) && (p = n.get(e, h) * (s === 14 ? 10 : 1)), h += y;
	let b = h, x = e[h++];
	return {
		blockingStrategy: i,
		blockSize: f,
		sampleRate: p,
		channelAssignment: l,
		sampleSizeBits: u,
		number: _,
		headerBytes: h - t,
		crc8Position: b,
		storedCrc8: x
	};
}
function K(e, t, n) {
	return !Number.isSafeInteger(t) || t < 0 || t >= e.length ? !1 : U(e, 0, t) === n;
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/flac/FlacParser.js
var q = /* @__PURE__ */ e({ FlacParser: () => X }), J = (0, S.default)("music-metadata:parser:FLAC"), Y = class extends f("FLAC") {}, X = class extends y {
	vorbisParser = new z(this.metadata, this.options);
	streamInfo;
	metadataBuffer;
	async postId3v2Parse() {
		if (u(this.tokenizer) && (this.metadataBuffer = {
			tokenizer: this.tokenizer,
			data: new Uint8Array(Math.min(4096, d(this.options))),
			position: this.tokenizer.position,
			length: 0
		}), (await this.readToken(v)).toString() !== "fLaC") throw new Y("Invalid FLAC preamble");
		let e;
		do
			e = await this.readToken(E), await this.parseDataBlock(e);
		while (!e.lastBlock);
		this.metadataBuffer = void 0;
		let t = this.tokenizer.position;
		if (this.options.duration && !this.metadata.format.duration && this.streamInfo) try {
			await this.scanFramesForDuration();
		} finally {
			u(this.tokenizer) && this.tokenizer.setPosition(t);
		}
		if (this.tokenizer.fileInfo.size && this.metadata.format.duration) {
			let e = this.tokenizer.fileInfo.size - t;
			this.metadata.setFormat("bitrate", 8 * e / this.metadata.format.duration);
		}
	}
	async readToken(e, t) {
		let n = this.metadataBuffer;
		if (!n || t !== void 0 || e.len > n.data.length) return super.readToken(e, t);
		g(e.len, this.options);
		let r = this.tokenizer.fileInfo.size;
		if (r !== void 0 && e.len > r - this.tokenizer.position) throw new l();
		let i = this.tokenizer.position - n.position;
		if (i < 0 || i + e.len > n.length) {
			if (n.position = this.tokenizer.position, n.length = await this.tokenizer.peekBuffer(n.data, {
				length: Math.min(n.data.length, r === void 0 ? n.data.length : r - n.position),
				mayBeLess: !0
			}), n.length < e.len) return super.readToken(e, t);
			i = 0;
		}
		return n.tokenizer.setPosition(this.tokenizer.position + e.len), e.get(n.data, i);
	}
	async scanFramesForDuration() {
		let e = this.metadata.format.sampleRate, t = this.streamInfo;
		if (!e || !t) return;
		let n = t.minimumBlockSize > 0 && t.minimumBlockSize === t.maximumBlockSize ? t.minimumBlockSize : void 0, r = -1, i = -1, a, o = n, s = !1, c = 0, l = new Uint8Array(Math.min(65536, d(this.options))), u = 0;
		for (;;) {
			let e = this.tokenizer.fileInfo.size === void 0 ? l.length - u : Math.max(0, this.tokenizer.fileInfo.size - this.tokenizer.position), t = await this.tokenizer.readBuffer(l.subarray(u), {
				length: Math.min(l.length - u, e),
				mayBeLess: !0
			}), n = t === 0 || this.tokenizer.position === this.tokenizer.fileInfo.size, d = l.subarray(0, u + t), f = n ? d.length : Math.max(0, d.length - 15);
			for (let e = d.indexOf(255); e >= 0 && e < f; e = d.indexOf(255, e + 1)) try {
				let t = G(d, e);
				if (!K(d.subarray(e, e + t.headerBytes), t.crc8Position - e, t.storedCrc8) || c > 0 && (t.blockingStrategy !== s || t.number <= (s ? i : r))) continue;
				++c, s = t.blockingStrategy, t.blockingStrategy ? i = t.number : (r = t.number, o ??= t.blockSize), a = t.blockSize;
			} catch {}
			if (n) break;
			u = d.length - f, l.copyWithin(0, f, d.length);
		}
		let f;
		!s && r >= 0 && o && a ? f = r * o + a : s && i >= 0 && a && (f = i + a), f && f > 0 && (J(`FLAC frame scan: ${c} frames, ${f} samples`), this.metadata.setFormat("numberOfSamples", f), this.metadata.setFormat("duration", f / e));
	}
	async parseDataBlock(e) {
		switch (J(`blockHeader type=${e.type}, length=${e.length}`), e.type) {
			case C.STREAMINFO: return this.readBlockStreamInfo(e.length);
			case C.PADDING: break;
			case C.APPLICATION: break;
			case C.SEEKTABLE: break;
			case C.VORBIS_COMMENT: return this.readComment(e.length);
			case C.CUESHEET: break;
			case C.PICTURE:
				await this.parsePicture(e.length);
				return;
			default: this.metadata.addWarning(`Unknown block type: ${e.type}`);
		}
		return this.tokenizer.ignore(e.length).then();
	}
	async readBlockStreamInfo(e) {
		if (e !== V.len) throw new Y("Unexpected block-stream-info length");
		let t = await this.readToken(V);
		this.metadataBuffer && (t.fileMD5 = new Uint8Array(t.fileMD5)), this.streamInfo = t, this.metadata.setFormat("container", "FLAC"), this.processsStreamInfo(t);
	}
	processsStreamInfo(e) {
		this.metadata.setFormat("codec", "FLAC"), this.metadata.setFormat("hasAudio", !0), this.metadata.setFormat("lossless", !0), this.metadata.setFormat("numberOfChannels", e.channels), this.metadata.setFormat("bitsPerSample", e.bitsPerSample), this.metadata.setFormat("sampleRate", e.sampleRate), e.totalSamples > 0 && this.metadata.setFormat("duration", e.totalSamples / e.sampleRate);
	}
	async readComment(e) {
		let t = await this.readToken(new a(e));
		return this.parseComment(t);
	}
	async parseComment(e) {
		let { vendor: t, comments: n } = new I(e, 0).parseCommentList((e) => new Y(e), h(this.options));
		t.length > 0 && this.metadata.setFormat("tool", t);
		for (let e of n) e.key === "ENCODER" && this.metadata.setFormat("tool", e.value), await this.addTag(e.key, e.value);
	}
	async parsePicture(e) {
		return this.options.skipCovers ? this.tokenizer.ignore(e) : this.addPictureTag(await this.readToken(new M(e, { createError: (e) => new Y(e) })));
	}
	addPictureTag(e) {
		return this.addTag("METADATA_BLOCK_PICTURE", e);
	}
	addTag(e, t) {
		return this.vorbisParser.addTag(e, t);
	}
};
export { M as a, z as i, q as n, E as o, V as r, C as s, X as t };
