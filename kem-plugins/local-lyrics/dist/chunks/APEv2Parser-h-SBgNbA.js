import { n as e, r as t } from "./rolldown-runtime-QGRDbDUS.js";
import { B as n, E as r, H as i, I as a, M as o, O as s, R as c, U as l, c as u, f as d, h as f, o as p, p as m, s as h, t as g, z as _ } from "./BasicParser-jjr9GkrK.js";
import { a as v, o as y } from "./MediaFileType-CEkCNXub.js";
import { i as b, t as x } from "./Util-Bjo5zIEB.js";
// node_modules/.pnpm/strtok3@10.8.0/node_modules/strtok3/lib/AbortSignal.js
function S(e) {
	if (e?.aborted) throw new i();
}
// node_modules/.pnpm/strtok3@10.8.0/node_modules/strtok3/lib/AbstractTokenizer.js
var C = class {
	constructor(e) {
		this.numBuffer = /* @__PURE__ */ new Uint8Array(10), this.position = 0, this.maxBufferSize = y(e), S(e?.abortSignal), this.onClose = e?.onClose, e?.abortSignal && this.addAbortListener(e.abortSignal, () => {
			this.abort().catch(() => {});
		});
	}
	addAbortListener(e, t) {
		this.abortSignal = e, this.abortListener = t, e.addEventListener("abort", t, { once: !0 });
	}
	removeAbortListener() {
		this.abortListener && this.abortSignal?.removeEventListener("abort", this.abortListener), this.abortSignal = void 0, this.abortListener = void 0;
	}
	async readToken(e, t = this.position) {
		this.validateTokenRead(e.len, t);
		let n = new Uint8Array(e.len);
		if (await this.readBuffer(n, { position: t }) < e.len) throw new l();
		return e.get(n, 0);
	}
	async peekToken(e, t = this.position) {
		let n = t ?? this.position;
		this.validateTokenRead(e.len, n, !0);
		let r = new Uint8Array(e.len);
		if (await this.peekBuffer(r, { position: n }) < e.len) throw new l();
		return e.get(r, 0);
	}
	async readNumber(e) {
		if (await this.readBuffer(this.numBuffer, { length: e.len }) < e.len) throw new l();
		return e.get(this.numBuffer, 0);
	}
	async peekNumber(e) {
		if (await this.peekBuffer(this.numBuffer, { length: e.len }) < e.len) throw new l();
		return e.get(this.numBuffer, 0);
	}
	async ignore(e) {
		if (e < 0) throw RangeError("ignore length must be ≥ 0 bytes");
		if (this.validateLength(e, "ignore length"), this.validateLength(this.position + e, "end position"), this.fileInfo.size !== void 0) {
			let t = Math.max(0, this.fileInfo.size - this.position);
			if (e > t) return this.position += t, t;
		}
		return this.position += e, e;
	}
	close() {
		return this.closePromise ||= (this.removeAbortListener(), Promise.resolve().then(() => this.closeOnce())), this.closePromise;
	}
	async closeOnce() {
		await this.abort(), await this.onClose?.();
	}
	validateLength(e, t) {
		if (!Number.isSafeInteger(e) || e < 0) throw RangeError(`${t} must be a non-negative safe integer`);
	}
	validateBufferSize(e) {
		if (this.validateLength(e, "buffer length"), e > this.maxBufferSize) throw new v(e, this.maxBufferSize);
	}
	validateTokenRead(e, t, n = !1) {
		if (this.validateBufferSize(e), this.validateLength(t, "position"), this.validateLength(t + e, "end position"), !this.supportsRandomAccess() && t < this.position) throw Error("`options.position` must be equal or greater than `tokenizer.position`");
		if (n && !this.supportsRandomAccess() && this.validateBufferSize(e + t - this.position), this.fileInfo.size !== void 0 && e > this.fileInfo.size - t) throw new l();
	}
	normalizeOptions(e, t) {
		let n = t?.length ?? e.length, r = t?.position ?? this.position;
		if (this.validateLength(n, "length"), this.validateLength(r, "position"), this.validateLength(r + n, "end position"), n > e.length) throw RangeError("length must not exceed the target buffer length");
		if (!this.supportsRandomAccess() && r < this.position) throw Error("`options.position` must be equal or greater than `tokenizer.position`");
		return {
			length: n,
			position: r,
			mayBeLess: t?.mayBeLess ?? !1
		};
	}
	abort() {
		return this.removeAbortListener(), Promise.resolve();
	}
}, w = class extends C {
	constructor(e, t) {
		super(t), this.blob = e, this.fileInfo = {
			...t?.fileInfo ?? {},
			size: e.size,
			mimeType: e.type
		};
	}
	async readBuffer(e, t) {
		let n = this.normalizeOptions(e, t), r = await this.peekBuffer(e, n);
		return this.position = n.position + r, r;
	}
	async peekBuffer(e, t) {
		let n = this.normalizeOptions(e, t), r = Math.max(0, Math.min(this.blob.size - n.position, n.length));
		if (!n.mayBeLess && r < n.length) throw new l();
		for (let t = 0; t < r;) {
			let i = Math.min(this.maxBufferSize, r - t), a = n.position + t, o = await this.blob.slice(a, a + i).arrayBuffer();
			e.set(new Uint8Array(o), t), t += i;
		}
		return r;
	}
	close() {
		return super.close();
	}
	supportsRandomAccess() {
		return !0;
	}
	setPosition(e) {
		this.validateLength(e, "position"), this.position = e;
	}
}, T = class extends C {
	constructor(e, t) {
		super(t), this.uint8Array = e, this.fileInfo = {
			...t?.fileInfo ?? {},
			size: e.length
		};
	}
	async readBuffer(e, t) {
		let n = this.normalizeOptions(e, t), r = await this.peekBuffer(e, n);
		return this.position = n.position + r, r;
	}
	async peekBuffer(e, t) {
		let n = this.normalizeOptions(e, t), r = Math.max(0, Math.min(this.uint8Array.length - n.position, n.length));
		if (!n.mayBeLess && r < n.length) throw new l();
		return e.set(this.uint8Array.subarray(n.position, n.position + r)), r;
	}
	close() {
		return super.close();
	}
	supportsRandomAccess() {
		return !0;
	}
	setPosition(e) {
		this.validateLength(e, "position"), this.position = e;
	}
};
// node_modules/.pnpm/strtok3@10.8.0/node_modules/strtok3/lib/core.js
function E(e, t) {
	return new T(e, t);
}
function D(e, t) {
	return new w(e, t);
}
// node_modules/.pnpm/music-metadata@13.0.3/node_modules/music-metadata/lib/common/FourCC.js
var O = /* @__PURE__ */ t(c(), 1), k = /^[\x21-\x7e©][\x20-\x7e\x00()]{3}/, A = {
	len: 4,
	get: (e, t) => {
		let n = _(e.subarray(t, t + A.len), "latin1");
		if (!n.match(k)) throw new d(`FourCC contains invalid characters: ${x(n)} "${n}"`);
		return n;
	},
	put: (e, t, r) => {
		let i = n(r, "latin1");
		if (i.length !== 4) throw new m("Invalid length");
		return e.set(i, t), t + 4;
	}
}, j = {
	text_utf8: 0,
	binary: 1,
	external_info: 2,
	reserved: 3
}, M = {
	len: 52,
	get: (e, t) => ({
		ID: A.get(e, t),
		version: o.get(e, t + 4) / 1e3,
		descriptorBytes: o.get(e, t + 8),
		headerBytes: o.get(e, t + 12),
		seekTableBytes: o.get(e, t + 16),
		headerDataBytes: o.get(e, t + 20),
		apeFrameDataBytes: o.get(e, t + 24),
		apeFrameDataBytesHigh: o.get(e, t + 28),
		terminatingDataBytes: o.get(e, t + 32),
		fileMD5: new a(16).get(e, t + 36)
	})
}, N = {
	len: 24,
	get: (e, t) => ({
		compressionLevel: s.get(e, t),
		formatFlags: s.get(e, t + 2),
		blocksPerFrame: o.get(e, t + 4),
		finalFrameBlocks: o.get(e, t + 8),
		totalFrames: o.get(e, t + 12),
		bitsPerSample: s.get(e, t + 16),
		channel: s.get(e, t + 18),
		sampleRate: o.get(e, t + 20)
	})
}, P = {
	len: 32,
	get: (e, t) => ({
		ID: new r(8, "ascii").get(e, t),
		version: o.get(e, t + 8),
		size: o.get(e, t + 12),
		fields: o.get(e, t + 16),
		flags: I(o.get(e, t + 20))
	})
}, F = {
	len: 8,
	get: (e, t) => ({
		size: o.get(e, t),
		flags: I(o.get(e, t + 4))
	})
};
function I(e) {
	return {
		containsHeader: L(e, 31),
		containsFooter: L(e, 30),
		isHeader: L(e, 29),
		readOnly: L(e, 0),
		dataType: (e & 6) >> 1
	};
}
function L(e, t) {
	return !!(e & 1 << t);
}
// node_modules/.pnpm/music-metadata@13.0.3/node_modules/music-metadata/lib/apev2/APEv2Parser.js
var R = /* @__PURE__ */ e({
	APEv2Parser: () => U,
	APEv2TagParser: () => W
}), z = (0, O.default)("music-metadata:parser:APEv2"), B = "APEv2", V = class extends f("APEv2") {};
function H(e, t, n) {
	return new U(e, t, n).tryParseApeHeader();
}
var U = class e extends g {
	static calculateDuration(e) {
		let t = e.totalFrames > 1 ? e.blocksPerFrame * (e.totalFrames - 1) : 0;
		return t += e.finalFrameBlocks, t / e.sampleRate;
	}
	static async findApeFooterOffset(e, t) {
		let n = new Uint8Array(P.len), r = e.position;
		if (t <= P.len) z(`Offset is too small to read APE footer: offset=${t}`);
		else if (t > P.len) {
			await e.readBuffer(n, { position: t - P.len }), e.setPosition(r);
			let i = P.get(n, 0);
			if (i.ID === "APETAGEX") return i.flags.isHeader ? z(`APE Header found at offset=${t - P.len}`) : (z(`APE Footer found at offset=${t - P.len}`), t -= i.size), {
				footer: i,
				offset: t
			};
		}
	}
	static parseTagFooter(t, n, r) {
		let i = P.get(n, n.length - P.len);
		if (i.ID !== "APETAGEX") throw new V("Unexpected APEv2 Footer ID preamble value");
		return new e(t, E(n, h(r)), r).parseTags(i);
	}
	ape = {};
	async tryParseApeHeader() {
		if (this.tokenizer.fileInfo.size && this.tokenizer.fileInfo.size - this.tokenizer.position < P.len) {
			z("No APEv2 header found, end-of-file reached");
			return;
		}
		let t = await this.tokenizer.peekToken(P);
		if (t.ID === "APETAGEX") return await this.tokenizer.ignore(P.len), this.parseTags(t);
		if (z(`APEv2 header not found at offset=${this.tokenizer.position}`), this.tokenizer.fileInfo.size) {
			let t = this.tokenizer.fileInfo.size - this.tokenizer.position, n = await this.readTagValue(t);
			return e.parseTagFooter(this.metadata, n, this.options);
		}
	}
	async parse() {
		let e = await this.tokenizer.readToken(M);
		if (e.ID !== "MAC ") throw new V("Unexpected descriptor ID");
		this.ape.descriptor = e;
		let t = e.descriptorBytes - M.len, n = await (t > 0 ? this.parseDescriptorExpansion(t) : this.parseHeader());
		return this.metadata.setAudioOnly(), await this.tokenizer.ignore(n.forwardBytes), this.tryParseApeHeader();
	}
	async parseTags(e) {
		if (e.fields > p(this.options)) throw new V(`Tag item count ${e.fields} exceeds entry limit ${p(this.options)}`);
		let t = /* @__PURE__ */ new Uint8Array(256), n = e.size - P.len;
		z(`Parse APE tags at offset=${this.tokenizer.position}, size=${n}`);
		for (let i = 0; i < e.fields; i++) {
			if (n < F.len) {
				this.metadata.addWarning(`APEv2 Tag-header: ${e.fields - i} items remaining, but no more tag data to read.`);
				break;
			}
			let a = await this.tokenizer.readToken(F);
			if (n -= F.len, a.size >= n) throw new V(`Invalid tag item size: ${a.size}`);
			let o = await this.tokenizer.peekBuffer(t, {
				length: Math.min(t.length, n - a.size),
				mayBeLess: !0
			}), s = t.subarray(0, o).indexOf(0);
			if (s === -1) throw new V("Unterminated tag item key");
			let c = await this.tokenizer.readToken(new r(s, "ascii"));
			if (await this.tokenizer.ignore(1), n -= c.length + 1, this.tokenizer.fileInfo.size !== void 0 && a.size > this.tokenizer.fileInfo.size - this.tokenizer.position) throw new V(`Invalid tag item size: ${a.size}`);
			switch (n -= a.size, a.flags.dataType) {
				case j.text_utf8: {
					let e = _(await this.readTagValue(a.size), "utf-8"), t = 1;
					for (let n = e.indexOf("\0"); n >= 0; n = e.indexOf("\0", n + 1)) ++t;
					if (t > p(this.options)) throw new V(`Text value count ${t} exceeds entry limit ${p(this.options)}`);
					let n = e.split(/\x00/g);
					await Promise.all(n.map((e) => this.metadata.addTag(B, c, e)));
					break;
				}
				case j.binary:
					if (this.options.skipCovers) await this.tokenizer.ignore(a.size);
					else {
						let e = await this.readTagValue(a.size);
						s = b(e);
						let t = _(e.subarray(0, s), "utf-8"), n = e.subarray(s + 1);
						await this.metadata.addTag(B, c, {
							description: t,
							data: n
						});
					}
					break;
				case j.external_info:
					z(`Ignore external info ${c}`), await this.tokenizer.ignore(a.size);
					break;
				case j.reserved: z(`Ignore external info ${c}`), this.metadata.addWarning(`APEv2 header declares a reserved datatype for "${c}"`), await this.tokenizer.ignore(a.size);
			}
		}
	}
	async readTagValue(e) {
		return u(this.tokenizer, e, this.options, void 0, (e) => new V(e));
	}
	async parseDescriptorExpansion(e) {
		return await this.tokenizer.ignore(e), this.parseHeader();
	}
	async parseHeader() {
		let t = await this.tokenizer.readToken(N);
		if (this.metadata.setFormat("lossless", !0), this.metadata.setFormat("container", "Monkey's Audio"), this.metadata.setFormat("codec", "Monkey's Audio"), this.metadata.setFormat("bitsPerSample", t.bitsPerSample), this.metadata.setFormat("sampleRate", t.sampleRate), this.metadata.setFormat("numberOfChannels", t.channel), this.metadata.setFormat("duration", e.calculateDuration(t)), !this.ape.descriptor) throw new V("Missing APE descriptor");
		return { forwardBytes: this.ape.descriptor.seekTableBytes + this.ape.descriptor.headerDataBytes + this.ape.descriptor.apeFrameDataBytes + this.ape.descriptor.terminatingDataBytes };
	}
}, W = class extends U {
	async parse() {
		let e = await this.tokenizer.readToken(P);
		if (e.ID !== "APETAGEX" || e.version !== 2e3 || !e.flags.isHeader || e.size < P.len) throw new V("Invalid leading APEv2 tag header");
		let t = this.tokenizer.position + e.size - P.len, n = this.tokenizer.fileInfo.size;
		if (n !== void 0 && t > n) throw new V("Leading APEv2 tag exceeds file size");
		await this.parseTags(e);
		let r = t - this.tokenizer.position;
		if (r > 0 && await this.tokenizer.ignore(r) !== r) throw new V("Truncated leading APEv2 tag");
		let i = new Uint8Array(P.len);
		if (await this.tokenizer.peekBuffer(i, { mayBeLess: !0 }) === P.len) {
			let t = P.get(i, 0);
			t.ID === e.ID && !t.flags.isHeader && t.version === e.version && t.size === e.size && t.fields === e.fields && await this.tokenizer.ignore(P.len);
		}
	}
};
export { D as a, A as i, R as n, H as r, U as t };
