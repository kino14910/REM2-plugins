import { L as FieldDecodingError, f as StringType } from "./BasicParser-CkSmO5Iv.js";
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/common/Util.js
function orderTags(nativeTags) {
	const tags = Object.create(null);
	for (const { id, value } of nativeTags) (tags[id] ||= []).push(value);
	return tags;
}
/** Build a snapshot only when the typed view is requested, including custom keys. */
function toNativeTyped(native) {
	const typed = Object.create(null);
	for (const [format, tags] of Object.entries(native)) typed[format] = orderTags(tags);
	return typed;
}
function getBit(buf, off, bit) {
	return (buf[off] & 1 << bit) !== 0;
}
/**
* Find delimiting zero in uint8Array
* @param uint8Array Uint8Array to find the zero delimiter in
* @param encoding The string encoding used
* @return position in uint8Array where zero found, or uint8Array.length if not found
*/
function findZero(uint8Array, encoding) {
	const len = uint8Array.length;
	if (encoding === "utf-16le" || encoding === "utf-16be") {
		for (let i = 0; i + 1 < len; i += 2) if (uint8Array[i] === 0 && uint8Array[i + 1] === 0) return i;
		return len;
	}
	for (let i = 0; i < len; i++) if (uint8Array[i] === 0) return i;
	return len;
}
function trimRightNull(x) {
	const pos0 = x.indexOf("\0");
	return pos0 === -1 ? x : x.substring(0, pos0);
}
/** Split text, validating the value count before allocation. By default, omit empty segments except for empty results. */
function splitText(text, separator, context, validateCount, { keepEmpty = false } = {}) {
	if (separator.length === 0) throw new RangeError("Text separator must not be empty");
	let count = 0;
	let start = 0;
	for (let end = text.indexOf(separator); end >= 0; end = text.indexOf(separator, start)) {
		if (keepEmpty || end > start) ++count;
		start = end + separator.length;
	}
	if (keepEmpty || start < text.length) ++count;
	validateCount(Math.max(count, 1), context);
	const values = [];
	start = 0;
	for (let end = text.indexOf(separator); end >= 0; end = text.indexOf(separator, start)) {
		if (keepEmpty || end > start) values.push(text.slice(start, end));
		start = end + separator.length;
	}
	if (keepEmpty || start < text.length) values.push(text.slice(start));
	else if (values.length === 0) values.push("");
	return values;
}
function swapBytes(uint8Array) {
	const l = uint8Array.length;
	if ((l & 1) !== 0) throw new FieldDecodingError("Buffer length must be even");
	for (let i = 0; i < l; i += 2) {
		const a = uint8Array[i];
		uint8Array[i] = uint8Array[i + 1];
		uint8Array[i + 1] = a;
	}
	return uint8Array;
}
/**
* Decode string
*/
function decodeString(uint8Array, encoding) {
	if (uint8Array[0] === 255 && uint8Array[1] === 254) return decodeString(uint8Array.subarray(2), encoding);
	if (encoding === "utf-16le" && uint8Array[0] === 254 && uint8Array[1] === 255) {
		if ((uint8Array.length & 1) !== 0) throw new FieldDecodingError("Expected even number of octets for 16-bit unicode string");
		return decodeString(swapBytes(uint8Array), encoding);
	}
	if (encoding === "utf-16be") {
		if ((uint8Array.length & 1) !== 0) throw new FieldDecodingError("Expected even number of octets for 16-bit unicode string");
		return new StringType(uint8Array.length, "utf-16le").get(swapBytes(Uint8Array.from(uint8Array)), 0);
	}
	return new StringType(uint8Array.length, encoding).get(uint8Array, 0);
}
function stripNulls(str) {
	str = str.replace(/^\x00+/g, "");
	str = str.replace(/\x00+$/g, "");
	return str;
}
/**
* Read bit-aligned number start from buffer
* Total offset in bits = byteOffset * 8 + bitOffset
* @param source Byte buffer
* @param byteOffset Starting offset in bytes
* @param bitOffset Starting offset in bits: 0 = most significant bit
* @param len Length of number in bits
* @return Decoded bit aligned number
*/
function getBitAllignedNumber(source, byteOffset, bitOffset, len) {
	const byteOff = byteOffset + ~~(bitOffset / 8);
	const bitOff = bitOffset % 8;
	const value = source[byteOff] & 255 >> bitOff;
	const bitsLeft = len + bitOff - 8;
	if (bitsLeft <= 0) return value >> -bitsLeft;
	return value << bitsLeft | getBitAllignedNumber(source, byteOff + 1, 0, bitsLeft);
}
/**
* Read bit-aligned number start from buffer
* Total offset in bits = byteOffset * 8 + bitOffset
* @param source Byte Uint8Array
* @param byteOffset Starting offset in bytes
* @param bitOffset Starting offset in bits: 0 = most significant bit, 7 is the least significant bit
* @return True if bit is set
*/
function isBitSet(source, byteOffset, bitOffset) {
	return getBitAllignedNumber(source, byteOffset, bitOffset, 1) === 1;
}
function a2hex(str) {
	const arr = [];
	for (let i = 0, l = str.length; i < l; i++) {
		const hex = Number(str.charCodeAt(i)).toString(16);
		arr.push(hex.length === 1 ? `0${hex}` : hex);
	}
	return arr.join(" ");
}
/**
* Convert power ratio to DB
* ratio: [0..1]
*/
function ratioToDb(ratio) {
	return 10 * Math.log10(ratio);
}
/**
* Convert dB to ratio
* db Decibels
*/
function dbToRatio(dB) {
	return 10 ** (dB / 10);
}
/**
* Convert replay gain to ratio and Decibel
* @param value string holding a ratio like '0.034' or '-7.54 dB'
*/
function toRatio(value) {
	const match = value.trim().match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*(dB)?$/i);
	if (!match) return;
	const number = Number(match[1]);
	if (!Number.isFinite(number)) return;
	const ratio = match[2] ? dbToRatio(number) : number;
	if (!Number.isFinite(ratio) || ratio < 0) return;
	return {
		dB: match[2] ? number : ratioToDb(ratio),
		ratio
	};
}
/**
* Decode a big-endian unsigned integer from a Uint8Array.
* Supports any nonempty byte length, provided the value is a safe integer.
* Rejects values above Number.MAX_SAFE_INTEGER rather than losing precision.
*/
function decodeUintBE(uint8Array) {
	if (uint8Array.length === 0) throw new FieldDecodingError("decodeUintBE: empty Uint8Array");
	let value = 0;
	for (const byte of uint8Array) {
		value = value * 256 + byte;
		if (!Number.isSafeInteger(value)) throw new FieldDecodingError("decodeUintBE: value exceeds Number.MAX_SAFE_INTEGER");
	}
	return value;
}
/** Format bytes as lowercase hexadecimal, preserving leading zeroes. */
function uint8ArrayToHex(uint8Array) {
	let hex = "";
	for (const byte of uint8Array) hex += byte.toString(16).padStart(2, "0");
	return hex;
}
export { getBit as a, splitText as c, toRatio as d, trimRightNull as f, findZero as i, stripNulls as l, decodeString as n, getBitAllignedNumber as o, uint8ArrayToHex as p, decodeUintBE as r, isBitSet as s, a2hex as t, toNativeTyped as u };
