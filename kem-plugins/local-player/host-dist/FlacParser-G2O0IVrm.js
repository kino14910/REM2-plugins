import { i as __toESM, n as __exportAll } from "./rolldown-runtime-DYf_mQCB.js";
import { A as getMaxMemoryAllocation, B as makeUnexpectedFileContentError, F as validateAllocation, H as isRandomAccessTokenizer, S as Uint8ArrayType, T as textDecode, W as EndOfStreamError, _ as UINT32_BE, c as INT32_LE, f as StringType, h as UINT24_BE, j as getMaxMetadataEntries, p as UINT16_BE, v as UINT32_LE, w as require_src, x as UINT8 } from "./BasicParser-CkSmO5Iv.js";
import { i as FourCcToken } from "./APEv2Parser-CQ8T0cdR.js";
import { t as AbstractID3Parser } from "./AbstractID3Parser-7oHysdeg.js";
import { u as attachedPictureType } from "./host.mjs";
import { o as getBitAllignedNumber } from "./Util-CJzD_qTC.js";
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/tokens/flac.js
var import_src = /* @__PURE__ */ __toESM(require_src(), 1);
/**
* FLAC supports up to 128 kinds of metadata blocks; currently the following are defined:
* Ref: https://xiph.org/flac/format.html#metadata_block
*/
var BlockType = {
	STREAMINFO: 0,
	PADDING: 1,
	APPLICATION: 2,
	SEEKTABLE: 3,
	VORBIS_COMMENT: 4,
	CUESHEET: 5,
	PICTURE: 6
};
function ensureAvailable(buffer, offset, length, createError) {
	if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(length) || offset < 0 || length < 0 || offset + length > buffer.length) throw createError(`Cannot read ${length} byte(s) at offset ${offset} from a ${buffer.length}-byte buffer`);
}
var MAX_BLOCK_LENGTH = 16777215;
/**
* FLAC METADATA_BLOCK_HEADER.
* Ref: https://xiph.org/flac/format.html#metadata_block
*/
var BlockHeader = {
	len: 4,
	get(buffer, offset) {
		ensureAvailable(buffer, offset, BlockHeader.len, (message) => new RangeError(message));
		return {
			lastBlock: (buffer[offset] & 128) !== 0,
			type: buffer[offset] & 127,
			length: UINT24_BE.get(buffer, offset + 1)
		};
	},
	put(buffer, offset, value) {
		ensureAvailable(buffer, offset, BlockHeader.len, (message) => new RangeError(message));
		if (!Number.isSafeInteger(value.length) || value.length < 0 || value.length > MAX_BLOCK_LENGTH) throw new RangeError(`FLAC metadata block length must be between 0 and ${MAX_BLOCK_LENGTH}, got ${value.length}`);
		if (!Number.isSafeInteger(value.type) || value.type < 0 || value.type > 126) throw new RangeError(`FLAC metadata block type must be between 0 and 126, got ${value.type}`);
		buffer[offset] = (value.lastBlock ? 128 : 0) | value.type;
		return UINT24_BE.put(buffer, offset + 1, value.length);
	}
};
/**
* Decode a FLAC PICTURE block body.
*
* The decoder validates every length before reading, so a forged length cannot
* make it read outside the supplied buffer. It does not impose a policy limit
* on the picture data itself; callers should bound the block before calling it.
*/
function decodePicture(buffer, offset = 0, options = {}) {
	const createError = options.createError ?? ((message) => new RangeError(message));
	ensureAvailable(buffer, offset, 32, createError);
	let cursor = offset;
	const typeId = UINT32_BE.get(buffer, cursor);
	cursor += 4;
	const formatLength = UINT32_BE.get(buffer, cursor);
	cursor += 4;
	ensureAvailable(buffer, cursor, formatLength, createError);
	const format = textDecode(buffer.subarray(cursor, cursor + formatLength), "utf-8");
	cursor += formatLength;
	ensureAvailable(buffer, cursor, 4, createError);
	const descriptionLength = UINT32_BE.get(buffer, cursor);
	cursor += 4;
	ensureAvailable(buffer, cursor, descriptionLength, createError);
	const description = textDecode(buffer.subarray(cursor, cursor + descriptionLength), "utf-8");
	cursor += descriptionLength;
	ensureAvailable(buffer, cursor, 20, createError);
	const width = UINT32_BE.get(buffer, cursor);
	cursor += 4;
	const height = UINT32_BE.get(buffer, cursor);
	cursor += 4;
	const colourDepth = UINT32_BE.get(buffer, cursor);
	cursor += 4;
	const colours = UINT32_BE.get(buffer, cursor);
	cursor += 4;
	const dataLength = UINT32_BE.get(buffer, cursor);
	cursor += 4;
	ensureAvailable(buffer, cursor, dataLength, createError);
	const data = new Uint8Array(buffer.subarray(cursor, cursor + dataLength));
	cursor += dataLength;
	if (options.requireExactData && cursor !== buffer.length) throw createError(`FLAC PICTURE has ${buffer.length - cursor} trailing byte(s)`);
	return {
		typeId,
		type: attachedPictureType(typeId),
		format,
		description,
		width,
		height,
		colour_depth: colourDepth,
		indexed_color: colours,
		colourDepth,
		colours,
		data
	};
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/common/Base64.js
/**
* Decode a base64 string into a Uint8Array.
*
* Uses native byte decoding in Node.js, with `atob` as the browser fallback.
* Malformed input follows the native decoder's behavior; no recovery is attempted.
*/
function decodeBase64(value) {
	if (typeof Buffer !== "undefined") {
		const decoded = Buffer.from(value, "base64");
		return new Uint8Array(decoded.buffer, decoded.byteOffset, decoded.byteLength);
	}
	const binary = atob(value.replace(/\s/g, ""));
	const result = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i++) result[i] = binary.charCodeAt(i);
	return result;
}
function validateMaxComments(maxComments) {
	if (maxComments !== Number.POSITIVE_INFINITY && (!Number.isSafeInteger(maxComments) || maxComments < 0)) throw new RangeError("maxComments must be a non-negative safe integer or Infinity");
}
var VorbisCommentError$1 = class extends Error {
	constructor(message) {
		super(message);
		this.name = "VorbisCommentError";
	}
};
/**
* Low-level Vorbis Comment reader.
*
* The decoder preserves the original key spelling, order and duplicates. It
* leaves packet framing, tag normalization and metadata policy to callers.
*/
var VorbisDecoder$1 = class {
	data;
	offset;
	createError;
	maxComments;
	constructor(data, offset = 0, options = {}) {
		if (!Number.isSafeInteger(offset) || offset < 0 || offset > data.length) throw new RangeError(`Invalid Vorbis Comment offset ${offset} for a ${data.length}-byte buffer`);
		this.data = data;
		this.offset = offset;
		this.createError = options.createError ?? ((message) => new VorbisCommentError$1(message));
		this.maxComments = options.maxComments ?? 1e5;
		validateMaxComments(this.maxComments);
	}
	get remaining() {
		return this.data.length - this.offset;
	}
	readInt32() {
		if (this.remaining < 4) throw this.createError("Truncated Vorbis comment length");
		const value = UINT32_LE.get(this.data, this.offset);
		this.offset += 4;
		return value;
	}
	readStringUtf8() {
		const length = this.readInt32();
		if (length > this.remaining) throw this.createError(`Vorbis comment length ${length} exceeds remaining data ${this.remaining}`);
		const value = textDecode(this.data.subarray(this.offset, this.offset + length), "utf-8");
		this.offset += length;
		return value;
	}
	/**
	* Decode the shared structure, leaving packet framing and metadata policy to
	* callers. Iterating the returned comments consumes the underlying buffer.
	*/
	parseCommentList(createCountError = this.createError, maxComments = this.maxComments) {
		validateMaxComments(maxComments);
		const vendor = this.readStringUtf8();
		const count = this.readInt32();
		if (count > Math.floor(this.remaining / 4)) throw createCountError(`Vorbis comment count ${count} exceeds remaining data`);
		if (count > maxComments) throw createCountError(`Vorbis comment count ${count} exceeds entry limit ${maxComments}`);
		return {
			vendor,
			comments: this.parseUserComments(count)
		};
	}
	parseUserComment() {
		const offset0 = this.offset;
		const value = this.readStringUtf8();
		const separator = value.indexOf("=");
		return {
			key: value.substring(0, separator),
			value: value.substring(separator + 1),
			len: this.offset - offset0
		};
	}
	*parseUserComments(count) {
		for (let index = 0; index < count; index++) yield this.parseUserComment();
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/ogg/vorbis/Vorbis.js
/**
* Parse the METADATA_BLOCK_PICTURE
* Ref: https://wiki.xiph.org/VorbisComment#METADATA_BLOCK_PICTURE
* Ref: https://xiph.org/flac/format.html#metadata_block_picture
*/
var VorbisPictureToken = class VorbisPictureToken {
	options;
	static fromBase64(base64str) {
		return VorbisPictureToken.fromBuffer(decodeBase64(base64str));
	}
	static fromBuffer(buffer) {
		return new VorbisPictureToken(buffer.length).get(buffer, 0);
	}
	len;
	constructor(len, options = {}) {
		this.options = options;
		this.len = len;
	}
	get(buffer, offset) {
		return decodePicture(buffer.subarray(offset, offset + this.len), 0, this.options);
	}
};
/**
* Comment header decoder
* Ref: https://xiph.org/vorbis/doc/Vorbis_I_spec.html#x1-620004.2.1
*/
var CommonHeader = {
	len: 7,
	get: (buf, off) => {
		return {
			packetType: UINT8.get(buf, off),
			vorbis: new StringType(6, "ascii").get(buf, off + 1)
		};
	}
};
/**
* Identification header decoder
* Ref: https://xiph.org/vorbis/doc/Vorbis_I_spec.html#x1-630004.2.2
*/
var IdentificationHeader = {
	len: 23,
	get: (uint8Array, off) => {
		return {
			version: UINT32_LE.get(uint8Array, off + 0),
			channelMode: UINT8.get(uint8Array, off + 4),
			sampleRate: UINT32_LE.get(uint8Array, off + 5),
			bitrateMax: INT32_LE.get(uint8Array, off + 9),
			bitrateNominal: INT32_LE.get(uint8Array, off + 13),
			bitrateMin: INT32_LE.get(uint8Array, off + 17)
		};
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/ogg/vorbis/VorbisDecoder.js
var VorbisCommentError = class extends makeUnexpectedFileContentError("Vorbis") {};
/**
* Vorbis Comment decoder used by the reader.
*
* The shared decoder preserves the original key spelling; this boundary
* uppercases keys to keep `music-metadata`'s native-tag behavior unchanged.
*/
var VorbisDecoder = class extends VorbisDecoder$1 {
	constructor(data, offset = 0, options = {}) {
		super(data, offset, {
			createError: (message) => new VorbisCommentError(message),
			maxComments: options.maxComments ?? 1e5
		});
	}
	parseUserComment() {
		const tag = super.parseUserComment();
		return {
			...tag,
			key: tag.key.toUpperCase()
		};
	}
	parseCommentList(createCountError, maxComments) {
		return super.parseCommentList(createCountError, maxComments);
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/ogg/vorbis/VorbisStream.js
var debug$1 = (0, import_src.default)("music-metadata:parser:ogg:vorbis1");
var VorbisContentError = class extends makeUnexpectedFileContentError("Vorbis") {};
/**
* Vorbis 1 Parser.
* Used by OggStream
*/
var VorbisStream = class {
	pageSegments = [];
	bufferedPageLength = 0;
	metadata;
	options;
	lastPageHeader;
	parsePacketsOnPageEnd = false;
	maxBufferedSegments;
	durationOnLastPage = true;
	isMetadataComplete = false;
	constructor(metadata, options) {
		this.metadata = metadata;
		this.options = options;
		this.maxBufferedSegments = getMaxMetadataEntries(options);
	}
	/**
	* Vorbis 1 parser
	* @param header Ogg Page Header
	* @param pageData Page data
	*/
	async parsePage(header, pageData, lacingValues) {
		this.lastPageHeader = header;
		if (header.headerType.firstPage) this.parseFirstPage(header, pageData);
		else {
			const eager = this.parsePacketsOnPageEnd && lacingValues !== void 0;
			if (header.headerType.continued && this.pageSegments.length === 0) throw new VorbisContentError("Cannot continue on previous page");
			if (!header.headerType.continued) await this.flush();
			if (!header.headerType.lastPage || header.headerType.continued || eager) {
				validateAllocation(this.bufferedPageLength + pageData.length, this.options);
				if (header.headerType.continued && this.pageSegments.length >= this.maxBufferedSegments) throw new VorbisContentError("Buffered Ogg page count exceeds entry limit");
				this.pageSegments.push(pageData);
				this.bufferedPageLength += pageData.length;
			}
			if (header.headerType.lastPage || eager && lacingValues.length > 0 && lacingValues[lacingValues.length - 1] < 255) await this.flush();
		}
	}
	mergeUint8Arrays(arrays) {
		if (arrays.length === 1) return arrays[0];
		const totalSize = arrays.reduce((acc, e) => acc + e.length, 0);
		validateAllocation(totalSize, this.options);
		const merged = new Uint8Array(totalSize);
		let offset = 0;
		for (const array of arrays) {
			merged.set(array, offset);
			offset += array.length;
		}
		return merged;
	}
	async flush() {
		if (this.pageSegments.length === 0) return;
		await this.parseFullPage(this.mergeUint8Arrays(this.pageSegments));
		this.pageSegments = [];
		this.bufferedPageLength = 0;
	}
	async parseUserComment(pageData, offset) {
		const tag = new VorbisDecoder(pageData, offset).parseUserComment();
		await this.addTag(tag.key, tag.value);
		return tag.len;
	}
	async addTag(id, value) {
		if (id === "METADATA_BLOCK_PICTURE" && typeof value === "string") {
			if (this.options.skipCovers) {
				debug$1("Ignore picture");
				return;
			}
			try {
				value = VorbisPictureToken.fromBase64(value);
			} catch (error) {
				if (typeof error === "object" && error !== null && "name" in error && error.name === "InvalidCharacterError") {
					this.metadata.addWarning("Invalid base64 in METADATA_BLOCK_PICTURE; picture skipped");
					return;
				}
				throw error;
			}
			debug$1(`Push picture: id=${id}, format=${value.format}`);
		} else debug$1(`Push tag: id=${id}, value=${value}`);
		await this.metadata.addTag("vorbis", id, value);
	}
	calculateDuration(enfOfStream) {
		if (this.lastPageHeader && (enfOfStream || this.lastPageHeader.headerType.lastPage) && this.metadata.format.sampleRate && this.lastPageHeader.absoluteGranulePosition >= 0) {
			this.metadata.setFormat("numberOfSamples", this.lastPageHeader.absoluteGranulePosition);
			this.metadata.setFormat("duration", this.lastPageHeader.absoluteGranulePosition / this.metadata.format.sampleRate);
		}
	}
	/**
	* Parse first Ogg/Vorbis page
	* @param _header
	* @param pageData
	*/
	parseFirstPage(_header, pageData) {
		this.metadata.setFormat("codec", "Vorbis I");
		this.metadata.setFormat("lossless", false);
		this.metadata.setFormat("hasAudio", true);
		debug$1("Parse first page");
		if (pageData.length < CommonHeader.len) throw new VorbisContentError("Truncated Vorbis packet header");
		const commonHeader = CommonHeader.get(pageData, 0);
		if (commonHeader.vorbis !== "vorbis") throw new VorbisContentError("Metadata does not look like Vorbis");
		if (commonHeader.packetType === 1) {
			if (pageData.length < CommonHeader.len + IdentificationHeader.len) throw new VorbisContentError("Truncated Vorbis identification header");
			const idHeader = IdentificationHeader.get(pageData, CommonHeader.len);
			this.metadata.setFormat("sampleRate", idHeader.sampleRate);
			this.metadata.setFormat("bitrate", idHeader.bitrateNominal);
			this.metadata.setFormat("numberOfChannels", idHeader.channelMode);
			debug$1("sample-rate=%s[hz], bitrate=%s[b/s], channel-mode=%s", idHeader.sampleRate, idHeader.bitrateNominal, idHeader.channelMode);
		} else throw new VorbisContentError("First Ogg page should be type 1: the identification header");
	}
	async parseFullPage(pageData) {
		if (pageData.length > 0 && (pageData[0] & 1) === 0) return;
		if (pageData.length < CommonHeader.len) throw new VorbisContentError("Truncated Vorbis packet header");
		const commonHeader = CommonHeader.get(pageData, 0);
		debug$1("Parse full page: type=%s, byteLength=%s", commonHeader.packetType, pageData.byteLength);
		switch (commonHeader.packetType) {
			case 3: return this.parseUserCommentList(pageData, CommonHeader.len);
		}
	}
	/**
	* Ref: https://xiph.org/vorbis/doc/Vorbis_I_spec.html#x1-840005.2
	*/
	async parseUserCommentList(pageData, offset) {
		const { comments } = new VorbisDecoder(pageData, offset).parseCommentList((message) => new VorbisContentError(message), getMaxMetadataEntries(this.options));
		for (const tag of comments) await this.addTag(tag.key, tag.value);
		this.isMetadataComplete = true;
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/flac/FlacToken.js
var FlacContentError$1 = class extends makeUnexpectedFileContentError("FLAC") {};
var BlockStreamInfo = {
	len: 34,
	get: (buf, off) => {
		return {
			minimumBlockSize: UINT16_BE.get(buf, off),
			maximumBlockSize: UINT16_BE.get(buf, off + 2),
			minimumFrameSize: UINT24_BE.get(buf, off + 4),
			maximumFrameSize: UINT24_BE.get(buf, off + 7),
			sampleRate: UINT24_BE.get(buf, off + 10) >> 4,
			channels: getBitAllignedNumber(buf, off + 12, 4, 3) + 1,
			bitsPerSample: getBitAllignedNumber(buf, off + 12, 7, 5) + 1,
			totalSamples: getBitAllignedNumber(buf, off + 13, 4, 36),
			fileMD5: new Uint8ArrayType(16).get(buf, off + 18)
		};
	}
};
/**
* CRC-8 lookup table for FLAC frame header CRC.
* Polynomial: x^8 + x^2 + x^1 + 1 (0x07), init: 0x00.
*/
var FLAC_CRC8_TABLE = (() => {
	const table = /* @__PURE__ */ new Uint8Array(256);
	for (let i = 0; i < 256; ++i) {
		let crc = i;
		for (let j = 0; j < 8; ++j) crc = (crc & 128) !== 0 ? (crc << 1 ^ 7) & 255 : crc << 1 & 255;
		table[i] = crc;
	}
	return table;
})();
function computeCrc8(data, start, end) {
	let crc = 0;
	for (let i = start; i < end; ++i) crc = FLAC_CRC8_TABLE[crc ^ data[i]];
	return crc;
}
/**
* UTF-8 coded number as used in FLAC frame headers for frame/coded sample numbers.
* Reads from `buf` at `offset`, returns { value, bytesRead }.
*/
function readUtf8CodedNumber(buf, offset) {
	if (offset >= buf.length) throw new FlacContentError$1("Missing UTF-8 coded number");
	const first = buf[offset];
	if (first < 128) return {
		value: first,
		bytesRead: 1
	};
	let length = 0;
	let mask = 128;
	while ((first & mask) !== 0) {
		++length;
		mask >>= 1;
		if (length > 7) throw new FlacContentError$1("UTF-8 coded number exceeds 7 bytes");
	}
	if (length < 2 || offset + length > buf.length) throw new FlacContentError$1("Invalid or truncated UTF-8 coded number");
	let value = first & 127 >> length;
	for (let i = 1; i < length; ++i) {
		const continuation = buf[offset + i];
		if ((continuation & 192) !== 128) throw new FlacContentError$1("Invalid UTF-8 coded number continuation byte");
		value = value * 64 + (continuation & 63);
	}
	return {
		value,
		bytesRead: length
	};
}
/**
* Parse a FLAC frame header from `buf` starting at `offset`.
* Returns the parsed header or throws if the sync code is invalid.
* Does not validate CRC-8; callers should call `validateFlacFrameCrc8` separately.
*/
function parseFlacFrameHeader(buf, offset) {
	if (!Number.isSafeInteger(offset) || offset < 0 || buf.length - offset < 6) throw new FlacContentError$1(`Truncated or invalid FLAC frame header at offset ${offset}`);
	if (buf[offset] !== 255) throw new FlacContentError$1(`Invalid FLAC frame sync byte at offset ${offset}: 0x${buf[offset].toString(16)}`);
	const b1 = buf[offset + 1];
	if ((b1 & 252) !== 248) throw new FlacContentError$1(`Invalid FLAC frame sync code at offset ${offset}`);
	if ((b1 & 2) !== 0) throw new FlacContentError$1(`FLAC frame reserved bit set at offset ${offset}`);
	const blockingStrategy = (b1 & 1) !== 0;
	const b2 = buf[offset + 2];
	const blockSizeBits = b2 >> 4 & 15;
	const sampleRateBits = b2 & 15;
	const b3 = buf[offset + 3];
	const channelAssignment = b3 >> 4 & 15;
	const sampleSizeBits = b3 >> 1 & 7;
	const sampleSizeReserved = b3 & 1;
	if (channelAssignment > 10 || sampleSizeBits === 3) throw new FlacContentError$1(`FLAC frame reserved channel assignment or sample size at offset ${offset}`);
	if (sampleSizeReserved !== 0) throw new FlacContentError$1(`FLAC frame sample size reserved bit set at offset ${offset}`);
	let blockSize;
	if (blockSizeBits === 0) throw new FlacContentError$1(`FLAC frame block size bits reserved at offset ${offset}`);
	if (blockSizeBits === 1) blockSize = 192;
	else if (blockSizeBits >= 2 && blockSizeBits <= 5) blockSize = 576 * 2 ** (blockSizeBits - 2);
	else blockSize = 2 ** blockSizeBits;
	let sampleRate;
	const sampleRateTable = {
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
	if (sampleRateBits >= 1 && sampleRateBits <= 11) sampleRate = sampleRateTable[sampleRateBits];
	else if (sampleRateBits === 15) throw new FlacContentError$1(`FLAC frame sample rate bits forbidden at offset ${offset}`);
	let pos = offset + 4;
	const coded = readUtf8CodedNumber(buf, pos);
	const number = coded.value;
	pos += coded.bytesRead;
	if (!blockingStrategy && number > 2147483647) throw new FlacContentError$1("FLAC frame number exceeds 31 bits");
	const blockSizeBytes = blockSizeBits === 6 ? 1 : blockSizeBits === 7 ? 2 : 0;
	const sampleRateBytes = sampleRateBits === 12 ? 1 : sampleRateBits === 13 || sampleRateBits === 14 ? 2 : 0;
	if (pos + blockSizeBytes + sampleRateBytes >= buf.length) throw new FlacContentError$1("Truncated FLAC frame extensions or missing CRC-8");
	if (blockSizeBits === 6) blockSize = buf[pos] + 1;
	else if (blockSizeBits === 7) {
		blockSize = UINT16_BE.get(buf, pos) + 1;
		if (blockSize === 65536) throw new FlacContentError$1("FLAC frame block size 65536 is forbidden");
	}
	pos += blockSizeBytes;
	if (sampleRateBits === 12) sampleRate = buf[pos] * 1e3;
	else if (sampleRateBits === 13 || sampleRateBits === 14) sampleRate = UINT16_BE.get(buf, pos) * (sampleRateBits === 14 ? 10 : 1);
	pos += sampleRateBytes;
	const crc8Position = pos;
	const storedCrc8 = buf[pos++];
	return {
		blockingStrategy,
		blockSize,
		sampleRate,
		channelAssignment,
		sampleSizeBits,
		number,
		headerBytes: pos - offset,
		crc8Position,
		storedCrc8
	};
}
/**
* Validate CRC-8 of a FLAC frame header.
* `buf` must contain the full header bytes, `crc8Position` is the offset of the CRC byte within `buf`.
*/
function validateFlacFrameCrc8(buf, crc8Position, storedCrc8) {
	if (!Number.isSafeInteger(crc8Position) || crc8Position < 0 || crc8Position >= buf.length) return false;
	return computeCrc8(buf, 0, crc8Position) === storedCrc8;
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/flac/FlacParser.js
var FlacParser_exports = /* @__PURE__ */ __exportAll({ FlacParser: () => FlacParser });
var debug = (0, import_src.default)("music-metadata:parser:FLAC");
var FlacContentError = class extends makeUnexpectedFileContentError("FLAC") {};
var FlacParser = class extends AbstractID3Parser {
	vorbisParser = new VorbisStream(this.metadata, this.options);
	streamInfo;
	metadataBuffer;
	async postId3v2Parse() {
		if (isRandomAccessTokenizer(this.tokenizer)) this.metadataBuffer = {
			tokenizer: this.tokenizer,
			data: new Uint8Array(Math.min(4096, getMaxMemoryAllocation(this.options))),
			position: this.tokenizer.position,
			length: 0
		};
		if ((await this.readToken(FourCcToken)).toString() !== "fLaC") throw new FlacContentError("Invalid FLAC preamble");
		let blockHeader;
		do {
			blockHeader = await this.readToken(BlockHeader);
			await this.parseDataBlock(blockHeader);
		} while (!blockHeader.lastBlock);
		this.metadataBuffer = void 0;
		const audioOffset = this.tokenizer.position;
		if (this.options.duration && !this.metadata.format.duration && this.streamInfo) try {
			await this.scanFramesForDuration();
		} finally {
			if (isRandomAccessTokenizer(this.tokenizer)) this.tokenizer.setPosition(audioOffset);
		}
		if (this.tokenizer.fileInfo.size && this.metadata.format.duration) {
			const dataSize = this.tokenizer.fileInfo.size - audioOffset;
			this.metadata.setFormat("bitrate", 8 * dataSize / this.metadata.format.duration);
		}
	}
	async readToken(token, position) {
		const cache = this.metadataBuffer;
		if (!cache || position !== void 0 || token.len > cache.data.length) return super.readToken(token, position);
		validateAllocation(token.len, this.options);
		const fileSize = this.tokenizer.fileInfo.size;
		if (fileSize !== void 0 && token.len > fileSize - this.tokenizer.position) throw new EndOfStreamError();
		let offset = this.tokenizer.position - cache.position;
		if (offset < 0 || offset + token.len > cache.length) {
			cache.position = this.tokenizer.position;
			cache.length = await this.tokenizer.peekBuffer(cache.data, {
				length: Math.min(cache.data.length, fileSize === void 0 ? cache.data.length : fileSize - cache.position),
				mayBeLess: true
			});
			if (cache.length < token.len) return super.readToken(token, position);
			offset = 0;
		}
		cache.tokenizer.setPosition(this.tokenizer.position + token.len);
		return token.get(cache.data, offset);
	}
	/**
	* Scan FLAC audio frames to recover the total sample count when STREAMINFO
	* totalSamples is zero. Walks frame headers looking for valid sync codes and
	* CRC-8, tracking the last frame number / coded sample number. Gated behind
	* `duration: true`; traverses the remaining input, including streams of unknown size.
	*/
	async scanFramesForDuration() {
		const sampleRate = this.metadata.format.sampleRate;
		const streamInfo = this.streamInfo;
		if (!sampleRate || !streamInfo) return;
		const fixedBlockSize = streamInfo.minimumBlockSize > 0 && streamInfo.minimumBlockSize === streamInfo.maximumBlockSize ? streamInfo.minimumBlockSize : void 0;
		let lastFrameNumber = -1;
		let lastCodedSampleNumber = -1;
		let frameBlockSize;
		let nominalBlockSize = fixedBlockSize;
		let blockingStrategy = false;
		let frameCount = 0;
		const overlap = 15;
		const data = new Uint8Array(Math.min(65536, getMaxMemoryAllocation(this.options)));
		let retained = 0;
		while (true) {
			const remaining = this.tokenizer.fileInfo.size === void 0 ? data.length - retained : Math.max(0, this.tokenizer.fileInfo.size - this.tokenizer.position);
			const read = await this.tokenizer.readBuffer(data.subarray(retained), {
				length: Math.min(data.length - retained, remaining),
				mayBeLess: true
			});
			const atEnd = read === 0 || this.tokenizer.position === this.tokenizer.fileInfo.size;
			const scanData = data.subarray(0, retained + read);
			const scanEnd = atEnd ? scanData.length : Math.max(0, scanData.length - overlap);
			for (let i = scanData.indexOf(255); i >= 0 && i < scanEnd; i = scanData.indexOf(255, i + 1)) try {
				const header = parseFlacFrameHeader(scanData, i);
				if (!validateFlacFrameCrc8(scanData.subarray(i, i + header.headerBytes), header.crc8Position - i, header.storedCrc8)) continue;
				if (frameCount > 0 && (header.blockingStrategy !== blockingStrategy || header.number <= (blockingStrategy ? lastCodedSampleNumber : lastFrameNumber))) continue;
				++frameCount;
				blockingStrategy = header.blockingStrategy;
				if (header.blockingStrategy) lastCodedSampleNumber = header.number;
				else {
					lastFrameNumber = header.number;
					nominalBlockSize ??= header.blockSize;
				}
				frameBlockSize = header.blockSize;
			} catch {}
			if (atEnd) break;
			retained = scanData.length - scanEnd;
			data.copyWithin(0, scanEnd, scanData.length);
		}
		let totalSamples;
		if (!blockingStrategy && lastFrameNumber >= 0 && nominalBlockSize && frameBlockSize) totalSamples = lastFrameNumber * nominalBlockSize + frameBlockSize;
		else if (blockingStrategy && lastCodedSampleNumber >= 0 && frameBlockSize) totalSamples = lastCodedSampleNumber + frameBlockSize;
		if (totalSamples && totalSamples > 0) {
			debug(`FLAC frame scan: ${frameCount} frames, ${totalSamples} samples`);
			this.metadata.setFormat("numberOfSamples", totalSamples);
			this.metadata.setFormat("duration", totalSamples / sampleRate);
		}
	}
	async parseDataBlock(blockHeader) {
		debug(`blockHeader type=${blockHeader.type}, length=${blockHeader.length}`);
		switch (blockHeader.type) {
			case BlockType.STREAMINFO: return this.readBlockStreamInfo(blockHeader.length);
			case BlockType.PADDING: break;
			case BlockType.APPLICATION: break;
			case BlockType.SEEKTABLE: break;
			case BlockType.VORBIS_COMMENT: return this.readComment(blockHeader.length);
			case BlockType.CUESHEET: break;
			case BlockType.PICTURE:
				await this.parsePicture(blockHeader.length);
				return;
			default: this.metadata.addWarning(`Unknown block type: ${blockHeader.type}`);
		}
		return this.tokenizer.ignore(blockHeader.length).then();
	}
	/**
	* Parse STREAMINFO
	*/
	async readBlockStreamInfo(dataLen) {
		if (dataLen !== BlockStreamInfo.len) throw new FlacContentError("Unexpected block-stream-info length");
		const streamInfo = await this.readToken(BlockStreamInfo);
		if (this.metadataBuffer) streamInfo.fileMD5 = new Uint8Array(streamInfo.fileMD5);
		this.streamInfo = streamInfo;
		this.metadata.setFormat("container", "FLAC");
		this.processsStreamInfo(streamInfo);
	}
	/**
	* Parse STREAMINFO
	*/
	processsStreamInfo(streamInfo) {
		this.metadata.setFormat("codec", "FLAC");
		this.metadata.setFormat("hasAudio", true);
		this.metadata.setFormat("lossless", true);
		this.metadata.setFormat("numberOfChannels", streamInfo.channels);
		this.metadata.setFormat("bitsPerSample", streamInfo.bitsPerSample);
		this.metadata.setFormat("sampleRate", streamInfo.sampleRate);
		if (streamInfo.totalSamples > 0) this.metadata.setFormat("duration", streamInfo.totalSamples / streamInfo.sampleRate);
	}
	/**
	* Read VORBIS_COMMENT from tokenizer
	* Ref: https://www.xiph.org/vorbis/doc/Vorbis_I_spec.html#x1-640004.2.3
	*/
	async readComment(dataLen) {
		const data = await this.readToken(new Uint8ArrayType(dataLen));
		return this.parseComment(data);
	}
	/**
	* Parse VORBIS_COMMENT
	* Ref: https://www.xiph.org/vorbis/doc/Vorbis_I_spec.html#x1-640004.2.3
	*/
	async parseComment(data) {
		const { vendor, comments } = new VorbisDecoder(data, 0).parseCommentList((message) => new FlacContentError(message), getMaxMetadataEntries(this.options));
		if (vendor.length > 0) this.metadata.setFormat("tool", vendor);
		for (const tag of comments) {
			if (tag.key === "ENCODER") this.metadata.setFormat("tool", tag.value);
			await this.addTag(tag.key, tag.value);
		}
	}
	async parsePicture(dataLen) {
		if (this.options.skipCovers) return this.tokenizer.ignore(dataLen);
		return this.addPictureTag(await this.readToken(new VorbisPictureToken(dataLen, { createError: (message) => new FlacContentError(message) })));
	}
	addPictureTag(picture) {
		return this.addTag("METADATA_BLOCK_PICTURE", picture);
	}
	addTag(id, value) {
		return this.vorbisParser.addTag(id, value);
	}
};
export { VorbisPictureToken as a, VorbisStream as i, FlacParser_exports as n, BlockHeader as o, BlockStreamInfo as r, BlockType as s, FlacParser as t };
