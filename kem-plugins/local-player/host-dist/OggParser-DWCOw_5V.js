import { i as __toESM } from "./rolldown-runtime-DYf_mQCB.js";
import { A as getMaxMemoryAllocation, B as makeUnexpectedFileContentError, F as validateAllocation, H as isRandomAccessTokenizer, P as readToken, S as Uint8ArrayType, W as EndOfStreamError, _ as UINT32_BE, b as UINT64_LE, c as INT32_LE, f as StringType, h as UINT24_BE, j as getMaxMetadataEntries, m as UINT16_LE, p as UINT16_BE, t as BasicParser, v as UINT32_LE, w as require_src, x as UINT8 } from "./BasicParser-CkSmO5Iv.js";
import { n as createAudioTrackInfo, r as TrackType, t as MetadataCollector } from "./host.mjs";
import { i as FourCcToken } from "./APEv2Parser-CQ8T0cdR.js";
import { a as VorbisPictureToken, i as VorbisStream, o as BlockHeader, r as BlockStreamInfo, s as BlockType, t as FlacParser } from "./FlacParser-G2O0IVrm.js";
import { a as getBit, f as trimRightNull } from "./Util-CJzD_qTC.js";
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/ogg/OggCrc.js
var import_src = /* @__PURE__ */ __toESM(require_src(), 1);
var polynomial = 79764919;
var table = (() => {
	const result = /* @__PURE__ */ new Uint32Array(256);
	for (let index = 0; index < 256; ++index) {
		let value = index << 24;
		for (let bit = 0; bit < 8; ++bit) value = value << 1 ^ (value & 2147483648 ? polynomial : 0);
		result[index] = value >>> 0;
	}
	return result;
})();
/** Compute the Ogg CRC-32; an initial value allows checksumming page fragments. */
function crc(data, initialValue = 0) {
	let value = initialValue;
	for (const byte of data) value = (value << 8 ^ table[(value >>> 24 ^ byte) & 255]) >>> 0;
	return value;
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/ogg/flac/FlacStream.js
var FlacContentError = class extends makeUnexpectedFileContentError("FLAC") {};
var debug$3 = (0, import_src.default)("music-metadata:parser:ogg:flac");
/**
* Ref:
* - https://xiph.org/flac/ogg_mapping.html
*/
var FlacStream = class {
	metadata;
	options;
	flacParser;
	lastPageHeader;
	lastGranulePosition;
	durationOnLastPage = true;
	isMetadataComplete = false;
	identified = false;
	packetParts = [];
	packetLength = 0;
	constructor(metadata, options, tokenizer) {
		this.metadata = metadata;
		this.options = options;
		this.flacParser = new FlacParser(this.metadata, tokenizer, options);
	}
	/** Assemble metadata packets using the page lacing table. */
	async parsePage(header, pageData, lacingValues = /* @__PURE__ */ new Uint8Array()) {
		this.lastPageHeader = header;
		if (header.absoluteGranulePosition >= 0) this.lastGranulePosition = header.absoluteGranulePosition;
		if (this.isMetadataComplete) return;
		if (header.headerType.continued !== this.packetLength > 0) throw new FlacContentError("Invalid Ogg/FLAC packet continuation");
		if (lacingValues.reduce((sum, length) => sum + length, 0) !== pageData.length) throw new FlacContentError("Ogg/FLAC lacing does not match page data");
		let offset = 0;
		for (const length of lacingValues) {
			validateAllocation(this.packetLength + length, this.options);
			if (length > 0) {
				if (this.packetParts.length >= getMaxMetadataEntries(this.options)) throw new FlacContentError("Buffered Ogg/FLAC segment count exceeds entry limit");
				this.packetParts.push(pageData.subarray(offset, offset + length));
				this.packetLength += length;
			}
			offset += length;
			if (length < 255) {
				const packet = new Uint8Array(this.packetLength);
				let position = 0;
				for (const part of this.packetParts) {
					packet.set(part, position);
					position += part.length;
				}
				this.packetParts = [];
				this.packetLength = 0;
				await this.parsePacket(packet);
				if (this.isMetadataComplete) break;
			}
		}
		if (header.headerType.lastPage) await this.flush();
	}
	async parsePacket(packet) {
		if (!this.identified) {
			await this.parseFirstPage(packet);
			this.identified = true;
			return;
		}
		if (packet.length < BlockHeader.len) throw new FlacContentError("Truncated Ogg/FLAC metadata header");
		const header = BlockHeader.get(packet, 0);
		if (header.type === BlockType.STREAMINFO) throw new FlacContentError("Unexpected repeated Ogg/FLAC STREAMINFO");
		if (header.length !== packet.length - BlockHeader.len) throw new FlacContentError("Ogg/FLAC metadata block length does not match packet");
		await this.parseDataBlock(header, packet.subarray(BlockHeader.len));
		this.isMetadataComplete = header.lastBlock;
	}
	calculateDuration(enfOfStream) {
		if (this.lastPageHeader && (enfOfStream || this.lastPageHeader.headerType.lastPage) && this.metadata.format.sampleRate && this.lastGranulePosition !== void 0) {
			this.metadata.setFormat("numberOfSamples", this.lastGranulePosition);
			this.metadata.setFormat("duration", this.lastGranulePosition / this.metadata.format.sampleRate);
		}
	}
	async parseFirstPage(packet) {
		debug$3("First Ogg/FLAC packet");
		if (packet.length !== 13 + BlockHeader.len + BlockStreamInfo.len) throw new FlacContentError("Invalid Ogg/FLAC identification packet length");
		if (packet[0] !== 127 || FourCcToken.get(packet, 1) !== "FLAC" || packet[5] !== 1 || FourCcToken.get(packet, 9) !== "fLaC") throw new FlacContentError("Invalid Ogg/FLAC preamble or mapping version");
		const header = BlockHeader.get(packet, 13);
		if (header.type !== BlockType.STREAMINFO || header.length !== BlockStreamInfo.len) throw new FlacContentError("Invalid Ogg/FLAC STREAMINFO header");
		await this.parseDataBlock(header, packet.subarray(17));
		this.isMetadataComplete = header.lastBlock;
	}
	async parseDataBlock(blockHeader, pageData) {
		debug$3(`blockHeader type=${blockHeader.type}, length=${blockHeader.length}`);
		switch (blockHeader.type) {
			case BlockType.STREAMINFO: {
				const streamInfo = BlockStreamInfo.get(pageData, 0);
				return this.flacParser.processsStreamInfo(streamInfo);
			}
			case BlockType.PADDING: break;
			case BlockType.APPLICATION: break;
			case BlockType.SEEKTABLE:
			case BlockType.CUESHEET: break;
			case BlockType.VORBIS_COMMENT: return this.flacParser.parseComment(pageData);
			case BlockType.PICTURE:
				if (!this.options.skipCovers) {
					this.validatePicture(pageData);
					const picture = new VorbisPictureToken(pageData.length).get(pageData, 0);
					return this.flacParser.addPictureTag(picture);
				}
				break;
			default: this.metadata.addWarning(`Unknown block type: ${blockHeader.type}`);
		}
	}
	validatePicture(data) {
		if (data.length < 32) throw new FlacContentError("Truncated Ogg/FLAC picture");
		const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
		const mimeLength = view.getUint32(4);
		if (mimeLength > data.length - 32) throw new FlacContentError("Ogg/FLAC picture MIME length exceeds block");
		const descriptionLength = view.getUint32(8 + mimeLength);
		if (descriptionLength > data.length - 32 - mimeLength) throw new FlacContentError("Ogg/FLAC picture description length exceeds block");
		const headerLength = 32 + mimeLength + descriptionLength;
		if (view.getUint32(headerLength - 4) !== data.length - headerLength) throw new FlacContentError("Ogg/FLAC picture data length does not match block");
	}
	async flush() {
		if (this.packetLength > 0 || this.identified && !this.isMetadataComplete) throw new FlacContentError("Truncated Ogg/FLAC metadata packet");
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/ogg/OggStreamMetadata.js
/** Keep format values local to a logical stream while sharing tags and warnings. */
var OggStreamMetadata = class extends MetadataCollector {
	parent;
	constructor(parent) {
		super();
		this.parent = parent;
		this.native = parent.native;
		this.quality = parent.quality;
	}
	setFormat(key, value) {
		super.setFormat(key, value);
		if (key !== "hasAudio" && key !== "hasVideo" || value === true) this.parent.setFormat(key, value);
	}
	registerTagType(tagType) {
		this.parent.registerTagType(tagType);
	}
	addTag(tagType, tagId, value) {
		return this.parent.addTag(tagType, tagId, value);
	}
	addWarning(warning) {
		this.parent.addWarning(warning);
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/ogg/OggToken.js
var PageHeader = {
	len: 27,
	get: (buf, off) => {
		const granulePosition = UINT64_LE.get(buf, off + 6);
		return {
			capturePattern: new StringType(4, "latin1").get(buf, off),
			version: UINT8.get(buf, off + 4),
			headerType: {
				continued: getBit(buf, off + 5, 0),
				firstPage: getBit(buf, off + 5, 1),
				lastPage: getBit(buf, off + 5, 2)
			},
			absoluteGranulePosition: granulePosition === 18446744073709551615n ? -1 : Number(granulePosition),
			streamSerialNumber: UINT32_LE.get(buf, off + 14),
			pageSequenceNo: UINT32_LE.get(buf, off + 18),
			pageChecksum: UINT32_LE.get(buf, off + 22),
			page_segments: UINT8.get(buf, off + 26)
		};
	}
};
var SegmentTable = class {
	len;
	constructor(header) {
		this.len = header.page_segments;
	}
	get(buf, off) {
		const lacingValues = Uint8Array.from(buf.subarray(off, off + this.len));
		return {
			totalPageSize: lacingValues.reduce((sum, length) => sum + length, 0),
			lacingValues
		};
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/ogg/opus/Opus.js
var OpusContentError = class extends makeUnexpectedFileContentError("Opus") {};
/**
* Opus ID Header parser
* Ref: https://wiki.xiph.org/OggOpus#ID_Header
*/
var IdHeader = class {
	len;
	constructor(len) {
		if (len < 19) throw new OpusContentError("ID-header-page 0 should be at least 19 bytes long");
		this.len = len;
	}
	get(buf, off) {
		return {
			magicSignature: new StringType(8, "ascii").get(buf, off + 0),
			version: UINT8.get(buf, off + 8),
			channelCount: UINT8.get(buf, off + 9),
			preSkip: UINT16_LE.get(buf, off + 10),
			inputSampleRate: UINT32_LE.get(buf, off + 12),
			outputGain: UINT16_LE.get(buf, off + 16),
			channelMapping: UINT8.get(buf, off + 18)
		};
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/ogg/opus/OpusStream.js
/**
* Opus parser
* Internet Engineering Task Force (IETF) - RFC 6716
* Used by OggStream
*/
var OpusStream = class extends VorbisStream {
	idHeader = null;
	audioOffset = -1;
	tokenizer;
	constructor(metadata, options, tokenizer) {
		super(metadata, options);
		this.tokenizer = tokenizer;
		this.durationOnLastPage = true;
		this.parsePacketsOnPageEnd = true;
	}
	/**
	* Parse first Opus Ogg page
	* @param {IPageHeader} header
	* @param {Uint8Array} pageData
	*/
	parseFirstPage(_header, pageData) {
		this.metadata.setFormat("codec", "Opus");
		this.metadata.setFormat("lossless", false);
		this.idHeader = new IdHeader(pageData.length).get(pageData, 0);
		if (this.idHeader.magicSignature !== "OpusHead") throw new OpusContentError("Illegal ogg/Opus magic-signature");
		this.metadata.setFormat("sampleRate", this.idHeader.inputSampleRate);
		this.metadata.setFormat("numberOfChannels", this.idHeader.channelCount);
		this.metadata.setAudioOnly();
	}
	async parseFullPage(pageData) {
		switch (new StringType(8, "ascii").get(pageData, 0)) {
			case "OpusTags":
				await this.parseUserCommentList(pageData, 8);
				this.audioOffset = this.tokenizer.position;
		}
	}
	calculateDuration(endOfStream, lastPageHeader = this.lastPageHeader) {
		if (lastPageHeader && (endOfStream || lastPageHeader.headerType.lastPage) && this.metadata.format.sampleRate && lastPageHeader.absoluteGranulePosition >= 0) {
			const pos_48bit = lastPageHeader.absoluteGranulePosition - this.idHeader.preSkip;
			this.metadata.setFormat("numberOfSamples", pos_48bit);
			this.metadata.setFormat("duration", pos_48bit / 48e3);
			if (this.audioOffset !== -1 && this.tokenizer.fileInfo.size && this.metadata.format.duration) {
				const dataSize = this.tokenizer.fileInfo.size - this.audioOffset;
				this.metadata.setFormat("bitrate", 8 * dataSize / this.metadata.format.duration);
			}
		}
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/ogg/speex/Speex.js
/**
* Speex Header Packet
* Ref: https://www.speex.org/docs/manual/speex-manual/node8.html#SECTION00830000000000000000
*/
var Header = {
	len: 80,
	get: (buf, off) => {
		return {
			speex: new StringType(8, "ascii").get(buf, off + 0),
			version: trimRightNull(new StringType(20, "ascii").get(buf, off + 8)),
			version_id: INT32_LE.get(buf, off + 28),
			header_size: INT32_LE.get(buf, off + 32),
			rate: INT32_LE.get(buf, off + 36),
			mode: INT32_LE.get(buf, off + 40),
			mode_bitstream_version: INT32_LE.get(buf, off + 44),
			nb_channels: INT32_LE.get(buf, off + 48),
			bitrate: INT32_LE.get(buf, off + 52),
			frame_size: INT32_LE.get(buf, off + 56),
			vbr: INT32_LE.get(buf, off + 60),
			frames_per_packet: INT32_LE.get(buf, off + 64),
			extra_headers: INT32_LE.get(buf, off + 68),
			reserved1: INT32_LE.get(buf, off + 72),
			reserved2: INT32_LE.get(buf, off + 76)
		};
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/ogg/speex/SpeexStream.js
var SpeexContentError = class extends makeUnexpectedFileContentError("Speex") {};
var debug$2 = (0, import_src.default)("music-metadata:parser:ogg:speex");
/**
* Speex, RFC 5574
* Ref:
* - https://www.speex.org/docs/manual/speex-manual/
* - https://tools.ietf.org/html/rfc5574
*/
var SpeexStream = class extends VorbisStream {
	commentHeaderParsed = false;
	constructor(metadata, options, _tokenizer) {
		super(metadata, options);
	}
	/**
	* Parse first Speex Ogg page
	* @param {IPageHeader} header
	* @param {Uint8Array} pageData
	*/
	parseFirstPage(_header, pageData) {
		debug$2("First Ogg/Speex page");
		if (pageData.length < Header.len) throw new SpeexContentError("Truncated Speex identification header");
		const speexHeader = Header.get(pageData, 0);
		this.metadata.setFormat("codec", `Speex ${speexHeader.version}`);
		this.metadata.setFormat("lossless", false);
		this.metadata.setFormat("numberOfChannels", speexHeader.nb_channels);
		this.metadata.setFormat("sampleRate", speexHeader.rate);
		if (speexHeader.bitrate !== -1) this.metadata.setFormat("bitrate", speexHeader.bitrate);
		this.metadata.setAudioOnly();
	}
	/**
	* The packet following the identification header is the comment header, in
	* Vorbis comment format but without a packet type or magic signature.
	* Ref: https://tools.ietf.org/html/rfc5574#section-3
	*/
	async parseFullPage(pageData) {
		if (this.commentHeaderParsed) return;
		this.commentHeaderParsed = true;
		debug$2("Parse Ogg/Speex comment header");
		await this.parseUserCommentList(pageData, 0);
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/ogg/theora/Theora.js
/**
* 6.2 Identification Header
* Ref: https://theora.org/doc/Theora.pdf: 6.2 Identification Header Decode
*/
var IdentificationHeader = {
	len: 42,
	get: (buf, off) => {
		return {
			id: new StringType(7, "ascii").get(buf, off),
			vmaj: UINT8.get(buf, off + 7),
			vmin: UINT8.get(buf, off + 8),
			vrev: UINT8.get(buf, off + 9),
			vmbw: UINT16_BE.get(buf, off + 10),
			vmbh: UINT16_BE.get(buf, off + 12),
			picw: UINT24_BE.get(buf, off + 14),
			pich: UINT24_BE.get(buf, off + 17),
			frn: UINT32_BE.get(buf, off + 22),
			frd: UINT32_BE.get(buf, off + 26),
			nombr: UINT24_BE.get(buf, off + 37),
			nqual: UINT16_BE.get(buf, off + 40) >> 10,
			keyframeGranuleShift: UINT16_BE.get(buf, off + 40) >> 5 & 31
		};
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/ogg/theora/TheoraStream.js
var TheoraContentError = class extends makeUnexpectedFileContentError("Theora") {};
var debug$1 = (0, import_src.default)("music-metadata:parser:ogg:theora");
/**
* Ref:
* - https://theora.org/doc/Theora.pdf
*/
var TheoraStream = class {
	metadata;
	durationOnLastPage = true;
	identification;
	lastPageHeader;
	lastGranulePosition;
	constructor(metadata, _options, _tokenizer) {
		this.metadata = metadata;
	}
	/**
	* Vorbis 1 parser
	* @param header Ogg Page Header
	* @param pageData Page data
	*/
	async parsePage(header, pageData) {
		this.lastPageHeader = header;
		if (Number.isSafeInteger(header.absoluteGranulePosition) && header.absoluteGranulePosition >= 0) this.lastGranulePosition = header.absoluteGranulePosition;
		if (header.headerType.firstPage) await this.parseFirstPage(header, pageData);
	}
	calculateDuration(endOfStream) {
		const info = this.identification;
		const granule = this.lastGranulePosition;
		if (!info || !this.lastPageHeader || !(endOfStream || this.lastPageHeader.headerType.lastPage) || granule === void 0 || info.frn <= 0 || info.frd <= 0) return;
		const scale = 2 ** info.keyframeGranuleShift;
		const legacy = info.vmaj * 65536 + info.vmin * 256 + info.vrev < 197121;
		const frames = Math.floor(granule / scale) + granule % scale + Number(legacy);
		if (frames > 0) {
			const duration = frames * info.frd / info.frn;
			this.metadata.format.trackInfo[0].duration = duration;
		}
	}
	/**
	* Parse first Theora Ogg page. the initial identification header packet
	*/
	async parseFirstPage(_header, pageData) {
		debug$1("First Ogg/Theora page");
		this.metadata.setFormat("codec", "Theora");
		if (pageData.length < IdentificationHeader.len) throw new TheoraContentError("Truncated Theora identification header");
		const idHeader = IdentificationHeader.get(pageData, 0);
		this.identification = idHeader;
		this.metadata.setFormat("bitrate", idHeader.nombr);
		this.metadata.setFormat("hasVideo", true);
		this.metadata.addStreamInfo({
			type: TrackType.video,
			codecName: "Theora",
			...idHeader.nombr > 0 ? { bitrate: idHeader.nombr } : {},
			video: {
				pixelWidth: idHeader.vmbw * 16,
				pixelHeight: idHeader.vmbh * 16,
				displayWidth: idHeader.picw,
				displayHeight: idHeader.pich,
				...idHeader.frd > 0 && idHeader.frn > 0 ? { frameRate: idHeader.frn / idHeader.frd } : {}
			}
		});
	}
	flush() {
		return Promise.resolve();
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/ogg/OggParser.js
var OggContentError = class extends makeUnexpectedFileContentError("Ogg") {};
var debug = (0, import_src.default)("music-metadata:parser:ogg");
var maxPageSize = PageHeader.len + 255 + 65025;
var zeroChecksum = /* @__PURE__ */ new Uint8Array(4);
var OggStream = class {
	metadata;
	streamSerial;
	lastPageHeader;
	payloadBytes = 0;
	closed = false;
	options;
	pageConsumer;
	isSkeleton = false;
	constructor(metadata, streamSerial, options) {
		this.metadata = new OggStreamMetadata(metadata);
		this.streamSerial = streamSerial;
		this.options = options;
	}
	async parsePage(tokenizer, header, segmentTable) {
		debug("serial=%s page#=%s, Ogg.id=%s", header.streamSerialNumber, header.pageSequenceNo, header.capturePattern);
		if (segmentTable) {
			if (await tokenizer.ignore(header.page_segments) !== header.page_segments) throw new EndOfStreamError();
		} else segmentTable = await tokenizer.readToken(new SegmentTable(header));
		debug("totalPageSize=%s", segmentTable.totalPageSize);
		if (!header.headerType.firstPage && this.pageConsumer instanceof OpusStream && this.pageConsumer.isMetadataComplete) {
			if (tokenizer.fileInfo.size !== void 0 && segmentTable.totalPageSize > tokenizer.fileInfo.size - tokenizer.position) throw new EndOfStreamError();
			if (segmentTable.totalPageSize > 0) {
				if (await tokenizer.ignore(segmentTable.totalPageSize - 1) !== segmentTable.totalPageSize - 1) throw new EndOfStreamError();
				await tokenizer.readNumber(UINT8);
			}
			this.payloadBytes += segmentTable.totalPageSize;
			this.lastPageHeader = header;
			this.closed ||= header.headerType.lastPage;
			return;
		}
		const pageData = await readToken(tokenizer, new Uint8ArrayType(segmentTable.totalPageSize), this.options);
		this.payloadBytes += pageData.length;
		this.lastPageHeader = header;
		debug("firstPage=%s, lastPage=%s, continued=%s", header.headerType.firstPage, header.headerType.lastPage, header.headerType.continued);
		if (header.headerType.firstPage) {
			this.metadata.setFormat("container", "Ogg");
			const idData = pageData.subarray(0, 7);
			const asciiId = Array.from(idData).filter((b) => b >= 32 && b <= 126).map((b) => String.fromCharCode(b)).join("");
			switch (asciiId) {
				case "vorbis":
					debug(`Set Ogg stream serial ${header.streamSerialNumber}, codec=Vorbis`);
					this.pageConsumer = new VorbisStream(this.metadata, this.options);
					break;
				case "OpusHea":
					debug("Set page consumer to Ogg/Opus");
					this.pageConsumer = new OpusStream(this.metadata, this.options, tokenizer);
					break;
				case "Speex  ":
					debug("Set page consumer to Ogg/Speex");
					this.pageConsumer = new SpeexStream(this.metadata, this.options, tokenizer);
					break;
				case "fishead":
					this.isSkeleton = true;
					break;
				case "theora":
					debug("Set page consumer to Ogg/Theora");
					this.pageConsumer = new TheoraStream(this.metadata, this.options, tokenizer);
					break;
				case "FLAC":
					debug("Set page consumer to Vorbis");
					this.pageConsumer = new FlacStream(this.metadata, this.options, tokenizer);
					break;
				default: throw new OggContentError(`Ogg codec not recognized (id=${asciiId}`);
			}
		}
		if (header.headerType.lastPage) this.closed = true;
		if (this.isSkeleton) return;
		if (this.pageConsumer) await this.pageConsumer.parsePage(header, pageData, segmentTable.lacingValues);
		else throw new Error("pageConsumer should be initialized");
	}
};
/**
* Parser for Ogg logical bitstream framing
*/
var OggParser = class extends BasicParser {
	streams = /* @__PURE__ */ new Map();
	/**
	* Parse page
	* @returns {Promise<void>}
	*/
	async parse() {
		this.streams = /* @__PURE__ */ new Map();
		const maxLogicalStreams = getMaxMetadataEntries(this.options);
		let endOfStream = false;
		let stoppedEarly = false;
		let tailLookupAttempted = false;
		let opusTailHeader;
		const headerBuffer = getMaxMemoryAllocation(this.options) >= PageHeader.len + 255 ? new Uint8Array(PageHeader.len + 255) : void 0;
		try {
			do {
				const { header, segmentTable } = await this.readPageHeader(headerBuffer);
				let stream = this.streams.get(header.streamSerialNumber);
				if (!stream) {
					if (this.streams.size >= maxLogicalStreams) throw new OggContentError("Logical stream count exceeds entry limit");
					stream = new OggStream(this.metadata, header.streamSerialNumber, this.options);
					this.streams.set(header.streamSerialNumber, stream);
				}
				const metadataWasComplete = stream.pageConsumer?.isMetadataComplete;
				await stream.parsePage(this.tokenizer, header, segmentTable);
				if (this.options.duration && !tailLookupAttempted && this.streams.size === 1 && !stream.closed && stream.pageConsumer instanceof OpusStream && stream.pageConsumer.isMetadataComplete) {
					tailLookupAttempted = true;
					const tail = await this.peekOpusTail(header);
					if (tail) {
						opusTailHeader = tail.header;
						stream.payloadBytes += tail.payloadBytes;
						stream.closed = true;
						stoppedEarly = true;
						break;
					}
				}
				if (header.pageSequenceNo > 12 && !(stream.pageConsumer instanceof OpusStream && metadataWasComplete === false) && [...this.streams.values()].every((stream) => stream.pageConsumer?.isMetadataComplete !== false) && !(this.options.duration && [...this.streams.values()].some((stream) => stream.pageConsumer?.durationOnLastPage))) {
					stoppedEarly = true;
					debug("Stop processing Ogg stream");
					break;
				}
			} while (![...this.streams.values()].every((item) => item.closed));
		} catch (err) {
			if (err instanceof EndOfStreamError) {
				debug("Reached end-of-stream");
				endOfStream = true;
			} else if (err instanceof OggContentError) this.metadata.addWarning(`Corrupt Ogg content at ${this.tokenizer.position}`);
			else throw err;
		}
		for (const stream of this.streams.values()) {
			if (!stream.closed) {
				if (!stoppedEarly) this.metadata.addWarning(`End-of-stream reached before reaching last page in Ogg stream serial=${stream.streamSerial}`);
				await stream.pageConsumer?.flush();
			}
			if (stream.pageConsumer instanceof OpusStream) stream.pageConsumer.calculateDuration(endOfStream, opusTailHeader ?? stream.lastPageHeader);
			else stream.pageConsumer?.calculateDuration(endOfStream);
			const format = stream.metadata.format;
			if (format.hasAudio) {
				const track = createAudioTrackInfo(format);
				track.id = stream.streamSerial;
				if (format.codec === "Opus") {
					delete track.bitrate;
					if (track.duration && track.duration > 0 && stream.closed) track.bitrate = stream.payloadBytes * 8 / track.duration;
				}
				if (format.codec === "Opus" && track.audio) track.audio.outputSamplingFrequency = 48e3;
				this.metadata.addStreamInfo(track);
			} else if (format.hasVideo) {
				const track = format.trackInfo[0] ?? {
					type: TrackType.video,
					codecName: format.codec
				};
				track.id = stream.streamSerial;
				if (track.duration && track.duration > 0 && (stream.closed || endOfStream)) track.bitrate = stream.payloadBytes * 8 / track.duration;
				this.metadata.addStreamInfo(track);
			}
		}
		for (const flag of ["hasAudio", "hasVideo"]) {
			const present = [...this.streams.values()].some((stream) => stream.metadata.format[flag] === true);
			if (this.metadata.format[flag] !== present) this.metadata.setFormat(flag, present);
		}
	}
	async readPageHeader(buffer) {
		if (!isRandomAccessTokenizer(this.tokenizer)) buffer = void 0;
		const bytesRead = buffer ? await this.tokenizer.peekBuffer(buffer, { mayBeLess: true }) : 0;
		if (buffer && bytesRead < PageHeader.len) throw new EndOfStreamError();
		const header = buffer ? PageHeader.get(buffer, 0) : await this.tokenizer.readToken(PageHeader);
		if (buffer) {
			if (await this.tokenizer.ignore(PageHeader.len) !== PageHeader.len) throw new EndOfStreamError();
		}
		if (header.capturePattern !== "OggS") throw new OggContentError("Invalid Ogg capture pattern");
		if (!buffer) return { header };
		const table = new SegmentTable(header);
		if (bytesRead < PageHeader.len + table.len) return { header };
		return {
			header,
			segmentTable: table.get(buffer, PageHeader.len)
		};
	}
	/** Peek without committing the cursor, so an invalid tail can fall back to page scanning. */
	async peekOpusTail(currentHeader) {
		const fileSize = this.tokenizer.fileInfo.size;
		const scanSize = maxPageSize;
		if (fileSize === void 0 || fileSize - this.tokenizer.position <= scanSize || scanSize > getMaxMemoryAllocation(this.options) || !isRandomAccessTokenizer(this.tokenizer)) return;
		const buffer = new Uint8Array(scanSize);
		try {
			if (await this.tokenizer.peekBuffer(buffer, {
				position: fileSize - scanSize,
				mayBeLess: true
			}) !== scanSize) return;
		} catch (error) {
			if (error instanceof EndOfStreamError) return;
			throw error;
		}
		for (let offset = buffer.indexOf(79); offset >= 0 && offset <= buffer.length - PageHeader.len; offset = buffer.indexOf(79, offset + 1)) {
			if (buffer[offset + 1] !== 103 || buffer[offset + 2] !== 103 || buffer[offset + 3] !== 83) continue;
			const header = PageHeader.get(buffer, offset);
			const payloadOffset = offset + PageHeader.len + header.page_segments;
			if (payloadOffset > buffer.length) continue;
			let pageEnd = payloadOffset;
			for (let index = offset + PageHeader.len; index < payloadOffset; ++index) pageEnd += buffer[index];
			if (pageEnd !== buffer.length) continue;
			if (header.version !== 0 || (buffer[offset + 5] & -2) !== 4 || header.streamSerialNumber !== currentHeader.streamSerialNumber || header.pageSequenceNo <= currentHeader.pageSequenceNo || !Number.isSafeInteger(header.absoluteGranulePosition) || header.absoluteGranulePosition < Math.max(0, currentHeader.absoluteGranulePosition)) return;
			let checksum = crc(buffer.subarray(offset, offset + 22));
			checksum = crc(zeroChecksum, checksum);
			if (crc(buffer.subarray(offset + 26, pageEnd), checksum) === header.pageChecksum) {
				const scan = await this.scanOpusTail(currentHeader, fileSize - scanSize + offset);
				if (!scan || header.absoluteGranulePosition < scan.granule) return;
				const candidate = buffer.slice(offset, pageEnd);
				try {
					if (await this.tokenizer.peekBuffer(buffer, {
						position: fileSize - scanSize + offset,
						length: candidate.length,
						mayBeLess: true
					}) !== candidate.length || !candidate.every((byte, index) => byte === buffer[index])) return;
				} catch (error) {
					if (error instanceof EndOfStreamError) return;
					throw error;
				}
				return {
					header,
					payloadBytes: scan.payloadBytes + pageEnd - payloadOffset
				};
			}
			return;
		}
	}
	/** Validate intervening pages and collect their payload sizes and latest completed granule. */
	async scanOpusTail(currentHeader, tailOffset) {
		const start = this.tokenizer.position;
		let payloadBytes = 0;
		let granule = Math.max(0, currentHeader.absoluteGranulePosition);
		const scanSize = maxPageSize;
		const buffer = new Uint8Array(scanSize);
		let bufferStart = start;
		let bufferLength = 0;
		let scanPosition = start;
		try {
			while (scanPosition < tailOffset) {
				if (scanPosition + PageHeader.len > bufferStart + bufferLength) {
					bufferStart = scanPosition;
					bufferLength = await this.tokenizer.peekBuffer(buffer, {
						position: bufferStart,
						length: Math.min(scanSize, tailOffset - bufferStart),
						mayBeLess: true
					});
					if (bufferLength < PageHeader.len) return;
				}
				let offset = scanPosition - bufferStart;
				if (buffer[offset] !== 79 || buffer[offset + 1] !== 103 || buffer[offset + 2] !== 103 || buffer[offset + 3] !== 83) return;
				let header = PageHeader.get(buffer, offset);
				if (offset + PageHeader.len + header.page_segments > bufferLength) {
					bufferStart = scanPosition;
					bufferLength = await this.tokenizer.peekBuffer(buffer, {
						position: bufferStart,
						length: Math.min(scanSize, tailOffset - bufferStart),
						mayBeLess: true
					});
					if (bufferLength < PageHeader.len) return;
					offset = 0;
					if (buffer[offset] !== 79 || buffer[offset + 1] !== 103 || buffer[offset + 2] !== 103 || buffer[offset + 3] !== 83) return;
					header = PageHeader.get(buffer, offset);
				}
				if (offset + PageHeader.len + header.page_segments > bufferLength) return;
				let payloadLength = 0;
				for (let index = offset + PageHeader.len; index < offset + PageHeader.len + header.page_segments; ++index) payloadLength += buffer[index];
				const pageLength = PageHeader.len + header.page_segments + payloadLength;
				if (scanPosition + pageLength > tailOffset) return;
				if (header.streamSerialNumber !== currentHeader.streamSerialNumber || header.headerType.lastPage || header.headerType.firstPage) return;
				payloadBytes += payloadLength;
				if (header.absoluteGranulePosition >= 0) granule = header.absoluteGranulePosition;
				scanPosition += pageLength;
			}
		} catch {
			return;
		} finally {
			const tokenizer = this.tokenizer;
			if (isRandomAccessTokenizer(tokenizer)) tokenizer.setPosition(start);
		}
		return {
			payloadBytes,
			granule
		};
	}
};
export { OggParser };
