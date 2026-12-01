import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { F as t, R as n, h as r, j as i, k as a, r as o, z as s } from "./BasicParser-jjr9GkrK.js";
import { a as c, c as l, i as u, n as d, r as f } from "./Util-Bjo5zIEB.js";
import { t as p } from "./ID3v1Parser-DYtqIb4E.js";
import { n as m, t as h } from "./id3v2-w-jXg37P.js";
import { a as g, i as _, r as v } from "./ID3v2Token-CPy9sY0K.js";
// node_modules/.pnpm/music-metadata@13.0.3/node_modules/music-metadata/lib/id3v2/FrameHeader.js
function y(e) {
	switch (e) {
		case 2: return 6;
		case 3:
		case 4: return 10;
		default: throw E(e);
	}
}
function b(e, t) {
	return t === 3 ? {
		status: {
			tag_alter_preservation: c(e, 0, 7),
			file_alter_preservation: c(e, 0, 6),
			read_only: c(e, 0, 5)
		},
		format: {
			compression: c(e, 1, 7),
			encryption: c(e, 1, 6),
			grouping_identity: c(e, 1, 5),
			unsynchronisation: !1,
			data_length_indicator: !1
		}
	} : {
		status: {
			tag_alter_preservation: c(e, 0, 6),
			file_alter_preservation: c(e, 0, 5),
			read_only: c(e, 0, 4)
		},
		format: {
			grouping_identity: c(e, 1, 6),
			compression: c(e, 1, 3),
			encryption: c(e, 1, 2),
			unsynchronisation: c(e, 1, 1),
			data_length_indicator: c(e, 1, 0)
		}
	};
}
function x(e, t, n, r) {
	let a = i.get(n, 4);
	return a === r ? r : n.subarray(4, 8).some((e) => e & 128) || !S(e, t + r) && S(e, t + a) ? a : r;
}
function S(e, t) {
	if (t >= e.length) return t === e.length;
	if (e[t] === 0) return e.subarray(t).every((e) => e === 0);
	if (t + 10 > e.length || !/^[A-Z0-9]{4}$/.test(s(e.subarray(t, t + 4), "ascii"))) return !1;
	let n = e.length - t - 10;
	return e.subarray(t + 4, t + 8).some((e) => e & 128) ? i.get(e, t + 4) <= n : m.get(e, t + 4) <= n || i.get(e, t + 4) <= n;
}
function C(e, t, n) {
	switch (t) {
		case 2: return w(e, t, n);
		case 3:
		case 4: return T(e, t, n);
		default: throw E(t);
	}
}
function w(e, t, n) {
	let r = {
		id: s(e.subarray(0, 3), "ascii"),
		length: a.get(e, 3)
	};
	return r.id.match(/^[A-Z0-9]{3}$/) || n.addWarning(`Invalid ID3v2.${t} frame-header-ID: ${r.id}`), r;
}
function T(e, t, n) {
	let r = {
		id: s(e.subarray(0, 4), "ascii"),
		length: (t === 4 ? m : i).get(e, 4),
		flags: b(e.subarray(8, 10), t)
	};
	return r.id.match(/^[A-Z0-9]{4}$/) || n.addWarning(`Invalid ID3v2.${t} frame-header-ID: ${r.id}`), r;
}
function E(e) {
	throw new P(`Unexpected majorVer: ${e}`);
}
// node_modules/.pnpm/music-metadata@13.0.3/node_modules/music-metadata/lib/id3v2/ID3v2ChapterToken.js
var D = {
	len: 16,
	get: (e, t) => {
		let n = i.get(e, t + 8), r = i.get(e, t + 12);
		return {
			startTime: i.get(e, t),
			endTime: i.get(e, t + 4),
			startOffset: n === 4294967295 ? void 0 : n,
			endOffset: r === 4294967295 ? void 0 : r
		};
	}
}, O = (0, (/* @__PURE__ */ e(n(), 1)).default)("music-metadata:id3v2:frame-parser"), k = "latin1", A = {
	encoding: k,
	bom: !1
};
function j(e, t = o) {
	let n = [], r = (e) => {
		if (n.length >= t) throw new P(`TCON value count ${n.length + 1} exceeds entry limit ${t}`);
		n.push(e);
	}, i = "";
	for (let t = 0; t < e.length;) {
		let n = e.indexOf("(", t);
		if (n < 0) {
			i += e.slice(t);
			break;
		}
		if (i += e.slice(t, n), e[n + 1] === "(") {
			i += "(", t = n + 2;
			continue;
		}
		let a = e.indexOf(")", n + 1);
		if (a < 0) break;
		i !== "" && (r(i), i = "");
		let o = M(e.slice(n + 1, a));
		o && r(o), t = a + 1;
	}
	return i && (n.length === 0 && i.match(/^\d*$/) && (i = M(i)), i && r(i)), n;
}
function M(e) {
	if (e === "RX") return "Remix";
	if (e === "CR") return "Cover";
	if (e.match(/^\d*$/)) return p[Number.parseInt(e, 10)];
}
var N = class e {
	maxEntries;
	embeddedFrameDepth = 0;
	major;
	warningCollector;
	constructor(e, t, n = o) {
		this.maxEntries = n, this.major = e, this.warningCollector = t;
	}
	validateTextValues = (e, t) => {
		if (e > this.maxEntries) throw new P(`${t} value count ${e} exceeds entry limit ${this.maxEntries}`);
	};
	readData(n, r, a) {
		if (n.length === 0) {
			if (r === "CHAP" || r === "CTOC") throw new P(`Truncated ${r} header`);
			this.warningCollector.addWarning(`id3v2.${this.major} header has empty tag type=${r}`);
			return;
		}
		let { encoding: o, bom: s } = _.get(n, 0), c = n.length, l = 0, p = [], m = e.getNullTerminatorLength(o), y;
		switch (O(`Parsing tag type=${r}, encoding=${o}, bom=${s}`), r !== "TXXX" && r[0] === "T" ? "T*" : r) {
			case "T*":
			case "GRP1":
			case "GP1":
			case "IPL":
			case "IPLS":
			case "MVIN":
			case "MVNM":
			case "PCS":
			case "PCST": {
				let t;
				try {
					t = e.trimNullPadding(d(n.subarray(1), o));
				} catch (e) {
					if (e instanceof Error) {
						this.warningCollector.addWarning(`id3v2.${this.major} type=${r} header has invalid string value: ${e.message}`);
						break;
					}
					throw e;
				}
				switch (r) {
					case "TMCL":
					case "TIPL":
					case "IPL":
					case "IPLS":
						p = this.functionList(this.splitValue(r, t));
						break;
					case "TRK":
					case "TRCK":
					case "TPOS":
					case "TIT1":
					case "TIT2":
					case "TIT3":
						p = t;
						break;
					case "TCOM":
					case "TEXT":
					case "TOLY":
					case "TOPE":
					case "TPE1":
					case "TSRC":
						p = this.splitValue(r, t);
						break;
					case "TCO":
					case "TCON": {
						let e = [];
						for (let n of this.splitValue(r, t)) for (let t of j(n, this.maxEntries)) this.validateTextValues(e.length + 1, "TCON"), e.push(t);
						p = e;
						break;
					}
					case "PCS":
					case "PCST":
						p = this.major >= 4 ? this.splitValue(r, t) : [t], p = Array.isArray(p) && p[0] === "" ? 1 : 0;
						break;
					default: p = this.major >= 4 ? this.splitValue(r, t) : [t];
				}
				break;
			}
			case "TXXX": {
				let t = e.readIdentifierAndData(n.subarray(1), o);
				p = {
					description: t.id,
					text: this.splitValue(r, e.trimNullPadding(d(t.data, o)), t.id)
				};
				break;
			}
			case "PIC":
			case "APIC":
				if (a) {
					let t = {};
					switch (n = n.subarray(1), this.major) {
						case 2:
							t.format = d(n.subarray(0, 3), "latin1"), n = n.subarray(3);
							break;
						case 3:
						case 4:
							y = u(n, k), t.format = d(n.subarray(0, y), k), n = n.subarray(y + 1);
							break;
						default: throw F(this.major);
					}
					t.format = e.fixPictureMimeType(t.format), t.type = h[n[0]], n = n.subarray(1), y = u(n, o), t.description = d(n.subarray(0, y), o), n = n.subarray(y + m), t.data = n, p = t;
				}
				break;
			case "CNT":
			case "PCNT":
				p = f(n);
				break;
			case "SYLT": {
				let t = v.get(n, 0);
				n = n.subarray(v.len);
				let r = {
					descriptor: "",
					language: t.language,
					contentType: t.contentType,
					timeStampFormat: t.timeStampFormat,
					syncText: []
				}, a = !1;
				for (; n.length > 0;) {
					let o = e.readNullTerminatedString(n, t.encoding);
					if (n = n.subarray(o.len), a) {
						this.validateTextValues(r.syncText.length + 1, "SYLT");
						let e = i.get(n, 0);
						n = n.subarray(i.len), r.syncText.push({
							text: o.text,
							timestamp: e
						});
					} else r.descriptor = o.text, a = !0;
				}
				p = r;
				break;
			}
			case "ULT":
			case "USLT":
			case "COM":
			case "COMM": {
				let t = g.get(n, l);
				l += g.len;
				let r = e.readNullTerminatedString(n.subarray(l), t.encoding);
				l += r.len;
				let i = e.readNullTerminatedString(n.subarray(l), t.encoding);
				p = {
					language: t.language,
					descriptor: r.text,
					text: i.text
				};
				break;
			}
			case "UFID": {
				let t = e.readIdentifierAndData(n, k);
				p = {
					owner_identifier: t.id,
					identifier: t.data
				};
				break;
			}
			case "PRIV": {
				let t = e.readIdentifierAndData(n, k);
				p = {
					owner_identifier: t.id,
					data: t.data
				};
				break;
			}
			case "POPM": {
				n = n.subarray(l);
				let i = e.readNullTerminatedString(n, A), a = i.text;
				if (n = n.subarray(i.len), n.length === 0) {
					this.warningCollector.addWarning(`id3v2.${this.major} type=${r} POPM frame missing rating byte`), p = {
						email: a,
						rating: 0,
						counter: void 0
					};
					break;
				}
				let o = t.get(n, 0), s = n.subarray(t.len);
				p = {
					email: a,
					rating: o,
					counter: s.length > 0 ? f(s) : void 0
				};
				break;
			}
			case "GEOB": {
				let t = _.get(n, 0);
				n = n.subarray(1);
				let r = e.readNullTerminatedString(n, A), i = r.text;
				n = n.subarray(r.len);
				let a = e.readNullTerminatedString(n, t), o = a.text;
				n = n.subarray(a.len);
				let s = e.readNullTerminatedString(n, t), c = s.text;
				n = n.subarray(s.len), p = {
					type: i,
					filename: o,
					description: c,
					data: n
				};
				break;
			}
			case "WCOM":
			case "WCOP":
			case "WOAF":
			case "WOAR":
			case "WOAS":
			case "WORS":
			case "WPAY":
			case "WPUB":
				p = e.readNullTerminatedString(n, A).text;
				break;
			case "WXXX": {
				let t = _.get(n, 0);
				n = n.subarray(1);
				let r = e.readNullTerminatedString(n, t), i = r.text;
				n = n.subarray(r.len), p = {
					description: i,
					url: e.trimNullPadding(d(n, k))
				};
				break;
			}
			case "WFD":
			case "WFED":
				p = n[0] <= 3 ? e.readNullTerminatedString(n.subarray(1), {
					encoding: o,
					bom: s
				}).text : e.readNullTerminatedString(n, A).text;
				break;
			case "MCDI":
				p = n.subarray(0, c);
				break;
			case "CHAP":
				if (O("Reading CHAP"), y = n.indexOf(0), y < 0) throw new P("Missing CHAP element ID terminator");
				if (c - y - 1 < D.len) throw new P("Truncated CHAP header");
				p = {
					label: d(n.subarray(0, y), k),
					info: D.get(n, y + 1),
					frames: this.readEmbeddedFrames(n, y + 1 + D.len, a)
				};
				break;
			case "CTOC": {
				O("Reading CTOC");
				let e = n.indexOf(0);
				if (e < 0) throw new P("Missing CTOC element ID terminator");
				if (c - e - 1 < 2) throw new P("Truncated CTOC header");
				let r = d(n.subarray(0, e), k);
				l = e + 1;
				let i = t.get(n, l++), o = !!(i & 2), s = !!(i & 1), u = t.get(n, l++), f = [];
				for (let e = 0; e < u; e++) {
					let e = n.indexOf(0, l);
					if (e < 0) throw new P("Truncated CTOC child element ID");
					let t = d(n.subarray(l, e), k);
					f.push(t), l = e + 1;
				}
				p = {
					label: r,
					flags: {
						topLevel: o,
						ordered: s
					},
					childElementIds: f,
					frames: this.readEmbeddedFrames(n, l, a)
				};
				break;
			}
			default: O(`Warning: unsupported id3v2-tag-type: ${r}`);
		}
		return p;
	}
	readEmbeddedFrames(e, t, n) {
		let r = /* @__PURE__ */ new Map(), i = y(this.major);
		for (; t < e.length;) {
			if (e.length - t < i) throw new P("Truncated embedded ID3v2 frame header");
			let a = C(e.subarray(t), this.major, this.warningCollector);
			if (t += i, a.length > e.length - t) throw new P(`Embedded ID3v2 frame ${a.id} size ${a.length} exceeds remaining chapter data`);
			if (this.validateTextValues(r.size + 1, "Embedded frame"), this.embeddedFrameDepth >= 32) throw new P("Embedded ID3v2 frame nesting exceeds limit 32");
			++this.embeddedFrameDepth;
			let o;
			try {
				o = this.readData(e.subarray(t, t + a.length), a.id, n);
			} finally {
				--this.embeddedFrameDepth;
			}
			t += a.length, r.set(a.id, o);
		}
		return r;
	}
	static readNullTerminatedString(t, n) {
		let r = t.length, i = u(t, n.encoding);
		if (i >= r) return {
			text: d(t, n.encoding),
			len: r
		};
		let a = t.subarray(0, i);
		return {
			text: d(a, n.encoding),
			len: i + e.getNullTerminatorLength(n.encoding)
		};
	}
	static fixPictureMimeType(e) {
		switch (e = e.toLocaleLowerCase(), e) {
			case "jpg": return "image/jpeg";
			case "png": return "image/png";
		}
		return e;
	}
	functionList(e) {
		let t = /* @__PURE__ */ new Map();
		for (let n = 0; n < e.length; n += 2) {
			let r = e[n], i = e[n + 1];
			if (r === void 0 || i === void 0) break;
			let a = l(i, ",", "people-list", this.validateTextValues, { keepEmpty: !0 });
			t.set(r, (t.get(r) ?? []).concat(a));
		}
		return Object.fromEntries(t);
	}
	splitValue(t, n, r = "") {
		let i;
		return this.major < 4 ? (i = l(n, "\0", t, this.validateTextValues, { keepEmpty: !0 }), i.length > 1 ? t !== "IPL" && t !== "IPLS" && this.warningCollector.addWarning(`ID3v2.${this.major} ${t} uses non standard null-separator.`) : ([
			"TPE1",
			"TPE2",
			"TPE3",
			"TPE4",
			"TCOM",
			"TEXT",
			"TOLY",
			"TOPE",
			"TP1",
			"TCM",
			"TXT",
			"TOA",
			"TOL",
			"TSRC",
			"IPL",
			"IPLS"
		].includes(t) || t === "TXXX" && [
			"ARTISTS",
			"MUSICBRAINZ ARTIST ID",
			"MUSICBRAINZ COMPOSER ID",
			"MUSICBRAINZ ORIGINAL ARTIST ID",
			"MUSICBRAINZ ALBUM ARTIST ID",
			"MUSICBRAINZ ALBUM TYPE",
			"ISRC"
		].includes(r.toUpperCase())) && (i = l(n, "/", t, this.validateTextValues, { keepEmpty: !0 }))) : i = l(n, "\0", t, this.validateTextValues, { keepEmpty: !0 }), e.trimArray(i);
	}
	static trimArray(t) {
		return t.map((t) => e.trimNullPadding(t).trim());
	}
	static trimNullPadding(e) {
		let t = e.length;
		for (; t > 0 && e.charCodeAt(t - 1) === 0;) t--;
		return t === e.length ? e : e.slice(0, t);
	}
	static readIdentifierAndData(t, n) {
		let r = e.readNullTerminatedString(t, {
			encoding: n,
			bom: !1
		});
		return {
			id: r.text,
			data: t.subarray(r.len)
		};
	}
	static getNullTerminatorLength(e) {
		return e.startsWith("utf-16") ? 2 : 1;
	}
}, P = class extends r("id3v2") {};
function F(e) {
	throw new P(`Unexpected majorVer: ${e}`);
}
export { C as a, x as i, P as n, y as r, N as t };
