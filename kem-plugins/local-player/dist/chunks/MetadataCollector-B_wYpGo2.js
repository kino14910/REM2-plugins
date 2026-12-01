import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { M as t, R as n, h as r, o as i, p as a, r as o } from "./BasicParser-B-KlIGBy.js";
import { n as s, o as c } from "./ID3v2Token-BZSifNYI.js";
import { n as l, t as u } from "./type-CdQgorgz.js";
import { d, n as f, u as p } from "./Util-BXADrsde.js";
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/common/MediaFileType.js
var ee = /* @__PURE__ */ e(n(), 1), m = 4100;
function h(e, t, n = 0) {
	if (n + t.length > e.length) return !1;
	for (let r = 0; r < t.length; ++r) {
		let i = typeof t == "string" ? t.charCodeAt(r) : t[r];
		if (e[n + r] !== i) return !1;
	}
	return !0;
}
function g(e) {
	if (!(!h(e, "ID3") || e.length < 10 || e[3] < 2 || e[3] > 4) && !((e[6] | e[7] | e[8] | e[9]) & 128)) return 10 + (e[6] * 2097152 + e[7] * 16384 + e[8] * 128 + e[9]) + (e[3] === 4 && e[5] & 16 ? 10 : 0);
}
function _(e) {
	if (h(e, [
		255,
		216,
		255
	])) return "image/jpeg";
	if (h(e, [
		137,
		80,
		78,
		71,
		13,
		10,
		26,
		10
	])) return "image/png";
	if (h(e, "GIF87a") || h(e, "GIF89a")) return "image/gif";
	if (h(e, "RIFF") && h(e, "WEBP", 8)) return "image/webp";
	if (h(e, "BM")) return "image/bmp";
	if (h(e, [
		73,
		73,
		42,
		0
	]) || h(e, [
		77,
		77,
		0,
		42
	])) return "image/tiff";
	if (h(e, "ftyp", 4)) {
		if (h(e, "avif", 8) || h(e, "avis", 8)) return "image/avif";
		let t = e[0] * 16777216 + e[1] * 65536 + e[2] * 256 + e[3], n = Math.min(t, e.length);
		for (let t = 16; t + 4 <= n; t += 4) if (h(e, "avif", t) || h(e, "avis", t)) return "image/avif";
	}
}
function te(e) {
	let t = !1;
	for (; h(e, "ID3");) {
		t = !0;
		let n = g(e);
		if (n === void 0 || n >= e.length) return "mpeg";
		e = e.subarray(n);
	}
	if (!_(e)) {
		if (h(e, "fLaC")) return "flac";
		if (h(e, "OggS")) return "ogg";
		if (h(e, "RIFF") && h(e, "WAVE", 8)) return "riff";
		if (h(e, "FORM") && (h(e, "AIFF", 8) || h(e, "AIFC", 8))) return "aiff";
		if (h(e, "MAC ")) return "apev2";
		if (h(e, "wvpk")) return "wavpack";
		if (h(e, "MPCK") || h(e, "MP+")) return "musepack";
		if (h(e, "DSD ")) return "dsf";
		if (h(e, "FRM8") && h(e, "DSD ", 12)) return "dsdiff";
		if (h(e, "caff")) return "caf";
		if (h(e, [
			48,
			38,
			178,
			117,
			142,
			102,
			207,
			17,
			166,
			217,
			0,
			170,
			0,
			98,
			206,
			108
		])) return "asf";
		if (h(e, [
			26,
			69,
			223,
			163
		])) return "matroska";
		if (e.length >= 12 && h(e, "ftyp", 4)) return [
			"heic",
			"heix",
			"hevc",
			"hevx",
			"mif1",
			"msf1"
		].some((t) => h(e, t, 8)) ? void 0 : "mp4";
		if (e.length >= 8 && [
			"moov",
			"mdat",
			"wide",
			"free",
			"skip"
		].some((t) => h(e, t, 4))) return "mp4";
		for (let t = 0; t <= 10 && t + 4 <= e.length; ++t) {
			if (e[t] !== 255) continue;
			let n = e[t + 1], r = e[t + 2];
			if ((n & 246) == 240 && (r & 60) < 52) return "adts";
			if ((n & 224) == 224 && (n & 24) != 8 && n & 6 && (r & 240) != 240 && (r & 12) != 12) return "mpeg";
		}
		if (t) return "mpeg";
	}
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/lrc/LyricsParser.js
var v = /\[(\d{2}):(\d{2})\.(\d{2,3})]/, ne = class extends r("lyrics") {};
function re(e, t = o) {
	return v.test(e) ? x(e, t) : b(e);
}
function y(e) {
	return {
		...e,
		contentType: e.contentType ?? s.lyrics,
		timeStampFormat: e.timeStampFormat ?? c.notSynchronized,
		syncText: e.syncText ?? []
	};
}
function b(e) {
	return {
		contentType: s.lyrics,
		timeStampFormat: c.notSynchronized,
		text: e.trim(),
		syncText: []
	};
}
function x(e, t = o) {
	let n = 1;
	for (let t = e.indexOf("\n"); t >= 0; t = e.indexOf("\n", t + 1)) ++n;
	if (n > t) throw new ne(`Line count ${n} exceeds entry limit ${t}`);
	let r = e.split("\n"), i = [];
	for (let e of r) {
		let t = e.match(v);
		if (t) {
			let n = Number.parseInt(t[1], 10), r = Number.parseInt(t[2], 10), a = t[3].length === 3 ? Number.parseInt(t[3], 10) : Number.parseInt(t[3], 10) * 10, o = (n * 60 + r) * 1e3 + a, s = e.replace(v, "").trim();
			i.push({
				timestamp: o,
				text: s
			});
		}
	}
	return {
		contentType: s.lyrics,
		timeStampFormat: c.milliseconds,
		text: i.map((e) => e.text).join("\n"),
		syncText: i
	};
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/common/GenericTagMapper.js
var S = class {
	static maxRatingScore = 1;
	static toIntOrNull(e) {
		let t = Number.parseInt(e, 10);
		return Number.isNaN(t) ? null : t;
	}
	static normalizeTrack(e) {
		let t = e.toString().split("/", 2);
		return {
			no: Number.parseInt(t[0], 10) || null,
			of: Number.parseInt(t[1], 10) || null
		};
	}
	tagTypes;
	tagMap;
	constructor(e, t) {
		this.tagTypes = e, this.tagMap = t;
	}
	mapGenericTag(e, t) {
		e = {
			id: e.id,
			value: e.value
		}, this.postMap(e, t);
		let n = this.getCommonName(e.id);
		return n ? {
			id: n,
			value: e.value
		} : null;
	}
	getCommonName(e) {
		return Object.hasOwn(this.tagMap, e) ? this.tagMap[e] : void 0;
	}
	postMap(e, t) {}
}, C = {
	NAME: "title",
	AUTH: "artist",
	"(c) ": "copyright",
	ANNO: "comments"
}, w = class extends S {
	constructor() {
		super(["AIFF"], C);
	}
}, T = class extends S {
	constructor(e, t) {
		let n = {};
		for (let [e, r] of Object.entries(t)) n[e.toUpperCase()] = r;
		super(e, n);
	}
	getCommonName(e) {
		return super.getCommonName(e.toUpperCase());
	}
}, E = {
	MUSICBRAINZ_COMPOSERID: "mbComposerId",
	MUSICBRAINZ_ORIGINALARTISTID: "mbOriginalArtistId",
	MUSICBRAINZ_ORIGINALALBUMID: "mbOriginalReleaseId",
	DIRECTOR: "directors",
	ORIGINALFILENAME: "originalFilename",
	ITUNES_CDDB_1: "itunesCddb1",
	REPLAYGAIN_ALBUM_RANGE: "replayGainAlbumRange",
	REPLAYGAIN_TRACK_RANGE: "replayGainTrackRange",
	REPLAYGAIN_REFERENCE_LOUDNESS: "replayGainReferenceLoudness",
	Title: "title",
	Artist: "artist",
	Artists: "artists",
	"Album Artist": "albumArtist",
	Key: "key",
	"Original Artist": "originalArtist",
	Originalalbum: "originalAlbum",
	MOVEMENTNAME: "movement",
	MOVEMENT: "movementNumber",
	MOVEMENTNUMBER: "movementNumber",
	MOVEMENTTOTAL: "movementTotal",
	SHOWMOVEMENT: "showMovement",
	"Album Artists": "albumArtists",
	ALBUMARTISTS: "albumArtists",
	Album: "album",
	Year: "date",
	Date: "date",
	Originalyear: "originalYear",
	Originaldate: "originalDate",
	Releasedate: "releaseDate",
	Comment: "comments",
	Track: "trackNumber",
	Disc: "discNumber",
	DISCNUMBER: "discNumber",
	Genre: "genres",
	"Cover Art (Front)": "picture",
	"Cover Art (Back)": "picture",
	Composer: "composers",
	Lyrics: "lyrics",
	ALBUMSORT: "albumSort",
	TITLESORT: "titleSort",
	WORK: "work",
	ARTISTSORT: "artistSort",
	ALBUMARTISTSORT: "albumArtistSort",
	COMPOSERSORT: "composerSort",
	Lyricist: "lyricists",
	Writer: "writers",
	Conductor: "conductors",
	Performer: "performer:instrument",
	MixArtist: "remixers",
	Arranger: "arrangers",
	Engineer: "engineers",
	Producer: "producers",
	DJMixer: "djMixers",
	Mixer: "mixers",
	Label: "labels",
	Grouping: "grouping",
	Subtitle: "subtitles",
	DiscSubtitle: "discSubtitle",
	Compilation: "compilation",
	BPM: "bpm",
	Mood: "mood",
	Media: "media",
	CatalogNumber: "catalogNumber",
	MUSICBRAINZ_ALBUMSTATUS: "releaseStatus",
	MUSICBRAINZ_ALBUMTYPE: "releaseType",
	RELEASECOUNTRY: "releaseCountry",
	Script: "script",
	Language: "language",
	Copyright: "copyright",
	LICENSE: "license",
	EncodedBy: "encodedBy",
	EncoderSettings: "encoderSettings",
	Barcode: "barcode",
	ISRC: "isrcs",
	ASIN: "asin",
	musicbrainz_trackid: "mbRecordingId",
	musicbrainz_releasetrackid: "mbReleaseTrackId",
	MUSICBRAINZ_ALBUMID: "mbReleaseId",
	MUSICBRAINZ_ARTISTID: "mbArtistId",
	MUSICBRAINZ_ALBUMARTISTID: "mbAlbumArtistId",
	MUSICBRAINZ_RELEASEGROUPID: "mbReleaseGroupId",
	MUSICBRAINZ_WORKID: "mbWorkId",
	MUSICBRAINZ_TRMID: "mbTrmId",
	MUSICBRAINZ_DISCID: "mbDiscId",
	Acoustid_Id: "acoustId",
	ACOUSTID_FINGERPRINT: "acoustIdFingerprint",
	MUSICIP_PUID: "musicIpPuid",
	Weblink: "website",
	REPLAYGAIN_TRACK_GAIN: "replayGainTrackGain",
	REPLAYGAIN_TRACK_PEAK: "replayGainTrackPeak",
	REPLAYGAIN_ALBUM_GAIN: "replayGainAlbumGain",
	REPLAYGAIN_ALBUM_PEAK: "replayGainAlbumPeak",
	MP3GAIN_ALBUM_MINMAX: "replayGainAlbumMinMax",
	MP3GAIN_MINMAX: "replayGainTrackMinMax",
	MP3GAIN_UNDO: "replayGainUndo"
}, D = class extends T {
	constructor() {
		super(["APEv2"], E);
	}
	postMap(e) {
		let t = e.id.toUpperCase();
		(t === "COVER ART (FRONT)" || t === "COVER ART (BACK)") && typeof e.value == "object" && e.value !== null && (e.value.type = t === "COVER ART (FRONT)" ? "Cover (front)" : "Cover (back)");
	}
}, O = {
	"MusicBrainz/Composer Id": "mbComposerId",
	"MusicBrainz/Original Artist Id": "mbOriginalArtistId",
	"MusicBrainz/Original Album Id": "mbOriginalReleaseId",
	"WM/Director": "directors",
	"WM/OriginalFilename": "originalFilename",
	REPLAYGAIN_ALBUM_RANGE: "replayGainAlbumRange",
	replaygain_album_range: "replayGainAlbumRange",
	REPLAYGAIN_TRACK_RANGE: "replayGainTrackRange",
	replaygain_track_range: "replayGainTrackRange",
	REPLAYGAIN_REFERENCE_LOUDNESS: "replayGainReferenceLoudness",
	replaygain_reference_loudness: "replayGainReferenceLoudness",
	Title: "title",
	Author: "artist",
	"WM/AlbumArtist": "albumArtist",
	"WM/ALBUMARTISTS": "albumArtists",
	"WM/AlbumArtists": "albumArtists",
	"WM/AlbumTitle": "album",
	"WM/Year": "date",
	"WM/OriginalReleaseTime": "originalDate",
	"WM/OriginalReleaseYear": "originalYear",
	Description: "comments",
	"WM/TrackNumber": "trackNumber",
	TotalTracks: "trackTotal",
	"WM/PartOfSet": "discNumber",
	"WM/Genre": "genres",
	"WM/Composer": "composers",
	"WM/Lyrics_Synchronised": "lyrics",
	"WM/Lyrics": "lyrics",
	"WM/AlbumSortOrder": "albumSort",
	"WM/TitleSortOrder": "titleSort",
	"WM/ArtistSortOrder": "artistSort",
	"WM/AlbumArtistSortOrder": "albumArtistSort",
	"WM/ComposerSortOrder": "composerSort",
	"WM/Writer": "lyricists",
	"WM/Conductor": "conductors",
	"WM/ModifiedBy": "remixers",
	"WM/Engineer": "engineers",
	"WM/Producer": "producers",
	"WM/DJMixer": "djMixers",
	"WM/Mixer": "mixers",
	"WM/Publisher": "labels",
	"WM/ContentGroupDescription": "grouping",
	"WM/SubTitle": "subtitles",
	"WM/SetSubTitle": "discSubtitle",
	REPLAYGAIN_TRACK_GAIN: "replayGainTrackGain",
	REPLAYGAIN_TRACK_PEAK: "replayGainTrackPeak",
	REPLAYGAIN_ALBUM_GAIN: "replayGainAlbumGain",
	REPLAYGAIN_ALBUM_PEAK: "replayGainAlbumPeak",
	replaygain_track_gain: "replayGainTrackGain",
	replaygain_track_peak: "replayGainTrackPeak",
	replaygain_album_gain: "replayGainAlbumGain",
	replaygain_album_peak: "replayGainAlbumPeak",
	"WM/IsCompilation": "compilation",
	"WM/SharedUserRating": "rating",
	POPULARIMETER: "rating",
	"WM/BeatsPerMinute": "bpm",
	"WM/Mood": "mood",
	"WM/Media": "media",
	"WM/CatalogNo": "catalogNumber",
	"MusicBrainz/Album Status": "releaseStatus",
	"MusicBrainz/Album Type": "releaseType",
	"MusicBrainz/Album Release Country": "releaseCountry",
	"WM/Script": "script",
	"WM/Language": "language",
	Copyright: "copyright",
	LICENSE: "license",
	"WM/EncodedBy": "encodedBy",
	"WM/EncodingSettings": "encoderSettings",
	"WM/Barcode": "barcode",
	"WM/ISRC": "isrcs",
	"MusicBrainz/Track Id": "mbRecordingId",
	"MusicBrainz/Release Track Id": "mbReleaseTrackId",
	"MusicBrainz/Album Id": "mbReleaseId",
	"MusicBrainz/Artist Id": "mbArtistId",
	"MusicBrainz/Album Artist Id": "mbAlbumArtistId",
	"MusicBrainz/Release Group Id": "mbReleaseGroupId",
	"MusicBrainz/Work Id": "mbWorkId",
	"MusicBrainz/TRM Id": "mbTrmId",
	"MusicBrainz/Disc Id": "mbDiscId",
	"Acoustid/Id": "acoustId",
	"Acoustid/Fingerprint": "acoustIdFingerprint",
	"MusicIP/PUID": "musicIpPuid",
	"WM/ARTISTS": "artists",
	ARTISTS: "artists",
	"WM/InitialKey": "key",
	ASIN: "asin",
	"WM/Work": "work",
	"WM/AuthorURL": "website",
	"WM/Picture": "picture"
}, k = class e extends S {
	static toRating(e) {
		let t = typeof e == "number" ? e : Number.parseFloat(e);
		return !Number.isFinite(t) || t <= 0 ? { rating: void 0 } : { rating: t / 99 };
	}
	constructor() {
		super(["asf"], O);
	}
	postMap(t, n) {
		if (/^replayGain(Track|Album)(Gain|Peak)$/.test(this.getCommonName(t.id) ?? "")) {
			let e = typeof t.value == "string" ? t.value.trim().match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*(dB)?$/i) : null, r = e ? `${e[1]}${e[2] ? " dB" : ""}` : void 0, i = r ? d(r) : void 0;
			!i || !Number.isFinite(i.ratio) || Number.isNaN(i.dB) ? (n.addWarning(`Invalid ASF ReplayGain value for ${t.id}`), t.id = "") : t.value = r;
		}
		switch (t.id === "WM/Lyrics_Synchronised" && typeof t.value != "string" && (n.addWarning("Unsupported binary ASF synchronized lyrics"), t.id = ""), t.id) {
			case "POPULARIMETER": {
				let [e, r] = t.value.split("|", 2), i = Number(r), a = /^\d+$/.test(r) && Number.isInteger(i) && i >= 0 && i <= 255;
				a || n.addWarning(`Invalid ASF POPULARIMETER rating: ${r}`), t.value = {
					source: e,
					rating: a && i > 0 ? (i - 1) / 254 * S.maxRatingScore : void 0
				};
				break;
			}
			case "WM/SharedUserRating": {
				let n = t.id.split(":", 2);
				t.value = e.toRating(t.value), t.id = n[0];
				break;
			}
		}
	}
}, A = {
	tempo: "bpm",
	"key signature": "key",
	artist: "artist",
	album: "album",
	"track number": "trackNumber",
	year: "year",
	composer: "composers",
	lyricist: "lyricists",
	genre: "genres",
	title: "title",
	"recorded date": "date",
	comments: "comments",
	copyright: "copyright",
	"source encoder": "encoderSettings",
	"encoding application": "encodedBy"
}, j = /* @__PURE__ */ new Set([
	"artist",
	"composer",
	"lyricist",
	"genre"
]), M = class extends S {
	constructor() {
		super(["CAF"], A);
	}
	mapGenericTag(e, t) {
		return j.has(e.id) && typeof e.value == "string" && (e = {
			id: e.id,
			value: e.value.split(",").map((e) => e.trim()).filter((e) => e.length > 0)
		}), super.mapGenericTag(e, t);
	}
}, N = {
	title: "title",
	artist: "artist",
	album: "album",
	year: "year",
	comment: "comments",
	track: "trackNumber",
	genre: "genres"
}, P = class extends S {
	constructor() {
		super(["ID3v1"], N);
	}
}, F = {
	TT2: "title",
	TP1: "artist",
	TP2: "albumArtist",
	TAL: "album",
	TYE: "year",
	COM: "comments",
	ULT: "lyrics",
	"IPL:arranger": "arrangers",
	"IPL:engineer": "engineers",
	"IPL:producer": "producers",
	"IPL:DJ-mix": "djMixers",
	"IPL:mix": "mixers",
	TRK: "trackNumber",
	TPA: "discNumber",
	TCO: "genres",
	PIC: "picture",
	TCM: "composers",
	TOR: "originalDate",
	TOT: "originalAlbum",
	TXT: "lyricists",
	TP3: "conductors",
	TPB: "labels",
	TT1: "grouping",
	TT3: "subtitles",
	TLA: "language",
	TCR: "copyright",
	WCP: "license",
	TEN: "encodedBy",
	TSS: "encoderSettings",
	WAR: "website",
	PCS: "podcast",
	TCP: "compilation",
	TDR: "date",
	TS2: "albumArtistSort",
	TSA: "albumSort",
	TSC: "composerSort",
	TSP: "artistSort",
	TST: "titleSort",
	WFD: "podcastUrl",
	TBP: "bpm",
	GP1: "grouping"
}, I = class extends T {
	constructor() {
		super(["ID3v2.2"], F);
	}
}, L = {
	"TXXX:MusicBrainz Composer Id": "mbComposerId",
	"TXXX:MusicBrainz Original Artist Id": "mbOriginalArtistId",
	"TXXX:MusicBrainz Original Album Id": "mbOriginalReleaseId",
	"TXXX:DIRECTOR": "directors",
	TOFN: "originalFilename",
	"TXXX:iTunes_CDDB_1": "itunesCddb1",
	"TXXX:REPLAYGAIN_ALBUM_RANGE": "replayGainAlbumRange",
	"TXXX:REPLAYGAIN_TRACK_RANGE": "replayGainTrackRange",
	"TXXX:REPLAYGAIN_REFERENCE_LOUDNESS": "replayGainReferenceLoudness",
	"TXXX:WORK": "work",
	"TXXX:TECHNICIAN": "technicians",
	"TXXX:LONGDESCRIPTION": "longDescription",
	"TXXX:TVSHOW": "tvShow",
	"TXXX:TVSHOWSORT": "tvShowSort",
	"TXXX:TVSEASON": "tvSeason",
	"TXXX:TVEPISODE": "tvEpisode",
	"TXXX:TVEPISODEID": "tvEpisodeId",
	"TXXX:TVNETWORK": "tvNetwork",
	"TXXX:GAPLESS": "gapless",
	"TXXX:PERFORMER": "performer:instrument",
	"TXXX:PERFORMER:INSTRUMENT": "performer:instrument",
	"TXXX:NOTES": "notes",
	"TXXX:HDVIDEO": "hdVideo",
	"TXXX:SHOWMOVEMENT": "showMovement",
	"TXXX:STIK": "stik",
	TIT2: "title",
	TPE1: "artist",
	"TXXX:Artists": "artists",
	TPE2: "albumArtist",
	"TXXX:ALBUMARTISTS": "albumArtists",
	TALB: "album",
	TDRV: "date",
	TORY: "originalYear",
	TPOS: "discNumber",
	TCON: "genres",
	APIC: "picture",
	TCOM: "composers",
	USLT: "lyrics",
	TSOA: "albumSort",
	TSOT: "titleSort",
	TOAL: "originalAlbum",
	TSOP: "artistSort",
	TSO2: "albumArtistSort",
	TSOC: "composerSort",
	TEXT: "lyricists",
	"TXXX:Writer": "writers",
	TPE3: "conductors",
	TPE4: "remixers",
	"IPLS:arranger": "arrangers",
	"IPLS:engineer": "engineers",
	"IPLS:producer": "producers",
	"IPLS:DJ-mix": "djMixers",
	"IPLS:mix": "mixers",
	TPUB: "labels",
	TIT1: "grouping",
	TIT3: "subtitles",
	TRCK: "trackNumber",
	TCMP: "compilation",
	POPM: "rating",
	TBPM: "bpm",
	TMED: "media",
	"TXXX:CATALOGNUMBER": "catalogNumber",
	"TXXX:MusicBrainz Album Status": "releaseStatus",
	"TXXX:MusicBrainz Album Type": "releaseType",
	"TXXX:MusicBrainz Album Release Country": "releaseCountry",
	"TXXX:RELEASECOUNTRY": "releaseCountry",
	"TXXX:SCRIPT": "script",
	TLAN: "language",
	TCOP: "copyright",
	"TXXX:LICENSE": "license",
	WCOP: "license",
	TENC: "encodedBy",
	TSSE: "encoderSettings",
	"TXXX:BARCODE": "barcode",
	"TXXX:ISRC": "isrcs",
	TSRC: "isrcs",
	"TXXX:ASIN": "asin",
	"TXXX:originalyear": "originalYear",
	"UFID:http://musicbrainz.org": "mbRecordingId",
	"TXXX:MusicBrainz Release Track Id": "mbReleaseTrackId",
	"TXXX:MusicBrainz Album Id": "mbReleaseId",
	"TXXX:MusicBrainz Artist Id": "mbArtistId",
	"TXXX:MusicBrainz Album Artist Id": "mbAlbumArtistId",
	"TXXX:MusicBrainz Release Group Id": "mbReleaseGroupId",
	"TXXX:MusicBrainz Work Id": "mbWorkId",
	"TXXX:MusicBrainz TRM Id": "mbTrmId",
	"TXXX:MusicBrainz Disc Id": "mbDiscId",
	"TXXX:ACOUSTID_ID": "acoustId",
	"TXXX:Acoustid Id": "acoustId",
	"TXXX:Acoustid Fingerprint": "acoustIdFingerprint",
	"TXXX:MusicIP PUID": "musicIpPuid",
	"TXXX:MusicMagic Fingerprint": "musicIpFingerprint",
	WOAR: "website",
	TDRC: "date",
	TYER: "year",
	TDOR: "originalDate",
	"TIPL:arranger": "arrangers",
	"TIPL:engineer": "engineers",
	"TIPL:producer": "producers",
	"TIPL:DJ-mix": "djMixers",
	"TIPL:mix": "mixers",
	TMOO: "mood",
	SYLT: "lyrics",
	TSST: "discSubtitle",
	TKEY: "key",
	COMM: "comments",
	TOPE: "originalArtist",
	"PRIV:AverageLevel": "averageLevel",
	"PRIV:PeakValue": "peakLevel",
	"PRIV:PeakLevel": "peakLevel",
	"TXXX:DISCOGS_ARTIST_ID": "discogsArtistId",
	"TXXX:DISCOGS_ARTISTS": "artists",
	"TXXX:DISCOGS_ARTIST_NAME": "artists",
	"TXXX:DISCOGS_ALBUM_ARTISTS": "albumArtists",
	"TXXX:DISCOGS_CATALOG": "catalogNumber",
	"TXXX:DISCOGS_COUNTRY": "releaseCountry",
	"TXXX:DISCOGS_DATE": "originalDate",
	"TXXX:DISCOGS_LABEL": "labels",
	"TXXX:DISCOGS_LABEL_ID": "discogsLabelId",
	"TXXX:DISCOGS_MASTER_RELEASE_ID": "discogsMasterReleaseId",
	"TXXX:DISCOGS_RATING": "discogsRating",
	"TXXX:DISCOGS_RELEASED": "date",
	"TXXX:DISCOGS_RELEASE_ID": "discogsReleaseId",
	"TXXX:DISCOGS_VOTES": "discogsVotes",
	"TXXX:CATALOGID": "catalogNumber",
	"TXXX:STYLE": "genres",
	"TXXX:REPLAYGAIN_TRACK_PEAK": "replayGainTrackPeak",
	"TXXX:REPLAYGAIN_TRACK_GAIN": "replayGainTrackGain",
	"TXXX:REPLAYGAIN_ALBUM_PEAK": "replayGainAlbumPeak",
	"TXXX:REPLAYGAIN_ALBUM_GAIN": "replayGainAlbumGain",
	"TXXX:MP3GAIN_MINMAX": "replayGainTrackMinMax",
	"TXXX:MP3GAIN_ALBUM_MINMAX": "replayGainAlbumMinMax",
	"TXXX:MP3GAIN_UNDO": "replayGainUndo",
	MVNM: "movement",
	MVIN: "movementNumber",
	PCST: "podcast",
	TCAT: "categories",
	TDES: "description",
	TDRL: "releaseDate",
	TGID: "podcastId",
	TKWD: "keywords",
	WFED: "podcastUrl",
	GRP1: "grouping",
	PCNT: "playCounter"
}, R = class e extends T {
	static toRating(e) {
		return {
			source: e.email,
			rating: e.rating > 0 ? (e.rating - 1) / 254 * S.maxRatingScore : void 0
		};
	}
	constructor() {
		super(["ID3v2.3", "ID3v2.4"], L);
	}
	postMap(n, r) {
		switch (n.id) {
			case "UFID":
				{
					let e = n.value;
					e.owner_identifier === "http://musicbrainz.org" && (n.id += `:${e.owner_identifier}`, n.value = f(e.identifier, "latin1"));
				}
				break;
			case "PRIV":
				{
					let e = n.value;
					switch (e.owner_identifier) {
						case "AverageLevel":
						case "PeakValue":
						case "PeakLevel":
							n.id += `:${e.owner_identifier}`, n.value = e.data.length === 4 ? t.get(e.data, 0) : null, n.value === null && r.addWarning(`Failed to parse PRIV:${e.owner_identifier}`);
							break;
						default: r.addWarning(`Unknown PRIV owner-identifier: ${e.owner_identifier.slice(0, 128)}`);
					}
				}
				break;
			case "POPM": n.value = e.toRating(n.value);
		}
	}
}, ie = {
	"segment:title": "title",
	"album:ARTIST": "albumArtist",
	"album:ARTISTSORT": "albumArtistSort",
	"album:TITLE": "album",
	"album:DATE_RECORDED": "originalDate",
	"album:DATE_RELEASED": "releaseDate",
	"album:PART_NUMBER": "discNumber",
	"album:TOTAL_PARTS": "trackTotal",
	"track:ALBUM": "album",
	"track:ALBUM_ARTIST": "albumArtist",
	"track:COMPOSER": "composers",
	"track:DATE": "date",
	"track:DISC": "discNumber",
	"track:ARTIST": "artist",
	"track:ARTISTSORT": "artistSort",
	"track:TITLE": "title",
	"track:PART_NUMBER": "trackNumber",
	"track:MUSICBRAINZ_TRACKID": "mbRecordingId",
	"track:MUSICBRAINZ_ALBUMID": "mbReleaseId",
	"track:MUSICBRAINZ_ARTISTID": "mbArtistId",
	"track:PUBLISHER": "labels",
	"track:GENRE": "genres",
	"track:ENCODER": "encodedBy",
	"track:ENCODER_OPTIONS": "encoderSettings",
	"edition:TOTAL_PARTS": "discTotal",
	picture: "picture"
}, z = class extends T {
	constructor() {
		super(["matroska"], ie);
	}
	mapGenericTag(e, t) {
		return e.id.toUpperCase() === "TRACK:DATE" && typeof e.value != "string" ? null : super.mapGenericTag(e, t);
	}
}, B = {
	"----:com.apple.iTunes:MusicBrainz Composer Id": "mbComposerId",
	"----:com.apple.iTunes:MusicBrainz Original Artist Id": "mbOriginalArtistId",
	"----:com.apple.iTunes:MusicBrainz Original Album Id": "mbOriginalReleaseId",
	"©dir": "directors",
	"----:com.apple.iTunes:iTunes_CDDB_1": "itunesCddb1",
	"----:com.apple.iTunes:REPLAYGAIN_ALBUM_RANGE": "replayGainAlbumRange",
	"----:com.apple.iTunes:REPLAYGAIN_TRACK_RANGE": "replayGainTrackRange",
	"----:com.apple.iTunes:REPLAYGAIN_REFERENCE_LOUDNESS": "replayGainReferenceLoudness",
	"mdta:title": "title",
	"mdta:album": "album",
	"mdta:artist": "artist",
	"mdta:album_artist": "albumArtist",
	"mdta:albumartist": "albumArtist",
	"mdta:composer": "composers",
	"mdta:date": "date",
	"mdta:comment": "comments",
	"mdta:description": "description",
	"mdta:synopsis": "longDescription",
	"mdta:genre": "genres",
	"mdta:track": "trackNumber",
	"mdta:disc": "discNumber",
	"mdta:publisher": "labels",
	"mdta:subtitle": "subtitles",
	"mdta:language": "language",
	"mdta:copyright": "copyright",
	"mdta:encoder": "encodedBy",
	"mdta:asin": "asin",
	"mdta:com.apple.quicktime.title": "title",
	"mdta:com.apple.quicktime.album": "album",
	"mdta:com.apple.quicktime.artist": "artist",
	"mdta:com.apple.quicktime.creationdate": "date",
	"mdta:com.apple.quicktime.comment": "comments",
	"mdta:com.apple.quicktime.description": "description",
	"mdta:com.apple.quicktime.genre": "genres",
	"mdta:com.apple.quicktime.copyright": "copyright",
	"©nam": "title",
	"©ART": "artist",
	aART: "albumArtist",
	"----:com.apple.iTunes:Band": "albumArtist",
	"©alb": "album",
	"©day": "date",
	"©cmt": "comments",
	"©com": "comments",
	trkn: "trackNumber",
	disk: "discNumber",
	"©gen": "genres",
	covr: "picture",
	"©wrt": "composers",
	"©lyr": "lyrics",
	soal: "albumSort",
	sonm: "titleSort",
	soar: "artistSort",
	soaa: "albumArtistSort",
	soco: "composerSort",
	"----:com.apple.iTunes:ALBUMARTISTS": "albumArtists",
	"----:com.apple.iTunes:LYRICIST": "lyricists",
	"----:com.apple.iTunes:CONDUCTOR": "conductors",
	"----:com.apple.iTunes:ARRANGER": "arrangers",
	"----:com.apple.iTunes:REMIXER": "remixers",
	"----:com.apple.iTunes:ENGINEER": "engineers",
	"----:com.apple.iTunes:PRODUCER": "producers",
	"----:com.apple.iTunes:DJMIXER": "djMixers",
	"----:com.apple.iTunes:MIXER": "mixers",
	"----:com.apple.iTunes:LABEL": "labels",
	"©grp": "grouping",
	"----:com.apple.iTunes:SUBTITLE": "subtitles",
	"----:com.apple.iTunes:DISCSUBTITLE": "discSubtitle",
	cpil: "compilation",
	tmpo: "bpm",
	"----:com.apple.iTunes:initialkey": "key",
	"----:com.apple.iTunes:MOOD": "mood",
	"----:com.apple.iTunes:MEDIA": "media",
	"----:com.apple.iTunes:CATALOGNUMBER": "catalogNumber",
	tvsh: "tvShow",
	tvsn: "tvSeason",
	tves: "tvEpisode",
	sosn: "tvShowSort",
	tven: "tvEpisodeId",
	tvnn: "tvNetwork",
	pcst: "podcast",
	purl: "podcastUrl",
	"----:com.apple.iTunes:MusicBrainz Album Status": "releaseStatus",
	"----:com.apple.iTunes:MusicBrainz Album Type": "releaseType",
	"----:com.apple.iTunes:MusicBrainz Album Release Country": "releaseCountry",
	"----:com.apple.iTunes:SCRIPT": "script",
	"----:com.apple.iTunes:LANGUAGE": "language",
	cprt: "copyright",
	"©cpy": "copyright",
	"----:com.apple.iTunes:LICENSE": "license",
	"©too": "encodedBy",
	pgap: "gapless",
	"----:com.apple.iTunes:BARCODE": "barcode",
	"----:com.apple.iTunes:ISRC": "isrcs",
	"----:com.apple.iTunes:ASIN": "asin",
	"----:com.apple.iTunes:NOTES": "comments",
	"----:com.apple.iTunes:MusicBrainz Track Id": "mbRecordingId",
	"----:com.apple.iTunes:MusicBrainz Release Track Id": "mbReleaseTrackId",
	"----:com.apple.iTunes:MusicBrainz Album Id": "mbReleaseId",
	"----:com.apple.iTunes:MusicBrainz Artist Id": "mbArtistId",
	"----:com.apple.iTunes:MusicBrainz Album Artist Id": "mbAlbumArtistId",
	"----:com.apple.iTunes:MusicBrainz Release Group Id": "mbReleaseGroupId",
	"----:com.apple.iTunes:MusicBrainz Work Id": "mbWorkId",
	"----:com.apple.iTunes:MusicBrainz TRM Id": "mbTrmId",
	"----:com.apple.iTunes:MusicBrainz Disc Id": "mbDiscId",
	"----:com.apple.iTunes:Acoustid Id": "acoustId",
	"----:com.apple.iTunes:Acoustid Fingerprint": "acoustIdFingerprint",
	"----:com.apple.iTunes:MusicIP PUID": "musicIpPuid",
	"----:com.apple.iTunes:fingerprint": "musicIpFingerprint",
	"----:com.apple.iTunes:replaygain_track_gain": "replayGainTrackGain",
	"----:com.apple.iTunes:replaygain_track_peak": "replayGainTrackPeak",
	"----:com.apple.iTunes:replaygain_album_gain": "replayGainAlbumGain",
	"----:com.apple.iTunes:replaygain_album_peak": "replayGainAlbumPeak",
	"----:com.apple.iTunes:replaygain_track_minmax": "replayGainTrackMinMax",
	"----:com.apple.iTunes:replaygain_album_minmax": "replayGainAlbumMinMax",
	"----:com.apple.iTunes:replaygain_undo": "replayGainUndo",
	"----:com.apple.iTunes:Movement Name": "movement",
	"----:com.apple.iTunes:Movement": "movementNumber",
	"----:com.apple.iTunes:Movement Total": "movementTotal",
	gnre: "genres",
	"----:com.apple.iTunes:ALBUMARTISTSORT": "albumArtistSort",
	"----:com.apple.iTunes:ARTISTS": "artists",
	"----:com.apple.iTunes:ORIGINALDATE": "originalDate",
	"----:com.apple.iTunes:ORIGINALYEAR": "originalYear",
	"----:com.apple.iTunes:RELEASEDATE": "releaseDate",
	"----:com.apple.iTunes:PERFORMER": "performer:instrument",
	desc: "description",
	ldes: "longDescription",
	"©mvn": "movement",
	"©mvi": "movementNumber",
	"©mvc": "movementTotal",
	"©wrk": "work",
	catg: "categories",
	egid: "podcastId",
	hdvd: "hdVideo",
	keyw: "keywords",
	shwm: "showMovement",
	stik: "stik",
	rate: "rating"
}, V = "iTunes", H = class extends T {
	constructor() {
		super([V], B);
	}
	postMap(e, t) {
		e.id.toUpperCase() === "----:COM.APPLE.ITUNES:FINGERPRINT" && typeof e.value == "string" && e.value.startsWith("MusicMagic Fingerprint") && (e.value = e.value.slice(22).trimStart()), e.id === "rate" && (e.value = {
			source: void 0,
			rating: Number.parseFloat(e.value) / 100
		});
	}
}, U = {
	MUSICBRAINZ_COMPOSERID: "mbComposerId",
	MUSICBRAINZ_ORIGINALARTISTID: "mbOriginalArtistId",
	MUSICBRAINZ_ORIGINALALBUMID: "mbOriginalReleaseId",
	DIRECTOR: "directors",
	ORIGINALFILENAME: "originalFilename",
	ITUNES_CDDB_1: "itunesCddb1",
	REPLAYGAIN_ALBUM_RANGE: "replayGainAlbumRange",
	REPLAYGAIN_TRACK_RANGE: "replayGainTrackRange",
	REPLAYGAIN_REFERENCE_LOUDNESS: "replayGainReferenceLoudness",
	TECHNICIAN: "technicians",
	LONGDESCRIPTION: "longDescription",
	TVSHOW: "tvShow",
	TVSHOWSORT: "tvShowSort",
	TVSEASON: "tvSeason",
	TVEPISODE: "tvEpisode",
	TVEPISODEID: "tvEpisodeId",
	TVNETWORK: "tvNetwork",
	PODCAST: "podcast",
	PODCASTURL: "podcastUrl",
	GAPLESS: "gapless",
	MUSICIP_FINGERPRINT: "musicIpFingerprint",
	"PERFORMER:INSTRUMENT": "performer:instrument",
	AVERAGELEVEL: "averageLevel",
	PEAKLEVEL: "peakLevel",
	ORIGINALALBUM: "originalAlbum",
	ORIGINALARTIST: "originalArtist",
	CATEGORY: "categories",
	HDVIDEO: "hdVideo",
	KEYWORDS: "keywords",
	MOVEMENTNAME: "movement",
	MOVEMENT: "movement",
	MOVEMENTNUMBER: "movementNumber",
	MOVEMENTTOTAL: "movementTotal",
	PODCASTID: "podcastId",
	SHOWMOVEMENT: "showMovement",
	STIK: "stik",
	PLAYCOUNTER: "playCounter",
	TITLE: "title",
	ARTIST: "artist",
	ARTISTS: "artists",
	ALBUMARTISTS: "albumArtists",
	ALBUMARTIST: "albumArtist",
	"ALBUM ARTIST": "albumArtist",
	ALBUM: "album",
	DATE: "date",
	ORIGINALDATE: "originalDate",
	ORIGINALYEAR: "originalYear",
	RELEASEDATE: "releaseDate",
	COMMENT: "comments",
	DESCRIPTION: "comments",
	TRACKNUMBER: "trackNumber",
	DISCNUMBER: "discNumber",
	GENRE: "genres",
	METADATA_BLOCK_PICTURE: "picture",
	COMPOSER: "composers",
	LYRICS: "lyrics",
	UNSYNCEDLYRICS: "lyrics",
	ALBUMSORT: "albumSort",
	TITLESORT: "titleSort",
	WORK: "work",
	ARTISTSORT: "artistSort",
	ALBUMARTISTSORT: "albumArtistSort",
	COMPOSERSORT: "composerSort",
	LYRICIST: "lyricists",
	WRITER: "writers",
	CONDUCTOR: "conductors",
	PERFORMER: "performer:instrument",
	REMIXER: "remixers",
	ARRANGER: "arrangers",
	ENGINEER: "engineers",
	PRODUCER: "producers",
	DJMIXER: "djMixers",
	MIXER: "mixers",
	LABEL: "labels",
	ORGANIZATION: "labels",
	PUBLISHER: "labels",
	GROUPING: "grouping",
	SUBTITLE: "subtitles",
	DISCSUBTITLE: "discSubtitle",
	TRACKTOTAL: "trackTotal",
	DISCTOTAL: "discTotal",
	COMPILATION: "compilation",
	RATING: "rating",
	BPM: "bpm",
	KEY: "key",
	MOOD: "mood",
	MEDIA: "media",
	CATALOGNUMBER: "catalogNumber",
	RELEASESTATUS: "releaseStatus",
	RELEASETYPE: "releaseType",
	RELEASECOUNTRY: "releaseCountry",
	SCRIPT: "script",
	LANGUAGE: "language",
	COPYRIGHT: "copyright",
	LICENSE: "license",
	ENCODEDBY: "encodedBy",
	ENCODERSETTINGS: "encoderSettings",
	BARCODE: "barcode",
	ISRC: "isrcs",
	ASIN: "asin",
	MUSICBRAINZ_TRACKID: "mbRecordingId",
	MUSICBRAINZ_RELEASETRACKID: "mbReleaseTrackId",
	MUSICBRAINZ_ALBUMID: "mbReleaseId",
	MUSICBRAINZ_ARTISTID: "mbArtistId",
	MUSICBRAINZ_ALBUMARTISTID: "mbAlbumArtistId",
	MUSICBRAINZ_RELEASEGROUPID: "mbReleaseGroupId",
	MUSICBRAINZ_WORKID: "mbWorkId",
	MUSICBRAINZ_TRMID: "mbTrmId",
	MUSICBRAINZ_DISCID: "mbDiscId",
	ACOUSTID_ID: "acoustId",
	ACOUSTID_FINGERPRINT: "acoustIdFingerprint",
	ACOUSTID_ID_FINGERPRINT: "acoustIdFingerprint",
	MUSICIP_PUID: "musicIpPuid",
	FINGERPRINT: "musicIpFingerprint",
	WEBSITE: "website",
	NOTES: "notes",
	TOTALTRACKS: "trackTotal",
	TOTALDISCS: "discTotal",
	DISCOGS_ARTIST_ID: "discogsArtistId",
	DISCOGS_ARTISTS: "artists",
	DISCOGS_ARTIST_NAME: "artists",
	DISCOGS_ALBUM_ARTISTS: "albumArtists",
	DISCOGS_CATALOG: "catalogNumber",
	DISCOGS_COUNTRY: "releaseCountry",
	DISCOGS_DATE: "originalDate",
	DISCOGS_LABEL: "labels",
	DISCOGS_LABEL_ID: "discogsLabelId",
	DISCOGS_MASTER_RELEASE_ID: "discogsMasterReleaseId",
	DISCOGS_RATING: "discogsRating",
	DISCOGS_RELEASED: "date",
	DISCOGS_RELEASE_ID: "discogsReleaseId",
	DISCOGS_VOTES: "discogsVotes",
	CATALOGID: "catalogNumber",
	STYLE: "genres",
	REPLAYGAIN_TRACK_GAIN: "replayGainTrackGain",
	REPLAYGAIN_TRACK_PEAK: "replayGainTrackPeak",
	REPLAYGAIN_ALBUM_GAIN: "replayGainAlbumGain",
	REPLAYGAIN_ALBUM_PEAK: "replayGainAlbumPeak",
	REPLAYGAIN_MINMAX: "replayGainTrackMinMax",
	REPLAYGAIN_ALBUM_MINMAX: "replayGainAlbumMinMax",
	REPLAYGAIN_UNDO: "replayGainUndo"
}, W = class e extends S {
	hasStandardDate = !1;
	static toRating(e, t, n) {
		return {
			source: e ? e.toLowerCase() : void 0,
			rating: Number.parseFloat(t) / n * S.maxRatingScore
		};
	}
	constructor() {
		super(["vorbis"], U);
	}
	mapGenericTag(e, t) {
		if (e.id === "FINGERPRINT" && (typeof e.value != "string" || !e.value.startsWith("MusicMagic Fingerprint"))) return null;
		if (e.id === "DATE") {
			if (typeof e.value != "string" || e.value.trim().length === 0) return null;
			this.hasStandardDate = !0;
		} else if (e.id === "DISCOGS_RELEASED" && this.hasStandardDate) return null;
		return super.mapGenericTag(e, t);
	}
	postMap(t) {
		if (t.id === "FINGERPRINT" && (t.value = t.value.slice(22).trimStart()), t.id === "RATING") t.value = e.toRating(void 0, t.value, 100);
		else if (t.id.indexOf("RATING:") === 0) {
			let n = t.id.split(":", 2);
			t.value = e.toRating(n[1], t.value, 1), t.id = n[0];
		}
	}
}, G = {
	IART: "artist",
	ICRD: "date",
	INAM: "title",
	TITL: "title",
	IPRD: "album",
	ITRK: "trackNumber",
	IPRT: "trackNumber",
	COMM: "comments",
	ICMT: "comments",
	ICOP: "copyright",
	ICNT: "releaseCountry",
	GNRE: "genres",
	IWRI: "writers",
	RATE: "rating",
	YEAR: "year",
	ISFT: "encodedBy",
	CODE: "encodedBy",
	TURL: "website",
	IGNR: "genres",
	IENG: "engineers",
	ITCH: "technicians",
	IMED: "media",
	IRPD: "album"
}, K = class extends S {
	constructor() {
		super(["exif"], G);
	}
}, q = class {
	tagMappers = {};
	constructor() {
		[
			new P(),
			new I(),
			new R(),
			new H(),
			new W(),
			new D(),
			new k(),
			new K(),
			new z(),
			new w(),
			new M()
		].forEach((e) => {
			this.registerTagMapper(e);
		});
	}
	mapTag(e, t, n) {
		if (this.tagMappers[e]) return this.tagMappers[e].mapGenericTag(t, n);
		throw new a(`No generic tag mapper defined for tag-format: ${e}`);
	}
	registerTagMapper(e) {
		for (let t of e.tagTypes) this.tagMappers[t] = e;
	}
}, J = { multiple: !1 }, Y = {
	year: J,
	trackNumber: J,
	discNumber: J,
	title: J,
	artist: J,
	artists: {
		multiple: !0,
		unique: !0
	},
	albumArtist: J,
	albumArtists: {
		multiple: !0,
		unique: !0
	},
	album: J,
	date: J,
	originalDate: J,
	originalYear: J,
	releaseDate: J,
	comments: {
		multiple: !0,
		unique: !1
	},
	genres: {
		multiple: !0,
		unique: !0
	},
	picture: {
		multiple: !0,
		unique: !0
	},
	composers: {
		multiple: !0,
		unique: !0
	},
	lyrics: {
		multiple: !0,
		unique: !1
	},
	albumSort: {
		multiple: !1,
		unique: !0
	},
	titleSort: {
		multiple: !1,
		unique: !0
	},
	work: {
		multiple: !1,
		unique: !0
	},
	artistSort: {
		multiple: !1,
		unique: !0
	},
	albumArtistSort: {
		multiple: !1,
		unique: !0
	},
	composerSort: {
		multiple: !1,
		unique: !0
	},
	lyricists: {
		multiple: !0,
		unique: !0
	},
	writers: {
		multiple: !0,
		unique: !0
	},
	conductors: {
		multiple: !0,
		unique: !0
	},
	remixers: {
		multiple: !0,
		unique: !0
	},
	arrangers: {
		multiple: !0,
		unique: !0
	},
	engineers: {
		multiple: !0,
		unique: !0
	},
	publishers: {
		multiple: !0,
		unique: !0
	},
	producers: {
		multiple: !0,
		unique: !0
	},
	djMixers: {
		multiple: !0,
		unique: !0
	},
	mixers: {
		multiple: !0,
		unique: !0
	},
	technicians: {
		multiple: !0,
		unique: !0
	},
	labels: {
		multiple: !0,
		unique: !0
	},
	grouping: J,
	subtitles: { multiple: !0 },
	description: { multiple: !0 },
	longDescription: J,
	discSubtitle: { multiple: !0 },
	trackTotal: J,
	discTotal: J,
	movementTotal: J,
	compilation: J,
	rating: { multiple: !0 },
	bpm: J,
	mood: J,
	media: J,
	catalogNumber: {
		multiple: !0,
		unique: !0
	},
	tvShow: J,
	tvShowSort: J,
	tvSeason: J,
	tvEpisode: J,
	tvEpisodeId: J,
	tvNetwork: J,
	podcast: J,
	podcastUrl: J,
	releaseStatus: J,
	releaseType: { multiple: !0 },
	releaseCountry: J,
	script: J,
	language: J,
	copyright: J,
	license: J,
	encodedBy: J,
	encoderSettings: J,
	gapless: J,
	barcode: J,
	isrcs: { multiple: !0 },
	asin: J,
	mbComposerId: { multiple: !0 },
	mbOriginalArtistId: { multiple: !0 },
	mbOriginalReleaseId: J,
	directors: { multiple: !0 },
	originalFilename: J,
	itunesCddb1: J,
	replayGainAlbumRange: J,
	replayGainTrackRange: J,
	replayGainReferenceLoudness: J,
	mbRecordingId: J,
	mbReleaseTrackId: J,
	mbReleaseId: J,
	mbArtistId: { multiple: !0 },
	mbAlbumArtistId: { multiple: !0 },
	mbReleaseGroupId: J,
	mbWorkId: J,
	mbTrmId: J,
	mbDiscId: J,
	acoustId: J,
	acoustIdFingerprint: J,
	musicIpPuid: J,
	musicIpFingerprint: J,
	website: J,
	"performer:instrument": {
		multiple: !0,
		unique: !0
	},
	averageLevel: J,
	peakLevel: J,
	notes: {
		multiple: !0,
		unique: !1
	},
	originalAlbum: J,
	originalArtist: J,
	discogsArtistId: {
		multiple: !0,
		unique: !0
	},
	discogsReleaseId: J,
	discogsLabelId: J,
	discogsMasterReleaseId: J,
	discogsVotes: J,
	discogsRating: J,
	replayGainTrackGainRatio: J,
	replayGainTrackPeakRatio: J,
	replayGainTrackGain: J,
	replayGainTrackPeak: J,
	replayGainAlbumGain: J,
	replayGainAlbumPeak: J,
	replayGainUndo: J,
	replayGainTrackMinMax: J,
	replayGainAlbumMinMax: J,
	key: J,
	categories: { multiple: !0 },
	hdVideo: J,
	keywords: { multiple: !0 },
	movement: J,
	movementNumber: J,
	podcastId: J,
	showMovement: J,
	stik: J,
	playCounter: J
};
function ae(e) {
	return !!Y[e] && !Y[e].multiple;
}
function oe(e) {
	let t = Y[e];
	return !t?.multiple || t.unique || !1;
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/common/TrackInfo.js
function X(e) {
	return e !== void 0 && Number.isFinite(e) && e > 0 ? e : void 0;
}
function se(e) {
	let t = {}, n = {
		type: u.audio,
		audio: t
	};
	e.codec !== void 0 && (n.codecName = e.codec), e.codecProfile !== void 0 && (n.codecProfile = e.codecProfile), e.duration !== void 0 && (n.duration = e.duration);
	let r = X(e.bitrate);
	return r !== void 0 && (n.bitrate = r), e.lossless !== void 0 && (n.lossless = e.lossless), e.sampleRate !== void 0 && (t.samplingFrequency = e.sampleRate), e.numberOfChannels !== void 0 && (t.channels = e.numberOfChannels), e.bitsPerSample !== void 0 && (t.bitDepth = e.bitsPerSample), e.numberOfSamples !== void 0 && (t.numberOfSamples = e.numberOfSamples), n;
}
function ce(e, t) {
	let { format: n } = e, r = n.containerDuration;
	if (r === void 0) {
		let e = n.trackInfo.filter((e) => e.type === u.audio || e.type === u.video).map((e) => e.duration);
		e.length > 0 && e.every((e) => e !== void 0 && e > 0 && Number.isFinite(e)) ? r = e.reduce((e, t) => Math.max(e, t), 0) : n.hasVideo || (r = n.duration);
	}
	if (r !== void 0 && Number.isFinite(r) && r > 0 && (e.setFormat("containerDuration", r), n.duration === void 0 && e.setFormat("duration", r), t !== void 0 && Number.isSafeInteger(t) && t > 0)) {
		let n = 8 * t / r;
		Number.isFinite(n) && e.setFormat("overallBitrate", n);
	}
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/common/VorbisMovement.js
var Z = class {
	name;
	numeric;
	text;
	legacy;
	total;
	add(e, t) {
		switch (e.toUpperCase()) {
			case "MOVEMENTNAME":
				this.name = t;
				break;
			case "MOVEMENT":
				/^\d+(?:\/\d+)?$/.test(t) ? this.numeric = t : this.text = t;
				break;
			case "MOVEMENTNUMBER": {
				let e = S.normalizeTrack(t);
				e.of = this.legacy?.of ?? e.of, this.legacy = e;
				break;
			}
			case "MOVEMENTTOTAL":
				this.total = S.toIntOrNull(t);
				break;
			default: return !1;
		}
		return !0;
	}
	get value() {
		let e = this.name !== void 0 || this.legacy === void 0, t = e && this.numeric !== void 0 ? S.normalizeTrack(this.numeric) : { ...this.legacy ?? {
			no: null,
			of: null
		} };
		return this.total !== void 0 && (t.of = this.total), {
			name: this.name ?? this.text ?? (e ? void 0 : this.numeric),
			index: t
		};
	}
}, Q = (0, ee.default)("music-metadata:collector"), le = [
	"matroska",
	"APEv2",
	"vorbis",
	"ID3v2.4",
	"ID3v2.3",
	"ID3v2.2",
	"exif",
	"asf",
	"iTunes",
	"AIFF",
	"CAF",
	"ID3v1"
], ue = class {
	format = {
		tagTypes: [],
		trackInfo: []
	};
	native = {};
	vorbisMovement = new Z();
	get nativeTyped() {
		return p(this.native);
	}
	common = Object.defineProperties({}, {
		getArtist: { value() {
			return this.artist ?? (this.artists?.length ? $(this.artists) : void 0);
		} },
		getArtists: { value() {
			return this.artists ?? (this.artist === void 0 ? void 0 : [this.artist]);
		} }
	});
	quality = { warnings: [] };
	commonOrigin = {};
	originPriority = {};
	tagMapper = new q();
	opts;
	constructor(e) {
		this.opts = e;
		let t = 1;
		for (let e of le) this.originPriority[e] = t++;
		this.originPriority.artificial = 500, this.originPriority.id3v1 = 600;
	}
	hasAny() {
		return Object.keys(this.native).length > 0;
	}
	addStreamInfo(e) {
		Q(`streamInfo: type=${e.type ? l[e.type] : "?"}, codec=${e.codecName}`), X(e.bitrate) === void 0 && delete e.bitrate, this.format.trackInfo.push(e);
	}
	setFormat(e, t) {
		(typeof t == "object" && t || !Object.is(this.format[e], t)) && (Q(`format: ${e} = ${t}`), this.format[e] = t, this.opts?.observer && this.opts.observer({
			metadata: this,
			tag: {
				type: "format",
				id: e,
				value: t
			}
		}));
	}
	setAudioOnly() {
		this.setFormat("hasAudio", !0), this.setFormat("hasVideo", !1);
	}
	registerTagType(e) {
		this.format.tagTypes.includes(e) || this.format.tagTypes.push(e);
	}
	async addTag(e, t, n) {
		Q("tag %s.%s = %o", e, t, n), this.native[e] || (this.registerTagType(e), this.native[e] = []), this.native[e].push({
			id: t,
			value: n
		}), await this.toCommon(e, t, n);
	}
	addWarning(e) {
		this.quality.warnings.push({ message: e });
	}
	async postMap(e, t) {
		switch (t.id) {
			case "artist": return this.handleSingularArtistTag(e, t, "artist", "artists");
			case "albumArtist": return this.handleSingularArtistTag(e, t, "albumArtist", "albumArtists");
			case "artists": return this.handlePluralArtistTag(e, t, "artist", "artists");
			case "albumArtists": return this.handlePluralArtistTag(e, t, "albumArtist", "albumArtists");
			case "picture": return this.postFixPicture(t.value).then((n) => {
				n !== null && (t.value = n, this.setGenericTag(e, t));
			});
			case "trackTotal":
			case "discTotal":
			case "movementTotal": {
				let n = S.toIntOrNull(t.value);
				n !== null && this.setGenericTag(e, {
					id: t.id,
					value: n
				});
				return;
			}
			case "trackNumber":
			case "discNumber":
			case "movementNumber": {
				let n = S.normalizeTrack(t.value);
				n.no !== null && this.setGenericTag(e, {
					id: t.id,
					value: n.no
				});
				let r = t.id === "trackNumber" ? "trackTotal" : t.id === "discNumber" ? "discTotal" : "movementTotal";
				n.of !== null && (this.common[r] === void 0 || this.originPriority[e] < this.commonOrigin[r]) && this.setGenericTag(e, {
					id: r,
					value: n.of
				});
				return;
			}
			case "bpm":
			case "year":
			case "originalYear":
				t.value = Number.parseInt(t.value, 10);
				break;
			case "date": {
				let e = Number.parseInt(t.value.substr(0, 4), 10);
				Number.isNaN(e) || (this.common.year = e);
				break;
			}
			case "tvSeason":
			case "tvEpisode":
			case "hdVideo":
			case "stik":
			case "playCounter":
			case "discogsLabelId":
			case "discogsReleaseId":
			case "discogsMasterReleaseId":
			case "discogsArtistId":
			case "discogsVotes":
				t.value = typeof t.value == "string" ? Number.parseInt(t.value, 10) : t.value;
				break;
			case "averageLevel":
			case "peakLevel": {
				let e = typeof t.value == "string" && t.value.trim() ? Number(t.value) : t.value;
				if (typeof e != "number" || !Number.isFinite(e)) return;
				t.value = e;
				break;
			}
			case "discogsRating":
				t.value = typeof t.value == "string" ? Number.parseFloat(t.value) : t.value;
				break;
			case "replayGainTrackGain":
			case "replayGainTrackPeak":
			case "replayGainAlbumGain":
			case "replayGainAlbumPeak": {
				let n = d(t.value);
				if (!n) {
					this.addWarning(`Invalid ReplayGain value for ${e}.${t.id}`);
					return;
				}
				t.value = n;
				break;
			}
			case "replayGainAlbumRange":
			case "replayGainTrackRange":
			case "replayGainReferenceLoudness": {
				let n = t.id === "replayGainReferenceLoudness" ? "dB" : "(?:dB|LU)", r = typeof t.value == "string" ? t.value.trim().match(RegExp(`^([+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:e[+-]?\\d+)?)\\s*(?:${n})?$`, "i")) : null, i = typeof t.value == "number" ? t.value : r ? Number(r[1]) : NaN;
				if (!Number.isFinite(i) || t.id !== "replayGainReferenceLoudness" && i < 0) {
					this.addWarning(`Invalid ReplayGain value for ${e}.${t.id}`);
					return;
				}
				t.value = i;
				break;
			}
			case "replayGainAlbumMinMax":
			case "replayGainTrackMinMax":
				t.value = t.value.split(",", 2).map((e) => Number.parseInt(e, 10));
				break;
			case "replayGainUndo": {
				let e = t.value.split(",", 2).map((e) => Number.parseInt(e, 10));
				t.value = {
					leftChannel: e[0],
					rightChannel: e[1]
				};
				break;
			}
			case "gapless":
			case "compilation":
			case "podcast":
			case "showMovement":
				t.value = t.value === "1" || t.value === 1 || t.value === !0;
				break;
			case "isrcs": {
				let e = this.common[t.id];
				if (e && e.indexOf(t.value) !== -1) return;
				break;
			}
			case "comments":
				typeof t.value == "string" && (t.value = { text: t.value }), t.value.descriptor === "iTunes_CDDB_1" && this.setGenericTag(e, {
					id: "itunesCddb1",
					value: t.value.text ?? ""
				}), t.value.descriptor === "iTunPGAP" && this.setGenericTag(e, {
					id: "gapless",
					value: t.value.text === "1"
				});
				break;
			case "lyrics": typeof t.value == "string" ? t.value = re(t.value, i(this.opts ?? {})) : t.value && typeof t.value == "object" && !Array.isArray(t.value) && (t.value = y(t.value));
		}
		t.value !== null && this.setGenericTag(e, t);
	}
	toCommonMetadata() {
		return {
			format: this.format,
			native: this.native,
			get nativeTyped() {
				return p(this.native);
			},
			quality: this.quality,
			common: this.common
		};
	}
	handleSingularArtistTag(e, t, n, r) {
		let i = this.commonOrigin[n], a = this.originPriority[e];
		if (i === a) {
			let e = this.common[n];
			return !this.common[r] && typeof e == "string" && this.setGenericTag("artificial", {
				id: r,
				value: e
			}), this.postMap("artificial", {
				id: r,
				value: t.value
			});
		}
		a < i && this.commonOrigin[r] === this.originPriority.artificial && (delete this.common[r], delete this.commonOrigin[r]), this.setGenericTag(e, t);
	}
	handlePluralArtistTag(e, t, n, r) {
		if ((!this.common[n] || this.commonOrigin[n] === this.originPriority.artificial) && (!this.common[r] || this.common[r].indexOf(t.value) === -1)) {
			let e = $((this.common[r] || []).concat([t.value]));
			this.setGenericTag("artificial", {
				id: n,
				value: e
			});
		}
		this.setGenericTag(e, t);
	}
	async postFixPicture(e) {
		if (e.data && e.data.length > 0) {
			if (!e.format) {
				let t = _(e.data);
				if (t) e.format = t;
				else return null;
			}
			return e.format = e.format.toLocaleLowerCase(), e.format === "image/jpg" && (e.format = "image/jpeg"), e;
		}
		return this.addWarning("Empty picture tag found"), null;
	}
	async toCommon(e, t, n) {
		if ((e === "ID3v2.2" && t === "IPL" || e === "ID3v2.3" && t === "IPLS" || e === "ID3v2.4" && (t === "TIPL" || t === "TMCL")) && typeof n == "object" && n) {
			for (let [r, i] of Object.entries(n)) if (Array.isArray(i)) {
				for (let n of i) if (typeof n == "string" && n.length > 0) {
					let i = this.tagMapper.mapTag(e, {
						id: `${t}:${r}`,
						value: n
					}, this);
					i ? await this.postMap(e, i) : t !== "TIPL" && await this.postMap(e, {
						id: "performer:instrument",
						value: r && r.toLowerCase() !== "performer" ? `${n} (${r})` : n
					});
				}
			}
			return;
		}
		if (e === "vorbis" && this.vorbisMovement.add(t, String(n))) {
			let t = this.vorbisMovement.value;
			t.name !== void 0 && await this.postMap(e, {
				id: "movement",
				value: t.name
			}), t.index.of === null ? delete this.common.movementTotal : await this.postMap(e, {
				id: "movementTotal",
				value: String(t.index.of)
			}), await this.postMap(e, {
				id: "movementNumber",
				value: String(t.index.no ?? "")
			});
			return;
		}
		let r = {
			id: t,
			value: n
		}, i = this.tagMapper.mapTag(e, r, this);
		if (i) {
			if (Array.isArray(i.value)) for (let t of i.value) await this.postMap(e, {
				id: i.id,
				value: t
			});
			else await this.postMap(e, i);
		}
	}
	setGenericTag(e, t) {
		Q(`common.${t.id} = ${t.value}`);
		let n = this.commonOrigin[t.id] || 1e3, r = this.originPriority[e];
		if (ae(t.id)) {
			if (r <= n) this.common[t.id] = t.value, this.commonOrigin[t.id] = r;
			else return Q(`Ignore native tag (singleton): ${e}.${t.id} = ${t.value}`);
		} else if (r === n) {
			if (!oe(t.id) || this.common[t.id].indexOf(t.value) === -1) this.common[t.id].push(t.value);
			else return Q(`Ignore duplicate value: ${e}.${t.id} = ${t.value}`);
		} else if (r < n) this.common[t.id] = [t.value], this.commonOrigin[t.id] = r;
		else return Q(`Ignore native tag (list): ${e}.${t.id} = ${t.value}`);
		this.notifyCommonTag(t);
	}
	notifyCommonTag(e) {
		this.opts?.observer && this.opts.observer({
			metadata: this,
			tag: {
				type: "common",
				id: e.id,
				value: e.value
			}
		});
	}
};
function $(e) {
	return e.length > 2 ? `${e.slice(0, e.length - 1).join(", ")} & ${e[e.length - 1]}` : e.join(" & ");
}
export { te as a, _ as i, se as n, m as o, ce as r, ue as t };
