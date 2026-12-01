import { i as __toESM } from "./rolldown-runtime-DYf_mQCB.js";
import { A as getMaxMemoryAllocation, B as makeUnexpectedFileContentError, H as isRandomAccessTokenizer, I as CouldNotDetermineFileTypeError, M as getTokenizerOptions, O as defaultMaxMetadataEntries, R as InternalParserError, T as textDecode, V as fromFile, d as INT8, f as StringType, j as getMaxMetadataEntries, k as getMaxChapterCount, t as BasicParser, v as UINT32_LE, w as require_src, x as UINT8, z as UnsupportedFileTypeError } from "./BasicParser-CkSmO5Iv.js";
import { a as getBit, d as toRatio, f as trimRightNull, n as decodeString, u as toNativeTyped } from "./Util-CJzD_qTC.js";
import { t as APEv2Parser } from "./APEv2Parser-CQ8T0cdR.js";
import { mkdirSync, realpath, realpathSync, statSync } from "node:fs";
import { basename, dirname, extname, isAbsolute, join, normalize, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";
import { randomUUID } from "node:crypto";
import { lstat, opendir } from "node:fs/promises";
// host/database/transaction.ts
function transaction(db, write) {
	db.exec("BEGIN IMMEDIATE");
	try {
		const result = write();
		db.exec("COMMIT");
		return result;
	} catch (error) {
		try {
			db.exec("ROLLBACK");
		} catch (rollbackError) {
			throw new AggregateError([error, rollbackError], "SQLite transaction and rollback failed", { cause: rollbackError });
		}
		throw error;
	}
}
var schema = `
CREATE TABLE library_sources (
  id INTEGER PRIMARY KEY,
  root_path_key TEXT NOT NULL UNIQUE,
  root_path TEXT NOT NULL,
  display_name TEXT NOT NULL,
  sort_order INTEGER NOT NULL UNIQUE,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE albums (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  album_key TEXT NOT NULL UNIQUE,
  created_at INTEGER NOT NULL
);

CREATE TABLE artists (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  name_key TEXT NOT NULL UNIQUE,
  created_at INTEGER NOT NULL
);

CREATE TABLE tracks (
  id INTEGER PRIMARY KEY,
  source_id INTEGER NOT NULL REFERENCES library_sources(id) ON DELETE CASCADE,
  path_key TEXT NOT NULL UNIQUE,
  relative_path TEXT NOT NULL,
  file_name TEXT NOT NULL,
  size_bytes INTEGER NOT NULL CHECK(size_bytes >= 0),
  mtime_ms INTEGER NOT NULL CHECK(mtime_ms >= 0),
  content_hash TEXT,
  title TEXT NOT NULL,
  artist_text TEXT NOT NULL,
  album_id INTEGER REFERENCES albums(id) ON DELETE SET NULL,
  duration_ms INTEGER NOT NULL CHECK(duration_ms >= 0),
  cover_blob BLOB,
  cover_mime TEXT,
  lyrics_json TEXT,
  status TEXT NOT NULL CHECK(status IN ('available', 'missing', 'error')),
  error_message TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  UNIQUE(source_id, relative_path)
);

CREATE INDEX tracks_source_path ON tracks(source_id, relative_path);
CREATE INDEX tracks_album ON tracks(album_id);
CREATE INDEX tracks_status ON tracks(status);

CREATE TABLE track_artists (
  track_id INTEGER NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
  artist_id INTEGER NOT NULL REFERENCES artists(id) ON DELETE RESTRICT,
  position INTEGER NOT NULL CHECK(position >= 0),
  PRIMARY KEY(track_id, artist_id),
  UNIQUE(track_id, position)
);

CREATE INDEX track_artists_artist ON track_artists(artist_id, track_id);

CREATE TABLE playlists (
  id INTEGER PRIMARY KEY,
  kind TEXT NOT NULL CHECK(kind IN ('library', 'user')),
  name TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE UNIQUE INDEX one_library_playlist ON playlists(kind) WHERE kind = 'library';

CREATE TABLE playlist_items (
  playlist_id INTEGER NOT NULL REFERENCES playlists(id) ON DELETE CASCADE,
  track_id INTEGER NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
  position INTEGER NOT NULL CHECK(position >= 0),
  added_at INTEGER NOT NULL,
  PRIMARY KEY(playlist_id, position),
  UNIQUE(playlist_id, track_id)
);

CREATE INDEX playlist_items_track ON playlist_items(track_id);

CREATE TABLE settings (
  id INTEGER PRIMARY KEY CHECK(id = 1),
  volume REAL NOT NULL CHECK(volume BETWEEN 0 AND 1),
  fade_enabled INTEGER NOT NULL CHECK(fade_enabled IN (0, 1)),
  unmute_volume REAL NOT NULL CHECK(unmute_volume > 0 AND unmute_volume <= 1),
  updated_at INTEGER NOT NULL
);

INSERT INTO settings (id, volume, fade_enabled, unmute_volume, updated_at)
VALUES (1, 0.8, 1, 0.8, 0);
`;
function migrateDatabase(db) {
	transaction(db, () => {
		const { user_version: version } = db.prepare("PRAGMA user_version").get();
		if (version > 2) throw new Error(`Database schema ${version} is newer than supported schema 2`);
		if (version === 2) return;
		if (version === 0) db.exec(schema);
		else {
			db.exec("ALTER TABLE tracks ADD COLUMN lyrics_json TEXT");
			db.exec("ALTER TABLE tracks DROP COLUMN lrc_path");
		}
		db.exec(`PRAGMA user_version = 2`);
	});
}
// host/database/connection.ts
function openLibraryDatabase(filename) {
	if (filename !== ":memory:") mkdirSync(dirname(filename), { recursive: true });
	const db = new DatabaseSync(filename);
	try {
		db.exec(`
      PRAGMA busy_timeout = 5000;
      PRAGMA foreign_keys = ON;
      PRAGMA journal_mode = WAL;
      PRAGMA synchronous = NORMAL;
    `);
		migrateDatabase(db);
		return db;
	} catch (error) {
		db.close();
		throw error;
	}
}
// host/library/paths.ts
function normalizePathKey(value) {
	const normalized = normalize(resolve(value));
	return process.platform === "win32" ? normalized.toLowerCase() : normalized;
}
function normalizeTextKey(value) {
	return value.normalize("NFKC").toLocaleLowerCase("zh-CN");
}
/** Both paths must be canonical. Keep the actual spelling even on Windows,
* where individual directories may be case-sensitive. */
function isPathInside(root, candidate) {
	return candidate === root || candidate.startsWith(root.endsWith(sep) ? root : root + sep);
}
function canonicalAllowedRoots(roots = []) {
	if (!Array.isArray(roots)) throw new TypeError("allowedRoots must be an array of absolute directories");
	return [...new Set(roots.map((root) => {
		if (typeof root !== "string" || !isAbsolute(root)) throw new TypeError("allowedRoots must contain only absolute directories");
		const canonical = realpathSync.native(root);
		if (!statSync(canonical).isDirectory()) throw new Error(`Not a directory: ${root}`);
		return canonical;
	}))];
}
function realpathNative(path) {
	return new Promise((resolve, reject) => {
		realpath.native(path, (error, resolved) => error ? reject(error) : resolve(resolved));
	});
}
// host/database/repository.ts
function sameBuffer(left, right) {
	if (left === null || right === null) return left === right;
	return right.equals(left);
}
var LibraryRepository = class {
	db;
	libraryPlaylistId;
	constructor(db) {
		this.db = db;
		this.libraryPlaylistId = transaction(db, () => this.ensureLibraryPlaylist());
	}
	ensureLibraryPlaylist() {
		const existing = this.db.prepare("SELECT id FROM playlists WHERE kind = 'library' LIMIT 1").get();
		if (existing) return existing.id;
		const now = Date.now();
		const result = this.db.prepare("INSERT INTO playlists (kind, name, created_at, updated_at) VALUES ('library', '播放列表', ?, ?)").run(now, now);
		return Number(result.lastInsertRowid);
	}
	listSources() {
		return this.db.prepare("SELECT root_path_key, root_path FROM library_sources").all();
	}
	upsertSource(rootPathKey, rootPath, displayName) {
		return transaction(this.db, () => {
			const existing = this.db.prepare("SELECT id FROM library_sources WHERE root_path_key = ?").get(rootPathKey);
			const now = Date.now();
			if (existing) {
				this.db.prepare("UPDATE library_sources SET root_path = ?, display_name = ?, updated_at = ? WHERE id = ?").run(rootPath, displayName, now, existing.id);
				return existing.id;
			}
			const max = this.db.prepare("SELECT COALESCE(MAX(sort_order), -1) + 1 AS next_order FROM library_sources").get();
			const result = this.db.prepare(`
          INSERT INTO library_sources
            (root_path_key, root_path, display_name, sort_order, created_at, updated_at)
          VALUES (?, ?, ?, ?, ?, ?)
        `).run(rootPathKey, rootPath, displayName, max.next_order, now, now);
			return Number(result.lastInsertRowid);
		});
	}
	upsertAlbum(title) {
		if (!title) return null;
		const key = normalizeTextKey(title);
		const existing = this.db.prepare("SELECT id FROM albums WHERE album_key = ?").get(key);
		if (existing) return existing.id;
		const result = this.db.prepare("INSERT INTO albums (title, album_key, created_at) VALUES (?, ?, ?)").run(title, key, Date.now());
		return Number(result.lastInsertRowid);
	}
	upsertArtist(name) {
		const key = normalizeTextKey(name);
		const existing = this.db.prepare("SELECT id FROM artists WHERE name_key = ?").get(key);
		if (existing) return existing.id;
		const result = this.db.prepare("INSERT INTO artists (name, name_key, created_at) VALUES (?, ?, ?)").run(name, key, Date.now());
		return Number(result.lastInsertRowid);
	}
	writeTrack(input) {
		const existing = this.db.prepare("SELECT * FROM tracks WHERE path_key = ?").get(input.pathKey);
		if (existing && existing.source_id !== input.sourceId) throw new Error("Music track already belongs to another library source");
		const albumId = this.upsertAlbum(input.albumTitle);
		const artistIds = [];
		const seenArtistIds = /* @__PURE__ */ new Set();
		for (const name of input.artistNames.map((value) => value.trim()).filter(Boolean)) {
			const artistId = this.upsertArtist(name);
			if (seenArtistIds.has(artistId)) continue;
			seenArtistIds.add(artistId);
			artistIds.push(artistId);
		}
		const existingArtistIds = existing ? this.db.prepare("SELECT artist_id FROM track_artists WHERE track_id = ? ORDER BY position").all(existing.id).map((row) => row.artist_id) : [];
		const artistsChanged = artistIds.length !== existingArtistIds.length || artistIds.some((artistId, index) => artistId !== existingArtistIds[index]);
		const now = Date.now();
		const changed = artistsChanged || !existing || existing.relative_path !== input.relativePath || existing.file_name !== input.fileName || existing.size_bytes !== input.sizeBytes || existing.mtime_ms !== input.mtimeMs || existing.title !== input.title || existing.artist_text !== input.artistText || existing.album_id !== albumId || existing.duration_ms !== input.durationMs || !sameBuffer(existing.cover_blob, input.cover) || existing.cover_mime !== input.coverMime || existing.lyrics_json !== input.lyricsJson || existing.status !== "available" || existing.error_message !== input.errorMessage;
		let trackId;
		if (!existing) {
			const result = this.db.prepare(`
          INSERT INTO tracks (
            source_id, path_key, relative_path, file_name, size_bytes, mtime_ms,
            title, artist_text, album_id, duration_ms, cover_blob, cover_mime,
            lyrics_json, status, error_message, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'available', ?, ?, ?)
        `).run(input.sourceId, input.pathKey, input.relativePath, input.fileName, input.sizeBytes, input.mtimeMs, input.title, input.artistText, albumId, input.durationMs, input.cover, input.coverMime, input.lyricsJson, input.errorMessage, now, now);
			trackId = Number(result.lastInsertRowid);
		} else {
			trackId = existing.id;
			if (changed) this.db.prepare(`
            UPDATE tracks SET
              source_id = ?, relative_path = ?, file_name = ?, size_bytes = ?, mtime_ms = ?,
              title = ?, artist_text = ?, album_id = ?, duration_ms = ?, cover_blob = ?,
              cover_mime = ?, lyrics_json = ?, status = 'available', error_message = ?, updated_at = ?
            WHERE id = ?
          `).run(input.sourceId, input.relativePath, input.fileName, input.sizeBytes, input.mtimeMs, input.title, input.artistText, albumId, input.durationMs, input.cover, input.coverMime, input.lyricsJson, input.errorMessage, now, trackId);
		}
		if (!existing || artistsChanged) {
			this.db.prepare("DELETE FROM track_artists WHERE track_id = ?").run(trackId);
			artistIds.forEach((artistId, position) => {
				this.db.prepare("INSERT INTO track_artists (track_id, artist_id, position) VALUES (?, ?, ?)").run(trackId, artistId, position);
			});
		}
		if (!this.db.prepare("SELECT 1 FROM playlist_items WHERE playlist_id = ? AND track_id = ?").get(this.libraryPlaylistId, trackId)) {
			const max = this.db.prepare("SELECT COALESCE(MAX(position), -1) + 1 AS next_position FROM playlist_items WHERE playlist_id = ?").get(this.libraryPlaylistId);
			this.db.prepare("INSERT INTO playlist_items (playlist_id, track_id, position, added_at) VALUES (?, ?, ?, ?)").run(this.libraryPlaylistId, trackId, max.next_position, now);
		}
		return {
			id: trackId,
			changed,
			created: !existing
		};
	}
	upsertTrack(input) {
		return transaction(this.db, () => this.writeTrack(input));
	}
	upsertTracks(inputs) {
		if (!inputs.length) return [];
		return transaction(this.db, () => inputs.map((input) => this.writeTrack(input)));
	}
	listTracks() {
		return this.db.prepare(`
        SELECT t.id, t.file_name, t.title, t.artist_text, COALESCE(a.title, '') AS album,
               t.duration_ms, t.status
        FROM playlist_items pi
        JOIN tracks t ON t.id = pi.track_id
        LEFT JOIN albums a ON a.id = t.album_id
        WHERE pi.playlist_id = ?
        ORDER BY pi.position
      `).all(this.libraryPlaylistId).map((row) => ({
			id: row.id,
			name: row.file_name,
			title: row.title,
			artist: row.artist_text,
			album: row.album,
			duration: row.duration_ms / 1e3,
			status: row.status
		}));
	}
	getTrack(id) {
		const row = this.db.prepare(`
        SELECT t.*, s.root_path AS source_root, COALESCE(a.title, '') AS album
        FROM tracks t
        JOIN library_sources s ON s.id = t.source_id
        LEFT JOIN albums a ON a.id = t.album_id
        WHERE t.id = ?
      `).get(id);
		if (!row) return null;
		return {
			id: row.id,
			sourceId: row.source_id,
			sourceRoot: row.source_root,
			pathKey: row.path_key,
			relativePath: row.relative_path,
			fileName: row.file_name,
			sizeBytes: row.size_bytes,
			mtimeMs: row.mtime_ms,
			title: row.title,
			artistText: row.artist_text,
			album: row.album,
			albumId: row.album_id,
			durationMs: row.duration_ms,
			cover: row.cover_blob === null ? null : Buffer.from(row.cover_blob),
			coverMime: row.cover_mime,
			lyricsJson: row.lyrics_json,
			status: row.status,
			errorMessage: row.error_message
		};
	}
	/** Deletes rows by canonical file key; the files themselves are already gone. */
	deleteTracksByPathKeys(pathKeys) {
		const keys = [...new Set(pathKeys.filter(Boolean))];
		if (!keys.length) return 0;
		return transaction(this.db, () => {
			let removed = 0;
			for (let offset = 0; offset < keys.length; offset += 500) {
				const chunk = keys.slice(offset, offset + 500);
				const placeholders = chunk.map(() => "?").join(", ");
				const result = this.db.prepare(`DELETE FROM tracks WHERE path_key IN (${placeholders})`).run(...chunk);
				removed += Number(result.changes);
			}
			return removed;
		});
	}
	markMissing(sourceId, seenPathKeys) {
		return transaction(this.db, () => {
			const rows = this.db.prepare("SELECT id, path_key FROM tracks WHERE source_id = ? AND status != 'missing'").all(sourceId);
			const now = Date.now();
			const update = this.db.prepare("UPDATE tracks SET status = 'missing', updated_at = ? WHERE id = ?");
			let count = 0;
			for (const row of rows) {
				if (seenPathKeys.has(row.path_key)) continue;
				update.run(now, row.id);
				count += 1;
			}
			return count;
		});
	}
	getSettings() {
		const row = this.db.prepare("SELECT volume, fade_enabled, unmute_volume FROM settings WHERE id = 1").get();
		return {
			volume: row.volume,
			fadeEnabled: row.fade_enabled === 1,
			unmuteVolume: row.unmute_volume
		};
	}
	updateSettings(patch) {
		const current = this.getSettings();
		const volume = patch.volume ?? current.volume;
		const fadeEnabled = patch.fadeEnabled ?? current.fadeEnabled;
		const unmuteVolume = patch.unmuteVolume ?? (volume > 0 ? volume : current.unmuteVolume);
		this.db.prepare("UPDATE settings SET volume = ?, fade_enabled = ?, unmute_volume = ?, updated_at = ? WHERE id = 1").run(volume, fadeEnabled ? 1 : 0, unmuteVolume, Date.now());
		return {
			volume,
			fadeEnabled,
			unmuteVolume
		};
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/id3v1/ID3v1Parser.js
var import_src = /* @__PURE__ */ __toESM(require_src(), 1);
var debug$3 = (0, import_src.default)("music-metadata:parser:ID3v1");
/**
* ID3v1 Genre mappings
* Ref: https://de.wikipedia.org/wiki/Liste_der_ID3v1-Genres
*/
var Genres = [
	"Blues",
	"Classic Rock",
	"Country",
	"Dance",
	"Disco",
	"Funk",
	"Grunge",
	"Hip-Hop",
	"Jazz",
	"Metal",
	"New Age",
	"Oldies",
	"Other",
	"Pop",
	"R&B",
	"Rap",
	"Reggae",
	"Rock",
	"Techno",
	"Industrial",
	"Alternative",
	"Ska",
	"Death Metal",
	"Pranks",
	"Soundtrack",
	"Euro-Techno",
	"Ambient",
	"Trip-Hop",
	"Vocal",
	"Jazz+Funk",
	"Fusion",
	"Trance",
	"Classical",
	"Instrumental",
	"Acid",
	"House",
	"Game",
	"Sound Clip",
	"Gospel",
	"Noise",
	"Alt. Rock",
	"Bass",
	"Soul",
	"Punk",
	"Space",
	"Meditative",
	"Instrumental Pop",
	"Instrumental Rock",
	"Ethnic",
	"Gothic",
	"Darkwave",
	"Techno-Industrial",
	"Electronic",
	"Pop-Folk",
	"Eurodance",
	"Dream",
	"Southern Rock",
	"Comedy",
	"Cult",
	"Gangsta Rap",
	"Top 40",
	"Christian Rap",
	"Pop/Funk",
	"Jungle",
	"Native American",
	"Cabaret",
	"New Wave",
	"Psychedelic",
	"Rave",
	"Showtunes",
	"Trailer",
	"Lo-Fi",
	"Tribal",
	"Acid Punk",
	"Acid Jazz",
	"Polka",
	"Retro",
	"Musical",
	"Rock & Roll",
	"Hard Rock",
	"Folk",
	"Folk/Rock",
	"National Folk",
	"Swing",
	"Fast-Fusion",
	"Bebob",
	"Latin",
	"Revival",
	"Celtic",
	"Bluegrass",
	"Avantgarde",
	"Gothic Rock",
	"Progressive Rock",
	"Psychedelic Rock",
	"Symphonic Rock",
	"Slow Rock",
	"Big Band",
	"Chorus",
	"Easy Listening",
	"Acoustic",
	"Humour",
	"Speech",
	"Chanson",
	"Opera",
	"Chamber Music",
	"Sonata",
	"Symphony",
	"Booty Bass",
	"Primus",
	"Porn Groove",
	"Satire",
	"Slow Jam",
	"Club",
	"Tango",
	"Samba",
	"Folklore",
	"Ballad",
	"Power Ballad",
	"Rhythmic Soul",
	"Freestyle",
	"Duet",
	"Punk Rock",
	"Drum Solo",
	"A Cappella",
	"Euro-House",
	"Dance Hall",
	"Goa",
	"Drum & Bass",
	"Club-House",
	"Hardcore",
	"Terror",
	"Indie",
	"BritPop",
	"Negerpunk",
	"Polsk Punk",
	"Beat",
	"Christian Gangsta Rap",
	"Heavy Metal",
	"Black Metal",
	"Crossover",
	"Contemporary Christian",
	"Christian Rock",
	"Merengue",
	"Salsa",
	"Thrash Metal",
	"Anime",
	"JPop",
	"Synthpop",
	"Abstract",
	"Art Rock",
	"Baroque",
	"Bhangra",
	"Big Beat",
	"Breakbeat",
	"Chillout",
	"Downtempo",
	"Dub",
	"EBM",
	"Eclectic",
	"Electro",
	"Electroclash",
	"Emo",
	"Experimental",
	"Garage",
	"Global",
	"IDM",
	"Illbient",
	"Industro-Goth",
	"Jam Band",
	"Krautrock",
	"Leftfield",
	"Lounge",
	"Math Rock",
	"New Romantic",
	"Nu-Breakz",
	"Post-Punk",
	"Post-Rock",
	"Psytrance",
	"Shoegaze",
	"Space Rock",
	"Trop Rock",
	"World Music",
	"Neoclassical",
	"Audiobook",
	"Audio Theatre",
	"Neue Deutsche Welle",
	"Podcast",
	"Indie Rock",
	"G-Funk",
	"Dubstep",
	"Garage Rock",
	"Psybient"
];
/**
* Spec: http://id3.org/ID3v1
* Wiki: https://en.wikipedia.org/wiki/ID3
*/
var Iid3v1Token = {
	len: 128,
	/**
	* @param buf Buffer possibly holding the 128-byte ID3v1/1.1 metadata header
	* @param off Offset in buffer in bytes
	* @returns ID3v1/1.1 header if the first 3 bytes equal 'TAG', otherwise null is returned
	*/
	get: (buf, off) => {
		const header = new Id3v1StringType(3).get(buf, off);
		if (header !== "TAG") return null;
		const zeroByte = UINT8.get(buf, off + 125);
		const track = UINT8.get(buf, off + 126);
		const hasTrack = zeroByte === 0 && track !== 0;
		return {
			header,
			title: new Id3v1StringType(30).get(buf, off + 3),
			artist: new Id3v1StringType(30).get(buf, off + 33),
			album: new Id3v1StringType(30).get(buf, off + 63),
			year: new Id3v1StringType(4).get(buf, off + 93),
			comment: new Id3v1StringType(hasTrack ? 28 : 30).get(buf, off + 97),
			track: hasTrack ? track : void 0,
			genre: UINT8.get(buf, off + 127)
		};
	}
};
var Id3v1StringType = class {
	len;
	stringType;
	constructor(len) {
		this.len = len;
		this.stringType = new StringType(len, "latin1");
	}
	get(buf, off) {
		let value = this.stringType.get(buf, off);
		value = trimRightNull(value);
		value = value.trim();
		return value.length > 0 ? value : void 0;
	}
};
var ID3v1Parser = class ID3v1Parser extends BasicParser {
	apeHeader;
	constructor(metadata, tokenizer, options) {
		super(metadata, tokenizer, options);
		this.apeHeader = options.apeHeader;
	}
	static getGenre(genreIndex) {
		if (genreIndex < Genres.length) return Genres[genreIndex];
	}
	async parse() {
		if (!this.tokenizer.fileInfo.size) {
			debug$3("Skip checking for ID3v1 because the file-size is unknown");
			return;
		}
		if (this.apeHeader && isRandomAccessTokenizer(this.tokenizer) && (this.tokenizer.position <= this.apeHeader.offset || !this.metadata.native.APEv2)) {
			this.tokenizer.setPosition(this.apeHeader.offset);
			await new APEv2Parser(this.metadata, this.tokenizer, this.options).parseTags(this.apeHeader.footer);
		}
		const offset = this.tokenizer.fileInfo.size - Iid3v1Token.len;
		if (this.tokenizer.position > offset) {
			debug$3("Already consumed the last 128 bytes");
			return;
		}
		const header = await this.tokenizer.readToken(Iid3v1Token, offset);
		if (header) {
			debug$3("ID3v1 header found at: pos=%s", this.tokenizer.fileInfo.size - Iid3v1Token.len);
			for (const id of [
				"title",
				"artist",
				"album",
				"comment",
				"track",
				"year"
			]) if (header[id] && header[id] !== "") await this.addTag(id, header[id]);
			const genre = ID3v1Parser.getGenre(header.genre ?? 255);
			if (genre) await this.addTag("genre", genre);
		} else debug$3("ID3v1 header not found at: pos=%s", this.tokenizer.fileInfo.size - Iid3v1Token.len);
	}
	async addTag(id, value) {
		await this.metadata.addTag("ID3v1", id, value);
	}
};
async function hasID3v1Header(tokenizer) {
	if (tokenizer.fileInfo.size >= 128) {
		const tag = /* @__PURE__ */ new Uint8Array(3);
		const position = tokenizer.position;
		await tokenizer.readBuffer(tag, { position: tokenizer.fileInfo.size - 128 });
		tokenizer.setPosition(position);
		return textDecode(tag, "latin1") === "TAG";
	}
	return false;
}
async function getLyricsHeaderLength(tokenizer) {
	const fileSize = tokenizer.fileInfo.size;
	if (fileSize >= 143) {
		const buf = /* @__PURE__ */ new Uint8Array(15);
		const position = tokenizer.position;
		await tokenizer.readBuffer(buf, { position: fileSize - 143 });
		tokenizer.setPosition(position);
		const txt = textDecode(buf, "latin1");
		if (txt.substring(6) === "LYRICS200") return Number.parseInt(txt.substring(0, 6), 10) + 15;
	}
	return 0;
}
// node_modules/.pnpm/content-type@3.1.1/node_modules/content-type/dist/index.js
/*!
* content-type
* Copyright(c) 2015 Douglas Christopher Wilson
* MIT Licensed
*/
var SP = 32;
var HTAB = 9;
var SEMI = 59;
var EQ = 61;
var DQUOTE = 34;
var BSLASH = 92;
var COMMA = 44;
var LOWER_CASE = 1;
var OWS = 2;
var SEMI_FLAG = 4;
var COMMA_FLAG = 8;
var TOKEN_FLAG = 16;
var NON_ASCII = 65280;
var CASE_FLAGS = 65281;
/**
* Character flags used to normalize HTTP field values while scanning.
* Out-of-range reads intentionally coerce to zero in bitwise expressions.
*/
var CHAR_MAP = /* @__PURE__ */ new Uint8Array(256);
CHAR_MAP[HTAB] |= OWS;
CHAR_MAP[SP] |= OWS;
CHAR_MAP[SEMI] |= SEMI_FLAG;
CHAR_MAP[COMMA] |= COMMA_FLAG;
for (let code = 128; code <= 255; code++) CHAR_MAP[code] |= LOWER_CASE;
for (const char of "!#$%&'*+-.^_`|~") CHAR_MAP[char.charCodeAt(0)] |= TOKEN_FLAG;
for (let code = 48; code <= 57; code++) CHAR_MAP[code] |= TOKEN_FLAG;
for (let code = 65; code <= 90; code++) CHAR_MAP[code] |= 17;
for (let code = 97; code <= 122; code++) CHAR_MAP[code] |= TOKEN_FLAG;
/**
* Null object perf optimization. Faster than `Object.create(null)` and `{ __proto__: null }`.
*/
var NullObject = /* @__PURE__ */ (() => {
	const C = function() {};
	C.prototype = Object.create(null);
	return C;
})();
/**
* Parse a `Content-Type` header.
*/
function parse$1(header, options) {
	const stopFlags = SEMI_FLAG | (options?.comma === true ? COMMA_FLAG : 0);
	const len = header.length;
	let valueStart = options?.start ?? 0;
	while ((CHAR_MAP[header.charCodeAt(valueStart)] & OWS) !== 0) valueStart++;
	let index = valueStart;
	let typeFlags = 0;
	let whitespace = -1;
	let stop = options?.parameters === false ? COMMA_FLAG : 0;
	while (index < len) {
		const code = header.charCodeAt(index);
		const flags = CHAR_MAP[code];
		if ((flags & stopFlags) !== 0) {
			stop |= flags & COMMA_FLAG;
			break;
		}
		if ((flags & OWS) !== 0) {
			if (whitespace === -1) whitespace = index;
		} else whitespace = -1;
		typeFlags |= code & NON_ASCII | flags;
		index++;
	}
	const valueEnd = whitespace === -1 ? index : whitespace;
	const value = header.slice(valueStart, valueEnd);
	const type = (typeFlags & CASE_FLAGS) === 0 ? value : value.toLowerCase();
	if (index === len || stop !== 0) return {
		type,
		index,
		parameters: new NullObject()
	};
	return parseParameters(header, type, index, len, stopFlags);
}
/**
* Parses the parameters of a `Content-Type` header starting at the given index.
*/
function parseParameters(header, type, index, len, stopFlags) {
	const parameters = new NullObject();
	parameter: while (index < len) {
		index++;
		while ((CHAR_MAP[header.charCodeAt(index)] & OWS) !== 0) index++;
		const keyStart = index;
		let keyFlags = 0;
		let keyWhitespace = -1;
		while (index < len) {
			const code = header.charCodeAt(index);
			const flags = CHAR_MAP[code];
			if ((flags & stopFlags) !== 0) {
				if ((flags & COMMA_FLAG) !== 0) break parameter;
				continue parameter;
			}
			if (code === EQ) {
				const keyEnd = keyWhitespace === -1 ? index : keyWhitespace;
				const value = header.slice(keyStart, keyEnd);
				const key = (keyFlags & CASE_FLAGS) === 0 ? value : value.toLowerCase();
				index++;
				while ((CHAR_MAP[header.charCodeAt(index)] & OWS) !== 0) index++;
				if (index < len && header.charCodeAt(index) === DQUOTE) {
					const quotedStart = ++index;
					let escaped = false;
					while (index < len) {
						const code = header.charCodeAt(index);
						if (code === DQUOTE) {
							if (parameters[key] === void 0) parameters[key] = escaped ? unescapeQuotedPairs(header, quotedStart, index) : header.slice(quotedStart, index);
							index++;
							let stop = 0;
							while (index < len) {
								const flags = CHAR_MAP[header.charCodeAt(index)];
								if ((flags & stopFlags) !== 0) {
									stop = flags & COMMA_FLAG;
									break;
								}
								index++;
							}
							if (stop !== 0) break parameter;
							continue parameter;
						}
						if (code === BSLASH && index + 1 < len) {
							escaped = true;
							index += 2;
							continue;
						}
						index++;
					}
					continue parameter;
				}
				const valueStart = index;
				let stop = 0;
				let valueWhitespace = -1;
				while (index < len) {
					const flags = CHAR_MAP[header.charCodeAt(index)];
					if ((flags & stopFlags) !== 0) {
						stop = flags & COMMA_FLAG;
						break;
					}
					if ((flags & OWS) !== 0) {
						if (valueWhitespace === -1) valueWhitespace = index;
					} else valueWhitespace = -1;
					index++;
				}
				if (parameters[key] === void 0) {
					const valueEnd = valueWhitespace === -1 ? index : valueWhitespace;
					parameters[key] = header.slice(valueStart, valueEnd);
				}
				if (stop !== 0) break parameter;
				continue parameter;
			}
			if ((flags & OWS) !== 0) {
				if (keyWhitespace === -1) keyWhitespace = index;
			} else keyWhitespace = -1;
			keyFlags |= code & NON_ASCII | flags;
			index++;
		}
	}
	return {
		type,
		index,
		parameters
	};
}
/**
* Remove backslashes from quoted pairs in a known-terminated quoted string body.
*/
function unescapeQuotedPairs(str, start, end) {
	let result = "";
	for (let index = start; index < end; index++) if (str.charCodeAt(index) === BSLASH) {
		result += str.slice(start, index);
		start = ++index;
	}
	return result + str.slice(start, end);
}
// node_modules/.pnpm/media-typer@2.0.0/node_modules/media-typer/dist/index.js
var typeRegExp = /^[A-Za-z0-9][A-Za-z0-9!#$&^_-]{0,126}\/[A-Za-z0-9][A-Za-z0-9!#$&^_.+-]{0,126}$/;
/**
* Parse media type to object.
*/
function parse(str) {
	if (!typeRegExp.test(str)) throw new TypeError(`Invalid media type: ${str}`);
	const slashIndex = str.indexOf("/");
	const type = str.slice(0, slashIndex).toLowerCase();
	let subtype = str.slice(slashIndex + 1).toLowerCase();
	let suffix;
	const index = subtype.lastIndexOf("+");
	if (index !== -1) {
		suffix = subtype.slice(index + 1);
		subtype = subtype.slice(0, index);
	}
	return {
		type,
		subtype,
		suffix
	};
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/aiff/AiffLoader.js
var aiffParserLoader = {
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
		return (await import("./AiffParser-CoNfKLY0.js")).AIFFParser;
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/apev2/Apev2Loader.js
var apeParserLoader = {
	parserType: "apev2",
	extensions: [".ape"],
	mimeTypes: ["audio/ape", "audio/monkeys-audio"],
	async load() {
		return (await import("./APEv2Parser-CQ8T0cdR.js").then((n) => n.n)).APEv2Parser;
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/asf/AsfLoader.js
var asfParserLoader = {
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
		return (await import("./AsfParser-q29U2kc3.js")).AsfParser;
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/caf/CafLoader.js
var cafParserLoader = {
	parserType: "caf",
	extensions: [".caf", ".caff"],
	mimeTypes: ["audio/caf", "application/caf"],
	async load() {
		return (await import("./CafParser-CYq2nn9w.js")).CafParser;
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/common/MediaFileType.js
/** Keep stream lookahead bounded, including when an ID3 tag precedes the container. */
var mediaTypeProbeLength = 4100;
function matches(data, signature, offset = 0) {
	if (offset + signature.length > data.length) return false;
	for (let index = 0; index < signature.length; ++index) {
		const byte = typeof signature === "string" ? signature.charCodeAt(index) : signature[index];
		if (data[offset + index] !== byte) return false;
	}
	return true;
}
/** Includes the header and optional v2.4 footer; never trusts non-synchsafe sizes. */
function getId3v2HeaderLength(data) {
	if (!matches(data, "ID3") || data.length < 10 || data[3] < 2 || data[3] > 4) return;
	if ((data[6] | data[7] | data[8] | data[9]) & 128) return;
	return 10 + (data[6] * 2097152 + data[7] * 16384 + data[8] * 128 + data[9]) + (data[3] === 4 && (data[5] & 16) !== 0 ? 10 : 0);
}
/** Inspect existing bytes only: no payload copies, decompression, or size-driven allocations. */
function detectImageType(data) {
	if (matches(data, [
		255,
		216,
		255
	])) return "image/jpeg";
	if (matches(data, [
		137,
		80,
		78,
		71,
		13,
		10,
		26,
		10
	])) return "image/png";
	if (matches(data, "GIF87a") || matches(data, "GIF89a")) return "image/gif";
	if (matches(data, "RIFF") && matches(data, "WEBP", 8)) return "image/webp";
	if (matches(data, "BM")) return "image/bmp";
	if (matches(data, [
		73,
		73,
		42,
		0
	]) || matches(data, [
		77,
		77,
		0,
		42
	])) return "image/tiff";
	if (matches(data, "ftyp", 4)) {
		if (matches(data, "avif", 8) || matches(data, "avis", 8)) return "image/avif";
		const boxSize = data[0] * 16777216 + data[1] * 65536 + data[2] * 256 + data[3];
		const end = Math.min(boxSize, data.length);
		for (let offset = 16; offset + 4 <= end; offset += 4) if (matches(data, "avif", offset) || matches(data, "avis", offset)) return "image/avif";
	}
}
/** Detect parser families rather than codecs; the selected parser validates the complete container. */
function detectMediaType(data) {
	let hasId3 = false;
	while (matches(data, "ID3")) {
		hasId3 = true;
		const length = getId3v2HeaderLength(data);
		if (length === void 0 || length >= data.length) return "mpeg";
		data = data.subarray(length);
	}
	if (detectImageType(data)) return;
	if (matches(data, "fLaC")) return "flac";
	if (matches(data, "OggS")) return "ogg";
	if (matches(data, "RIFF") && matches(data, "WAVE", 8)) return "riff";
	if (matches(data, "FORM") && (matches(data, "AIFF", 8) || matches(data, "AIFC", 8))) return "aiff";
	if (matches(data, "MAC ")) return "apev2";
	if (matches(data, "wvpk")) return "wavpack";
	if (matches(data, "MPCK") || matches(data, "MP+")) return "musepack";
	if (matches(data, "DSD ")) return "dsf";
	if (matches(data, "FRM8") && matches(data, "DSD ", 12)) return "dsdiff";
	if (matches(data, "caff")) return "caf";
	if (matches(data, [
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
	if (matches(data, [
		26,
		69,
		223,
		163
	])) return "matroska";
	if (data.length >= 12 && matches(data, "ftyp", 4)) {
		if ([
			"heic",
			"heix",
			"hevc",
			"hevx",
			"mif1",
			"msf1"
		].some((brand) => matches(data, brand, 8))) return;
		return "mp4";
	}
	if (data.length >= 8 && [
		"moov",
		"mdat",
		"wide",
		"free",
		"skip"
	].some((atom) => matches(data, atom, 4))) return "mp4";
	for (let offset = 0; offset <= 10 && offset + 4 <= data.length; ++offset) {
		if (data[offset] !== 255) continue;
		const second = data[offset + 1];
		const third = data[offset + 2];
		if ((second & 246) === 240 && (third & 60) < 52) return "adts";
		if ((second & 224) === 224 && (second & 24) !== 8 && (second & 6) !== 0 && (third & 240) !== 240 && (third & 12) !== 12) return "mpeg";
	}
	if (hasId3) return "mpeg";
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/tokens/id3v2.js
/**
* The picture type according to the ID3v2 APIC frame.
* Ref: https://id3.org/id3v2.3.0#Attached_picture
*/
var AttachedPictureType = {
	0: "Other",
	1: "32x32 pixels 'file icon' (PNG only)",
	2: "Other file icon",
	3: "Cover (front)",
	4: "Cover (back)",
	5: "Leaflet page",
	6: "Media (e.g. label side of CD)",
	7: "Lead artist/lead performer/soloist",
	8: "Artist/performer",
	9: "Conductor",
	10: "Band/Orchestra",
	11: "Composer",
	12: "Lyricist/text writer",
	13: "Recording Location",
	14: "During recording",
	15: "During performance",
	16: "Movie/video screen capture",
	17: "A bright coloured fish",
	18: "Illustration",
	19: "Band/artist logotype",
	20: "Publisher/Studio logotype"
};
var attachedPictureTypes = AttachedPictureType;
function attachedPictureType(typeId) {
	return attachedPictureTypes[typeId];
}
function ensureAvailable(buffer, offset, length) {
	if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(length) || offset < 0 || length < 0 || offset + length > buffer.length) throw new RangeError(`Cannot read ${length} byte(s) at offset ${offset} from a ${buffer.length}-byte buffer`);
}
/**
* 28-bit (representing up to 256 MB) integer, with the most significant bit of
* each byte cleared to avoid false sync signals: 4 * %0xxxxxxx
*/
var UINT32SYNCSAFE = {
	len: 4,
	get(buffer, offset) {
		ensureAvailable(buffer, offset, UINT32SYNCSAFE.len);
		return buffer[offset + 3] & 127 | buffer[offset + 2] << 7 | buffer[offset + 1] << 14 | buffer[offset] << 21;
	},
	put(buffer, offset, value) {
		ensureAvailable(buffer, offset, UINT32SYNCSAFE.len);
		if (!Number.isSafeInteger(value) || value < 0 || value > 268435455) throw new RangeError(`Sync-safe integer must be between 0 and 268435455, got ${value}`);
		buffer[offset] = value >>> 21 & 127;
		buffer[offset + 1] = value >>> 14 & 127;
		buffer[offset + 2] = value >>> 7 & 127;
		buffer[offset + 3] = value & 127;
		return offset + UINT32SYNCSAFE.len;
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/id3v2/ID3v2Token.js
/**
* https://id3.org/id3v2.3.0#Synchronised_lyrics.2Ftext
*/
var LyricsContentType = {
	other: 0,
	lyrics: 1,
	text: 2,
	movement_part: 3,
	events: 4,
	chord: 5,
	trivia_pop: 6
};
var TimestampFormat = {
	notSynchronized: 0,
	mpegFrameNumber: 1,
	milliseconds: 2
};
/**
* ID3v2 header
* Ref: http://id3.org/id3v2.3.0#ID3v2_header
* ToDo
*/
var ID3v2Header = {
	len: 10,
	get: (buf, off) => {
		return {
			fileIdentifier: new StringType(3, "ascii").get(buf, off),
			version: {
				major: INT8.get(buf, off + 3),
				revision: INT8.get(buf, off + 4)
			},
			flags: {
				unsynchronisation: getBit(buf, off + 5, 7),
				isExtendedHeader: getBit(buf, off + 5, 6),
				expIndicator: getBit(buf, off + 5, 5),
				footer: getBit(buf, off + 5, 4)
			},
			size: UINT32SYNCSAFE.get(buf, off + 6)
		};
	}
};
var TextEncodingToken = {
	len: 1,
	get: (uint8Array, off) => {
		switch (uint8Array[off]) {
			case 0: return { encoding: "latin1" };
			case 1: return {
				encoding: "utf-16le",
				bom: true
			};
			case 2: return {
				encoding: "utf-16be",
				bom: false
			};
			case 3: return {
				encoding: "utf8",
				bom: false
			};
			default: return {
				encoding: "utf8",
				bom: false
			};
		}
	}
};
/**
* Used to read first portion of `SYLT` frame
*/
var TextHeader = {
	len: 4,
	get: (uint8Array, off) => {
		return {
			encoding: TextEncodingToken.get(uint8Array, off),
			language: new StringType(3, "latin1").get(uint8Array, off + 1)
		};
	}
};
/**
* Used to read first portion of `SYLT` frame
*/
var SyncTextHeader = {
	len: 6,
	get: (uint8Array, off) => {
		const text = TextHeader.get(uint8Array, off);
		return {
			encoding: text.encoding,
			language: text.language,
			timeStampFormat: UINT8.get(uint8Array, off + 4),
			contentType: UINT8.get(uint8Array, off + 5)
		};
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/type.js
/** Container-independent track types. Existing Matroska values are preserved. */
var TrackType = {
	video: 1,
	audio: 2,
	complex: 3,
	logo: 4,
	subtitle: 17,
	button: 18,
	control: 32,
	/** Timed metadata (library extension to the Matroska track types). */
	metadata: 33
};
var TrackTypeValueToKeyMap = {
	[TrackType.video]: "video",
	[TrackType.audio]: "audio",
	[TrackType.complex]: "complex",
	[TrackType.logo]: "logo",
	[TrackType.subtitle]: "subtitle",
	[TrackType.button]: "button",
	[TrackType.control]: "control",
	[TrackType.metadata]: "metadata"
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/lrc/LyricsParser.js
var TIMESTAMP_REGEX = /\[(\d{2}):(\d{2})\.(\d{2,3})]/;
var LyricsContentError = class extends makeUnexpectedFileContentError("lyrics") {};
function parseLyrics(input, maxLines = defaultMaxMetadataEntries) {
	if (TIMESTAMP_REGEX.test(input)) return parseLrc(input, maxLines);
	return toUnsyncedLyrics(input);
}
/**
* Complete a reader-produced lyrics value with the fields required by
* `ILyricsTag`. ID3 USLT/ULT values are plain comments before this step.
*/
function normalizeLyricsTag(lyrics) {
	return {
		...lyrics,
		contentType: lyrics.contentType ?? LyricsContentType.lyrics,
		timeStampFormat: lyrics.timeStampFormat ?? TimestampFormat.notSynchronized,
		syncText: lyrics.syncText ?? []
	};
}
function toUnsyncedLyrics(lyrics) {
	return {
		contentType: LyricsContentType.lyrics,
		timeStampFormat: TimestampFormat.notSynchronized,
		text: lyrics.trim(),
		syncText: []
	};
}
/**
* Parse LRC (Lyrics) formatted text
* Ref: https://en.wikipedia.org/wiki/LRC_(file_format)
* @param lrcString
*/
function parseLrc(lrcString, maxLines = defaultMaxMetadataEntries) {
	let lineCount = 1;
	for (let offset = lrcString.indexOf("\n"); offset >= 0; offset = lrcString.indexOf("\n", offset + 1)) ++lineCount;
	if (lineCount > maxLines) throw new LyricsContentError(`Line count ${lineCount} exceeds entry limit ${maxLines}`);
	const lines = lrcString.split("\n");
	const syncText = [];
	for (const line of lines) {
		const match = line.match(TIMESTAMP_REGEX);
		if (match) {
			const minutes = Number.parseInt(match[1], 10);
			const seconds = Number.parseInt(match[2], 10);
			const ms = match[3].length === 3 ? Number.parseInt(match[3], 10) : Number.parseInt(match[3], 10) * 10;
			const timestamp = (minutes * 60 + seconds) * 1e3 + ms;
			const text = line.replace(TIMESTAMP_REGEX, "").trim();
			syncText.push({
				timestamp,
				text
			});
		}
	}
	return {
		contentType: LyricsContentType.lyrics,
		timeStampFormat: TimestampFormat.milliseconds,
		text: syncText.map((line) => line.text).join("\n"),
		syncText
	};
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/common/GenericTagMapper.js
var CommonTagMapper = class {
	static maxRatingScore = 1;
	static toIntOrNull(str) {
		const cleaned = Number.parseInt(str, 10);
		return Number.isNaN(cleaned) ? null : cleaned;
	}
	static normalizeTrack(origVal) {
		const split = origVal.toString().split("/", 2);
		return {
			no: Number.parseInt(split[0], 10) || null,
			of: Number.parseInt(split[1], 10) || null
		};
	}
	tagTypes;
	tagMap;
	constructor(tagTypes, tagMap) {
		this.tagTypes = tagTypes;
		this.tagMap = tagMap;
	}
	/**
	* Process and set common tags
	* write common tags to
	* @param tag Native tag
	* @param warnings Register warnings
	* @return common name
	*/
	mapGenericTag(tag, warnings) {
		tag = {
			id: tag.id,
			value: tag.value
		};
		this.postMap(tag, warnings);
		const id = this.getCommonName(tag.id);
		return id ? {
			id,
			value: tag.value
		} : null;
	}
	/**
	* Convert native tag key to common tag key
	* @param tag Native header tag
	* @return common tag name (alias)
	*/
	getCommonName(tag) {
		return Object.hasOwn(this.tagMap, tag) ? this.tagMap[tag] : void 0;
	}
	/**
	* Handle post mapping exceptions / correction
	* @param tag Tag e.g. {"©alb", "Buena Vista Social Club")
	* @param warnings Used to register warnings
	*/
	postMap(_tag, _warnings) {}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/aiff/AiffTagMap.js
/**
* ID3v1 tag mappings
*/
var tagMap = {
	NAME: "title",
	AUTH: "artist",
	"(c) ": "copyright",
	ANNO: "comments"
};
var AiffTagMapper = class extends CommonTagMapper {
	constructor() {
		super(["AIFF"], tagMap);
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/common/CaseInsensitiveTagMap.js
var CaseInsensitiveTagMap = class extends CommonTagMapper {
	constructor(tagTypes, tagMap) {
		const upperCaseMap = {};
		for (const [tag, commonName] of Object.entries(tagMap)) upperCaseMap[tag.toUpperCase()] = commonName;
		super(tagTypes, upperCaseMap);
	}
	/**
	* @tag  Native header tag
	* @return common tag name (alias)
	*/
	getCommonName(tag) {
		return super.getCommonName(tag.toUpperCase());
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/apev2/APEv2TagMapper.js
/**
* APEv2 tag mappings
*/
var apev2TagMap = {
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
};
var APEv2TagMapper = class extends CaseInsensitiveTagMap {
	constructor() {
		super(["APEv2"], apev2TagMap);
	}
	postMap(tag) {
		const key = tag.id.toUpperCase();
		if ((key === "COVER ART (FRONT)" || key === "COVER ART (BACK)") && typeof tag.value === "object" && tag.value !== null) tag.value.type = key === "COVER ART (FRONT)" ? "Cover (front)" : "Cover (back)";
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/asf/AsfTagMapper.js
/**
* ASF Metadata tag mappings.
* See http://msdn.microsoft.com/en-us/library/ms867702.aspx
*/
var asfTagMap = {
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
};
var AsfTagMapper = class AsfTagMapper extends CommonTagMapper {
	static toRating(rating) {
		const value = typeof rating === "number" ? rating : Number.parseFloat(rating);
		if (!Number.isFinite(value) || value <= 0) return { rating: void 0 };
		return { rating: value / 99 };
	}
	constructor() {
		super(["asf"], asfTagMap);
	}
	postMap(tag, warnings) {
		if (/^replayGain(Track|Album)(Gain|Peak)$/.test(this.getCommonName(tag.id) ?? "")) {
			const value = typeof tag.value === "string" ? tag.value.trim().match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*(dB)?$/i) : null;
			const normalized = value ? `${value[1]}${value[2] ? " dB" : ""}` : void 0;
			const ratio = normalized ? toRatio(normalized) : void 0;
			if (!ratio || !Number.isFinite(ratio.ratio) || Number.isNaN(ratio.dB)) {
				warnings.addWarning(`Invalid ASF ReplayGain value for ${tag.id}`);
				tag.id = "";
			} else tag.value = normalized;
		}
		if (tag.id === "WM/Lyrics_Synchronised" && typeof tag.value !== "string") {
			warnings.addWarning("Unsupported binary ASF synchronized lyrics");
			tag.id = "";
		}
		switch (tag.id) {
			case "POPULARIMETER": {
				const [email, rating] = tag.value.split("|", 2);
				const value = Number(rating);
				const valid = /^\d+$/.test(rating) && Number.isInteger(value) && value >= 0 && value <= 255;
				if (!valid) warnings.addWarning(`Invalid ASF POPULARIMETER rating: ${rating}`);
				tag.value = {
					source: email,
					rating: valid && value > 0 ? (value - 1) / 254 * CommonTagMapper.maxRatingScore : void 0
				};
				break;
			}
			case "WM/SharedUserRating": {
				const keys = tag.id.split(":", 2);
				tag.value = AsfTagMapper.toRating(tag.value);
				tag.id = keys[0];
				break;
			}
		}
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/caf/CafTagMap.js
var infoTagMap = {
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
};
var commaSeparatedKeys = /* @__PURE__ */ new Set([
	"artist",
	"composer",
	"lyricist",
	"genre"
]);
var CafTagMapper = class extends CommonTagMapper {
	constructor() {
		super(["CAF"], infoTagMap);
	}
	mapGenericTag(tag, warnings) {
		if (commaSeparatedKeys.has(tag.id) && typeof tag.value === "string") tag = {
			id: tag.id,
			value: tag.value.split(",").map((value) => value.trim()).filter((value) => value.length > 0)
		};
		return super.mapGenericTag(tag, warnings);
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/id3v1/ID3v1TagMap.js
/**
* ID3v1 tag mappings
*/
var id3v1TagMap = {
	title: "title",
	artist: "artist",
	album: "album",
	year: "year",
	comment: "comments",
	track: "trackNumber",
	genre: "genres"
};
var ID3v1TagMapper = class extends CommonTagMapper {
	constructor() {
		super(["ID3v1"], id3v1TagMap);
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/id3v2/ID3v22TagMapper.js
/**
* ID3v2.2 tag mappings
*/
var id3v22TagMap = {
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
};
var ID3v22TagMapper = class extends CaseInsensitiveTagMap {
	constructor() {
		super(["ID3v2.2"], id3v22TagMap);
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/id3v2/ID3v24TagMapper.js
/**
* ID3v2.3/ID3v2.4 tag mappings
*/
var id3v24TagMap = {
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
	/**
	* Original release year
	*/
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
	/**
	* Release country as documented: https://picard.musicbrainz.org/docs/mappings/#cite_note-0
	*/
	"TXXX:MusicBrainz Album Release Country": "releaseCountry",
	/**
	* Release country as implemented // ToDo: report
	*/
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
};
var ID3v24TagMapper = class ID3v24TagMapper extends CaseInsensitiveTagMap {
	static toRating(popm) {
		return {
			source: popm.email,
			rating: popm.rating > 0 ? (popm.rating - 1) / 254 * CommonTagMapper.maxRatingScore : void 0
		};
	}
	constructor() {
		super(["ID3v2.3", "ID3v2.4"], id3v24TagMap);
	}
	/**
	* Handle post mapping exceptions / correction
	* @param tag to post map
	* @param warnings Wil be used to register (collect) warnings
	*/
	postMap(tag, warnings) {
		switch (tag.id) {
			case "UFID":
				{
					const idTag = tag.value;
					if (idTag.owner_identifier === "http://musicbrainz.org") {
						tag.id += `:${idTag.owner_identifier}`;
						tag.value = decodeString(idTag.identifier, "latin1");
					}
				}
				break;
			case "PRIV":
				{
					const customTag = tag.value;
					switch (customTag.owner_identifier) {
						case "AverageLevel":
						case "PeakValue":
						case "PeakLevel":
							tag.id += `:${customTag.owner_identifier}`;
							tag.value = customTag.data.length === 4 ? UINT32_LE.get(customTag.data, 0) : null;
							if (tag.value === null) warnings.addWarning(`Failed to parse PRIV:${customTag.owner_identifier}`);
							break;
						default: warnings.addWarning(`Unknown PRIV owner-identifier: ${customTag.owner_identifier.slice(0, 128)}`);
					}
				}
				break;
			case "POPM": tag.value = ID3v24TagMapper.toRating(tag.value);
		}
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/matroska/MatroskaTagMapper.js
/**
* EBML Tag map
*/
var ebmlTagMap = {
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
};
var MatroskaTagMapper = class extends CaseInsensitiveTagMap {
	constructor() {
		super(["matroska"], ebmlTagMap);
	}
	mapGenericTag(tag, warnings) {
		if (tag.id.toUpperCase() === "TRACK:DATE" && typeof tag.value !== "string") return null;
		return super.mapGenericTag(tag, warnings);
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/mp4/MP4TagMapper.js
/**
* Ref: https://github.com/sergiomb2/libmp4v2/wiki/iTunesMetadata
*/
var mp4TagMap = {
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
	/**
	* ToDo: Album artist seems to be stored here while Picard documentation says: aART
	*/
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
};
var tagType = "iTunes";
var MP4TagMapper = class extends CaseInsensitiveTagMap {
	constructor() {
		super([tagType], mp4TagMap);
	}
	postMap(tag, _warnings) {
		if (tag.id.toUpperCase() === "----:COM.APPLE.ITUNES:FINGERPRINT" && typeof tag.value === "string" && tag.value.startsWith("MusicMagic Fingerprint")) tag.value = tag.value.slice(22).trimStart();
		switch (tag.id) {
			case "rate": tag.value = {
				source: void 0,
				rating: Number.parseFloat(tag.value) / 100
			};
		}
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/ogg/vorbis/VorbisTagMapper.js
/**
* Vorbis tag mappings
*
* Mapping from native header format to one or possibly more 'common' entries
* The common entries aim to read the same information from different media files
* independent of the underlying format
*/
var vorbisTagMap = {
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
};
var VorbisTagMapper = class VorbisTagMapper extends CommonTagMapper {
	hasStandardDate = false;
	static toRating(email, rating, maxScore) {
		return {
			source: email ? email.toLowerCase() : void 0,
			rating: Number.parseFloat(rating) / maxScore * CommonTagMapper.maxRatingScore
		};
	}
	constructor() {
		super(["vorbis"], vorbisTagMap);
	}
	mapGenericTag(tag, warnings) {
		if (tag.id === "FINGERPRINT" && (typeof tag.value !== "string" || !tag.value.startsWith("MusicMagic Fingerprint"))) return null;
		if (tag.id === "DATE") {
			if (typeof tag.value !== "string" || tag.value.trim().length === 0) return null;
			this.hasStandardDate = true;
		} else if (tag.id === "DISCOGS_RELEASED" && this.hasStandardDate) return null;
		return super.mapGenericTag(tag, warnings);
	}
	postMap(tag) {
		if (tag.id === "FINGERPRINT") tag.value = tag.value.slice(22).trimStart();
		if (tag.id === "RATING") tag.value = VorbisTagMapper.toRating(void 0, tag.value, 100);
		else if (tag.id.indexOf("RATING:") === 0) {
			const keys = tag.id.split(":", 2);
			tag.value = VorbisTagMapper.toRating(keys[1], tag.value, 1);
			tag.id = keys[0];
		}
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/riff/RiffInfoTagMap.js
/**
* RIFF Info Tags; part of the EXIF 2.3
* Ref: http://owl.phy.queensu.ca/~phil/exiftool/TagNames/RIFF.html#Info
*/
var riffInfoTagMap = {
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
};
var RiffInfoTagMapper = class extends CommonTagMapper {
	constructor() {
		super(["exif"], riffInfoTagMap);
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/common/CombinedTagMapper.js
var CombinedTagMapper = class {
	tagMappers = {};
	constructor() {
		[
			new ID3v1TagMapper(),
			new ID3v22TagMapper(),
			new ID3v24TagMapper(),
			new MP4TagMapper(),
			new VorbisTagMapper(),
			new APEv2TagMapper(),
			new AsfTagMapper(),
			new RiffInfoTagMapper(),
			new MatroskaTagMapper(),
			new AiffTagMapper(),
			new CafTagMapper()
		].forEach((mapper) => {
			this.registerTagMapper(mapper);
		});
	}
	/**
	* Convert native to generic (common) tags
	* @param tagType Originating tag format
	* @param tag     Native tag to map to a generic tag id
	* @param warnings
	* @return Generic tag result (output of this function)
	*/
	mapTag(tagType, tag, warnings) {
		if (this.tagMappers[tagType]) return this.tagMappers[tagType].mapGenericTag(tag, warnings);
		throw new InternalParserError(`No generic tag mapper defined for tag-format: ${tagType}`);
	}
	registerTagMapper(genericTagMapper) {
		for (const tagType of genericTagMapper.tagTypes) this.tagMappers[tagType] = genericTagMapper;
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/common/GenericTagTypes.js
var defaultTagInfo = { multiple: false };
var commonTags = {
	year: defaultTagInfo,
	trackNumber: defaultTagInfo,
	discNumber: defaultTagInfo,
	title: defaultTagInfo,
	artist: defaultTagInfo,
	artists: {
		multiple: true,
		unique: true
	},
	albumArtist: defaultTagInfo,
	albumArtists: {
		multiple: true,
		unique: true
	},
	album: defaultTagInfo,
	date: defaultTagInfo,
	originalDate: defaultTagInfo,
	originalYear: defaultTagInfo,
	releaseDate: defaultTagInfo,
	comments: {
		multiple: true,
		unique: false
	},
	genres: {
		multiple: true,
		unique: true
	},
	picture: {
		multiple: true,
		unique: true
	},
	composers: {
		multiple: true,
		unique: true
	},
	lyrics: {
		multiple: true,
		unique: false
	},
	albumSort: {
		multiple: false,
		unique: true
	},
	titleSort: {
		multiple: false,
		unique: true
	},
	work: {
		multiple: false,
		unique: true
	},
	artistSort: {
		multiple: false,
		unique: true
	},
	albumArtistSort: {
		multiple: false,
		unique: true
	},
	composerSort: {
		multiple: false,
		unique: true
	},
	lyricists: {
		multiple: true,
		unique: true
	},
	writers: {
		multiple: true,
		unique: true
	},
	conductors: {
		multiple: true,
		unique: true
	},
	remixers: {
		multiple: true,
		unique: true
	},
	arrangers: {
		multiple: true,
		unique: true
	},
	engineers: {
		multiple: true,
		unique: true
	},
	publishers: {
		multiple: true,
		unique: true
	},
	producers: {
		multiple: true,
		unique: true
	},
	djMixers: {
		multiple: true,
		unique: true
	},
	mixers: {
		multiple: true,
		unique: true
	},
	technicians: {
		multiple: true,
		unique: true
	},
	labels: {
		multiple: true,
		unique: true
	},
	grouping: defaultTagInfo,
	subtitles: { multiple: true },
	description: { multiple: true },
	longDescription: defaultTagInfo,
	discSubtitle: { multiple: true },
	trackTotal: defaultTagInfo,
	discTotal: defaultTagInfo,
	movementTotal: defaultTagInfo,
	compilation: defaultTagInfo,
	rating: { multiple: true },
	bpm: defaultTagInfo,
	mood: defaultTagInfo,
	media: defaultTagInfo,
	catalogNumber: {
		multiple: true,
		unique: true
	},
	tvShow: defaultTagInfo,
	tvShowSort: defaultTagInfo,
	tvSeason: defaultTagInfo,
	tvEpisode: defaultTagInfo,
	tvEpisodeId: defaultTagInfo,
	tvNetwork: defaultTagInfo,
	podcast: defaultTagInfo,
	podcastUrl: defaultTagInfo,
	releaseStatus: defaultTagInfo,
	releaseType: { multiple: true },
	releaseCountry: defaultTagInfo,
	script: defaultTagInfo,
	language: defaultTagInfo,
	copyright: defaultTagInfo,
	license: defaultTagInfo,
	encodedBy: defaultTagInfo,
	encoderSettings: defaultTagInfo,
	gapless: defaultTagInfo,
	barcode: defaultTagInfo,
	isrcs: { multiple: true },
	asin: defaultTagInfo,
	mbComposerId: { multiple: true },
	mbOriginalArtistId: { multiple: true },
	mbOriginalReleaseId: defaultTagInfo,
	directors: { multiple: true },
	originalFilename: defaultTagInfo,
	itunesCddb1: defaultTagInfo,
	replayGainAlbumRange: defaultTagInfo,
	replayGainTrackRange: defaultTagInfo,
	replayGainReferenceLoudness: defaultTagInfo,
	mbRecordingId: defaultTagInfo,
	mbReleaseTrackId: defaultTagInfo,
	mbReleaseId: defaultTagInfo,
	mbArtistId: { multiple: true },
	mbAlbumArtistId: { multiple: true },
	mbReleaseGroupId: defaultTagInfo,
	mbWorkId: defaultTagInfo,
	mbTrmId: defaultTagInfo,
	mbDiscId: defaultTagInfo,
	acoustId: defaultTagInfo,
	acoustIdFingerprint: defaultTagInfo,
	musicIpPuid: defaultTagInfo,
	musicIpFingerprint: defaultTagInfo,
	website: defaultTagInfo,
	"performer:instrument": {
		multiple: true,
		unique: true
	},
	averageLevel: defaultTagInfo,
	peakLevel: defaultTagInfo,
	notes: {
		multiple: true,
		unique: false
	},
	originalAlbum: defaultTagInfo,
	originalArtist: defaultTagInfo,
	discogsArtistId: {
		multiple: true,
		unique: true
	},
	discogsReleaseId: defaultTagInfo,
	discogsLabelId: defaultTagInfo,
	discogsMasterReleaseId: defaultTagInfo,
	discogsVotes: defaultTagInfo,
	discogsRating: defaultTagInfo,
	replayGainTrackGainRatio: defaultTagInfo,
	replayGainTrackPeakRatio: defaultTagInfo,
	replayGainTrackGain: defaultTagInfo,
	replayGainTrackPeak: defaultTagInfo,
	replayGainAlbumGain: defaultTagInfo,
	replayGainAlbumPeak: defaultTagInfo,
	replayGainUndo: defaultTagInfo,
	replayGainTrackMinMax: defaultTagInfo,
	replayGainAlbumMinMax: defaultTagInfo,
	key: defaultTagInfo,
	categories: { multiple: true },
	hdVideo: defaultTagInfo,
	keywords: { multiple: true },
	movement: defaultTagInfo,
	movementNumber: defaultTagInfo,
	podcastId: defaultTagInfo,
	showMovement: defaultTagInfo,
	stik: defaultTagInfo,
	playCounter: defaultTagInfo
};
/**
* @param alias Name of common tag
* @returns {boolean|*} true if given alias is mapped as a singleton', otherwise false
*/
function isSingleton(alias) {
	return !!commonTags[alias] && !commonTags[alias].multiple;
}
/**
* @param alias Common (generic) tag
* @returns {boolean|*} true if given alias is a singleton or explicitly marked as unique
*/
function isUnique(alias) {
	const info = commonTags[alias];
	return !info?.multiple || info.unique || false;
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/common/TrackInfo.js
/** Return a bitrate only when it conveys a finite, positive value. */
function normalizeBitrate(bitrate) {
	return bitrate !== void 0 && Number.isFinite(bitrate) && bitrate > 0 ? bitrate : void 0;
}
/** Map the format of a single audio stream to the shared track abstraction. */
function createAudioTrackInfo(format) {
	const audio = {};
	const track = {
		type: TrackType.audio,
		audio
	};
	if (format.codec !== void 0) track.codecName = format.codec;
	if (format.codecProfile !== void 0) track.codecProfile = format.codecProfile;
	if (format.duration !== void 0) track.duration = format.duration;
	const bitrate = normalizeBitrate(format.bitrate);
	if (bitrate !== void 0) track.bitrate = bitrate;
	if (format.lossless !== void 0) track.lossless = format.lossless;
	if (format.sampleRate !== void 0) audio.samplingFrequency = format.sampleRate;
	if (format.numberOfChannels !== void 0) audio.channels = format.numberOfChannels;
	if (format.bitsPerSample !== void 0) audio.bitDepth = format.bitsPerSample;
	if (format.numberOfSamples !== void 0) audio.numberOfSamples = format.numberOfSamples;
	return track;
}
/** Derive whole-file statistics without treating an audio bitrate as a video bitrate. */
function finalizeContainerInfo(metadata, fileSize) {
	const { format } = metadata;
	let duration = format.containerDuration;
	if (duration === void 0) {
		const durations = format.trackInfo.filter((track) => track.type === TrackType.audio || track.type === TrackType.video).map((track) => track.duration);
		if (durations.length > 0 && durations.every((duration) => duration !== void 0 && duration > 0 && Number.isFinite(duration))) duration = durations.reduce((maximum, trackDuration) => Math.max(maximum, trackDuration), 0);
		else if (!format.hasVideo) duration = format.duration;
	}
	if (duration !== void 0 && Number.isFinite(duration) && duration > 0) {
		metadata.setFormat("containerDuration", duration);
		if (format.duration === void 0) metadata.setFormat("duration", duration);
		if (fileSize !== void 0 && Number.isSafeInteger(fileSize) && fileSize > 0) {
			const bitrate = 8 * fileSize / duration;
			if (Number.isFinite(bitrate)) metadata.setFormat("overallBitrate", bitrate);
		}
	}
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/common/VorbisMovement.js
/** Incremental movement layout selection, shared by the reader and writer. */
var VorbisMovement = class {
	name;
	numeric;
	text;
	legacy;
	total;
	add(key, value) {
		switch (key.toUpperCase()) {
			case "MOVEMENTNAME":
				this.name = value;
				break;
			case "MOVEMENT":
				if (/^\d+(?:\/\d+)?$/.test(value)) this.numeric = value;
				else this.text = value;
				break;
			case "MOVEMENTNUMBER": {
				const pair = CommonTagMapper.normalizeTrack(value);
				pair.of = this.legacy?.of ?? pair.of;
				this.legacy = pair;
				break;
			}
			case "MOVEMENTTOTAL":
				this.total = CommonTagMapper.toIntOrNull(value);
				break;
			default: return false;
		}
		return true;
	}
	get value() {
		const canonical = this.name !== void 0 || this.legacy === void 0;
		const index = canonical && this.numeric !== void 0 ? CommonTagMapper.normalizeTrack(this.numeric) : { ...this.legacy ?? {
			no: null,
			of: null
		} };
		if (this.total !== void 0) index.of = this.total;
		return {
			name: this.name ?? this.text ?? (canonical ? void 0 : this.numeric),
			index
		};
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/common/MetadataCollector.js
var debug$2 = (0, import_src.default)("music-metadata:collector");
var TagPriority = [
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
];
/**
* Provided to the parser to update the metadata result.
* Responsible for notifying observers synchronously after updates.
*/
var MetadataCollector = class {
	format = {
		tagTypes: [],
		trackInfo: []
	};
	native = {};
	vorbisMovement = new VorbisMovement();
	get nativeTyped() {
		return toNativeTyped(this.native);
	}
	common = Object.defineProperties({}, {
		getArtist: { value() {
			return this.artist ?? (this.artists?.length ? joinArtists(this.artists) : void 0);
		} },
		getArtists: { value() {
			return this.artists ?? (this.artist !== void 0 ? [this.artist] : void 0);
		} }
	});
	quality = { warnings: [] };
	/**
	* Keeps track of origin priority for each mapped id
	*/
	commonOrigin = {};
	/**
	* Maps a tag type to a priority
	*/
	originPriority = {};
	tagMapper = new CombinedTagMapper();
	opts;
	constructor(opts) {
		this.opts = opts;
		let priority = 1;
		for (const tagType of TagPriority) this.originPriority[tagType] = priority++;
		this.originPriority.artificial = 500;
		this.originPriority.id3v1 = 600;
	}
	/**
	* @returns {boolean} true if one or more tags have been found
	*/
	hasAny() {
		return Object.keys(this.native).length > 0;
	}
	addStreamInfo(streamInfo) {
		debug$2(`streamInfo: type=${streamInfo.type ? TrackTypeValueToKeyMap[streamInfo.type] : "?"}, codec=${streamInfo.codecName}`);
		if (normalizeBitrate(streamInfo.bitrate) === void 0) delete streamInfo.bitrate;
		this.format.trackInfo.push(streamInfo);
	}
	setFormat(key, value) {
		if ((value === null || typeof value !== "object") && Object.is(this.format[key], value)) return;
		debug$2(`format: ${key} = ${value}`);
		this.format[key] = value;
		if (this.opts?.observer) this.opts.observer({
			metadata: this,
			tag: {
				type: "format",
				id: key,
				value
			}
		});
	}
	setAudioOnly() {
		this.setFormat("hasAudio", true);
		this.setFormat("hasVideo", false);
	}
	registerTagType(tagType) {
		if (!this.format.tagTypes.includes(tagType)) this.format.tagTypes.push(tagType);
	}
	async addTag(tagType, tagId, value) {
		debug$2("tag %s.%s = %o", tagType, tagId, value);
		if (!this.native[tagType]) {
			this.registerTagType(tagType);
			this.native[tagType] = [];
		}
		this.native[tagType].push({
			id: tagId,
			value
		});
		await this.toCommon(tagType, tagId, value);
	}
	addWarning(warning) {
		this.quality.warnings.push({ message: warning });
	}
	async postMap(tagType, tag) {
		switch (tag.id) {
			case "artist": return this.handleSingularArtistTag(tagType, tag, "artist", "artists");
			case "albumArtist": return this.handleSingularArtistTag(tagType, tag, "albumArtist", "albumArtists");
			case "artists": return this.handlePluralArtistTag(tagType, tag, "artist", "artists");
			case "albumArtists": return this.handlePluralArtistTag(tagType, tag, "albumArtist", "albumArtists");
			case "picture": return this.postFixPicture(tag.value).then((picture) => {
				if (picture !== null) {
					tag.value = picture;
					this.setGenericTag(tagType, tag);
				}
			});
			case "trackTotal":
			case "discTotal":
			case "movementTotal": {
				const total = CommonTagMapper.toIntOrNull(tag.value);
				if (total !== null) this.setGenericTag(tagType, {
					id: tag.id,
					value: total
				});
				return;
			}
			case "trackNumber":
			case "discNumber":
			case "movementNumber": {
				const pair = CommonTagMapper.normalizeTrack(tag.value);
				if (pair.no !== null) this.setGenericTag(tagType, {
					id: tag.id,
					value: pair.no
				});
				const totalId = tag.id === "trackNumber" ? "trackTotal" : tag.id === "discNumber" ? "discTotal" : "movementTotal";
				if (pair.of !== null && (this.common[totalId] === void 0 || this.originPriority[tagType] < this.commonOrigin[totalId])) this.setGenericTag(tagType, {
					id: totalId,
					value: pair.of
				});
				return;
			}
			case "bpm":
			case "year":
			case "originalYear":
				tag.value = Number.parseInt(tag.value, 10);
				break;
			case "date": {
				const year = Number.parseInt(tag.value.substr(0, 4), 10);
				if (!Number.isNaN(year)) this.common.year = year;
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
				tag.value = typeof tag.value === "string" ? Number.parseInt(tag.value, 10) : tag.value;
				break;
			case "averageLevel":
			case "peakLevel": {
				const value = typeof tag.value === "string" && tag.value.trim() ? Number(tag.value) : tag.value;
				if (typeof value !== "number" || !Number.isFinite(value)) return;
				tag.value = value;
				break;
			}
			case "discogsRating":
				tag.value = typeof tag.value === "string" ? Number.parseFloat(tag.value) : tag.value;
				break;
			case "replayGainTrackGain":
			case "replayGainTrackPeak":
			case "replayGainAlbumGain":
			case "replayGainAlbumPeak": {
				const ratio = toRatio(tag.value);
				if (!ratio) {
					this.addWarning(`Invalid ReplayGain value for ${tagType}.${tag.id}`);
					return;
				}
				tag.value = ratio;
				break;
			}
			case "replayGainAlbumRange":
			case "replayGainTrackRange":
			case "replayGainReferenceLoudness": {
				const unit = tag.id === "replayGainReferenceLoudness" ? "dB" : "(?:dB|LU)";
				const match = typeof tag.value === "string" ? tag.value.trim().match(new RegExp(`^([+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:e[+-]?\\d+)?)\\s*(?:${unit})?$`, "i")) : null;
				const value = typeof tag.value === "number" ? tag.value : match ? Number(match[1]) : NaN;
				if (!Number.isFinite(value) || tag.id !== "replayGainReferenceLoudness" && value < 0) {
					this.addWarning(`Invalid ReplayGain value for ${tagType}.${tag.id}`);
					return;
				}
				tag.value = value;
				break;
			}
			case "replayGainAlbumMinMax":
			case "replayGainTrackMinMax":
				tag.value = tag.value.split(",", 2).map((v) => Number.parseInt(v, 10));
				break;
			case "replayGainUndo": {
				const minMix = tag.value.split(",", 2).map((v) => Number.parseInt(v, 10));
				tag.value = {
					leftChannel: minMix[0],
					rightChannel: minMix[1]
				};
				break;
			}
			case "gapless":
			case "compilation":
			case "podcast":
			case "showMovement":
				tag.value = tag.value === "1" || tag.value === 1 || tag.value === true;
				break;
			case "isrcs": {
				const commonTag = this.common[tag.id];
				if (commonTag && commonTag.indexOf(tag.value) !== -1) return;
				break;
			}
			case "comments":
				if (typeof tag.value === "string") tag.value = { text: tag.value };
				if (tag.value.descriptor === "iTunes_CDDB_1") this.setGenericTag(tagType, {
					id: "itunesCddb1",
					value: tag.value.text ?? ""
				});
				if (tag.value.descriptor === "iTunPGAP") this.setGenericTag(tagType, {
					id: "gapless",
					value: tag.value.text === "1"
				});
				break;
			case "lyrics": if (typeof tag.value === "string") tag.value = parseLyrics(tag.value, getMaxMetadataEntries(this.opts ?? {}));
			else if (tag.value && typeof tag.value === "object" && !Array.isArray(tag.value)) tag.value = normalizeLyricsTag(tag.value);
		}
		if (tag.value !== null) this.setGenericTag(tagType, tag);
	}
	/**
	* Convert native tags to common tags
	* @returns {IAudioMetadata} Native + common tags
	*/
	toCommonMetadata() {
		return {
			format: this.format,
			native: this.native,
			get nativeTyped() {
				return toNativeTyped(this.native);
			},
			quality: this.quality,
			common: this.common
		};
	}
	/**
	* Handle singular artist tags (artist, albumartist) and cross-populate to plural form
	*/
	handleSingularArtistTag(tagType, tag, singularId, pluralId) {
		const previousPriority = this.commonOrigin[singularId];
		const priority = this.originPriority[tagType];
		if (previousPriority === priority) {
			const first = this.common[singularId];
			if (!this.common[pluralId] && typeof first === "string") this.setGenericTag("artificial", {
				id: pluralId,
				value: first
			});
			return this.postMap("artificial", {
				id: pluralId,
				value: tag.value
			});
		}
		if (priority < previousPriority && this.commonOrigin[pluralId] === this.originPriority.artificial) {
			delete this.common[pluralId];
			delete this.commonOrigin[pluralId];
		}
		this.setGenericTag(tagType, tag);
	}
	/**
	* Handle plural artist tags (artists, albumartists) and cross-populate to singular form
	*/
	handlePluralArtistTag(tagType, tag, singularId, pluralId) {
		if (!this.common[singularId] || this.commonOrigin[singularId] === this.originPriority.artificial) {
			if (!this.common[pluralId] || this.common[pluralId].indexOf(tag.value) === -1) {
				const value = joinArtists((this.common[pluralId] || []).concat([tag.value]));
				this.setGenericTag("artificial", {
					id: singularId,
					value
				});
			}
		}
		this.setGenericTag(tagType, tag);
	}
	/**
	* Fix some common issues with picture object
	* @param picture Picture
	*/
	async postFixPicture(picture) {
		if (picture.data && picture.data.length > 0) {
			if (!picture.format) {
				const mimeType = detectImageType(picture.data);
				if (mimeType) picture.format = mimeType;
				else return null;
			}
			picture.format = picture.format.toLocaleLowerCase();
			switch (picture.format) {
				case "image/jpg": picture.format = "image/jpeg";
			}
			return picture;
		}
		this.addWarning("Empty picture tag found");
		return null;
	}
	/**
	* Convert native tag to common tags
	*/
	async toCommon(tagType, tagId, value) {
		if ((tagType === "ID3v2.2" && tagId === "IPL" || tagType === "ID3v2.3" && tagId === "IPLS" || tagType === "ID3v2.4" && (tagId === "TIPL" || tagId === "TMCL")) && value !== null && typeof value === "object") {
			for (const [role, people] of Object.entries(value)) if (Array.isArray(people)) {
				for (const person of people) if (typeof person === "string" && person.length > 0) {
					const credit = this.tagMapper.mapTag(tagType, {
						id: `${tagId}:${role}`,
						value: person
					}, this);
					if (credit) await this.postMap(tagType, credit);
					else if (tagId !== "TIPL") await this.postMap(tagType, {
						id: "performer:instrument",
						value: role && role.toLowerCase() !== "performer" ? `${person} (${role})` : person
					});
				}
			}
			return;
		}
		if (tagType === "vorbis" && this.vorbisMovement.add(tagId, String(value))) {
			const movement = this.vorbisMovement.value;
			if (movement.name !== void 0) await this.postMap(tagType, {
				id: "movement",
				value: movement.name
			});
			if (movement.index.of === null) delete this.common.movementTotal;
			else await this.postMap(tagType, {
				id: "movementTotal",
				value: String(movement.index.of)
			});
			await this.postMap(tagType, {
				id: "movementNumber",
				value: String(movement.index.no ?? "")
			});
			return;
		}
		const tag = {
			id: tagId,
			value
		};
		const genericTag = this.tagMapper.mapTag(tagType, tag, this);
		if (genericTag) {
			if (Array.isArray(genericTag.value)) for (const value of genericTag.value) await this.postMap(tagType, {
				id: genericTag.id,
				value
			});
			else await this.postMap(tagType, genericTag);
		}
	}
	/**
	* Set generic tag
	*/
	setGenericTag(tagType, tag) {
		debug$2(`common.${tag.id} = ${tag.value}`);
		const prio0 = this.commonOrigin[tag.id] || 1e3;
		const prio1 = this.originPriority[tagType];
		if (isSingleton(tag.id)) {
			if (prio1 <= prio0) {
				this.common[tag.id] = tag.value;
				this.commonOrigin[tag.id] = prio1;
			} else return debug$2(`Ignore native tag (singleton): ${tagType}.${tag.id} = ${tag.value}`);
		} else if (prio1 === prio0) {
			if (!isUnique(tag.id) || this.common[tag.id].indexOf(tag.value) === -1) this.common[tag.id].push(tag.value);
			else return debug$2(`Ignore duplicate value: ${tagType}.${tag.id} = ${tag.value}`);
		} else if (prio1 < prio0) {
			this.common[tag.id] = [tag.value];
			this.commonOrigin[tag.id] = prio1;
		} else return debug$2(`Ignore native tag (list): ${tagType}.${tag.id} = ${tag.value}`);
		this.notifyCommonTag(tag);
	}
	notifyCommonTag(tag) {
		if (this.opts?.observer) this.opts.observer({
			metadata: this,
			tag: {
				type: "common",
				id: tag.id,
				value: tag.value
			}
		});
	}
};
function joinArtists(artists) {
	if (artists.length > 2) return `${artists.slice(0, artists.length - 1).join(", ")} & ${artists[artists.length - 1]}`;
	return artists.join(" & ");
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/dsdiff/DsdiffLoader.js
var dsdiffParserLoader = {
	parserType: "dsdiff",
	extensions: [".dff"],
	mimeTypes: [
		"audio/dsf",
		"audio/dsd",
		"audio/dff"
	],
	async load() {
		return (await import("./DsdiffParser-BqzuahFF.js")).DsdiffParser;
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/dsf/DsfLoader.js
var dsfParserLoader = {
	parserType: "dsf",
	extensions: [".dsf"],
	mimeTypes: ["audio/dsf"],
	async load() {
		return (await import("./DsfParser-BvxNbJj1.js")).DsfParser;
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/flac/FlacLoader.js
var flacParserLoader = {
	parserType: "flac",
	extensions: [".flac"],
	mimeTypes: ["audio/flac"],
	async load() {
		return (await import("./FlacParser-G2O0IVrm.js").then((n) => n.n)).FlacParser;
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/matroska/MatroskaLoader.js
var matroskaParserLoader = {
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
		return (await import("./MatroskaParser-iX2RI19-.js")).MatroskaParser;
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/mp4/Mp4Loader.js
var mp4ParserLoader = {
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
		return (await import("./MP4Parser-BGsK3S8K.js")).MP4Parser;
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/mpeg/MpegLoader.js
var mpegParserLoader = {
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
		return (await import("./MpegParser-szyyeVUh.js")).MpegParser;
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/musepack/MusepackLoader.js
var musepackParserLoader = {
	parserType: "musepack",
	extensions: [".mpc"],
	mimeTypes: ["audio/musepack"],
	async load() {
		return (await import("./MusepackParser-C5LthzRQ.js")).MusepackParser;
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/ogg/OggLoader.js
var oggParserLoader = {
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
		return (await import("./OggParser-DWCOw_5V.js")).OggParser;
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/wav/WaveLoader.js
var riffParserLoader = {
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
		return (await import("./WaveParser-9m5eidNu.js")).WaveParser;
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/wavpack/WavPackLoader.js
var wavpackParserLoader = {
	parserType: "wavpack",
	extensions: [".wv", ".wvp"],
	mimeTypes: ["audio/wavpack"],
	async load() {
		return (await import("./WavPackParser-B7MLrgtl.js")).WavPackParser;
	}
};
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/ParserFactory.js
var debug$1 = (0, import_src.default)("music-metadata:parser:factory");
function parseHttpContentType(contentType) {
	const type = parse$1(contentType);
	const mime = parse(type.type);
	return {
		type: mime.type,
		subtype: mime.subtype,
		suffix: mime.suffix,
		parameters: type.parameters
	};
}
var ParserFactory = class {
	parsers = [];
	constructor() {
		[
			flacParserLoader,
			mpegParserLoader,
			apeParserLoader,
			mp4ParserLoader,
			matroskaParserLoader,
			riffParserLoader,
			oggParserLoader,
			asfParserLoader,
			aiffParserLoader,
			wavpackParserLoader,
			musepackParserLoader,
			dsfParserLoader,
			dsdiffParserLoader,
			cafParserLoader
		].forEach((parser) => {
			this.registerParser(parser);
		});
	}
	registerParser(parser) {
		this.parsers.push(parser);
	}
	async parse(tokenizer, parserLoader, opts = {}) {
		const maxBufferSize = getMaxMemoryAllocation(opts);
		getMaxMetadataEntries(opts);
		getMaxChapterCount(opts);
		if (!parserLoader) {
			if (tokenizer.fileInfo.mimeType) parserLoader = this.findLoaderForContentType(tokenizer.fileInfo.mimeType);
			if (!parserLoader && tokenizer.fileInfo.path) parserLoader = this.findLoaderForExtension(tokenizer.fileInfo.path);
			if (!parserLoader) {
				debug$1("Guess parser on content...");
				const buf = new Uint8Array(Math.min(mediaTypeProbeLength, maxBufferSize));
				const bytesRead = await tokenizer.peekBuffer(buf, { mayBeLess: true });
				const header = buf.subarray(0, bytesRead);
				const guessedType = detectMediaType(header);
				if (!guessedType) {
					const imageMimeType = detectImageType(header);
					if (imageMimeType) throw new UnsupportedFileTypeError(`Guessed MIME-type not supported: ${imageMimeType}`);
					throw new CouldNotDetermineFileTypeError("Failed to determine audio format");
				}
				debug$1(`Guessed parser type is ${guessedType}`);
				const parserType = guessedType === "adts" ? "mpeg" : guessedType;
				parserLoader = this.parsers.find((parser) => parser.parserType === parserType);
				if (!parserLoader) throw new UnsupportedFileTypeError(`Guessed parser type not supported: ${guessedType}`);
			}
		}
		if (parserLoader.parserType !== "ogg" && isRandomAccessTokenizer(tokenizer)) {
			debug$1("tokenizer supports random-access, scanning for appending headers");
			await scanAppendingHeaders(tokenizer, opts);
		}
		debug$1(`Loading ${parserLoader.parserType} parser...`);
		const metadata = new MetadataCollector(opts);
		const parser = new (await (parserLoader.load()))(metadata, tokenizer, opts);
		debug$1(`Parser ${parserLoader.parserType} loaded`);
		await parser.parse();
		if (metadata.format.trackInfo.length === 0 && metadata.format.hasAudio === true) metadata.addStreamInfo(createAudioTrackInfo(metadata.format));
		if (metadata.format.trackInfo) {
			if (metadata.format.hasAudio === void 0) metadata.setFormat("hasAudio", !!metadata.format.trackInfo.find((track) => track.type === TrackType.audio));
			if (metadata.format.hasVideo === void 0) metadata.setFormat("hasVideo", !!metadata.format.trackInfo.find((track) => track.type === TrackType.video));
		}
		finalizeContainerInfo(metadata, tokenizer.fileInfo.size);
		return metadata.toCommonMetadata();
	}
	/**
	* @param filePath - Path, filename or extension to audio file
	* @return Parser submodule name
	*/
	findLoaderForExtension(filePath) {
		if (!filePath) return;
		const extension = getExtension(filePath).toLocaleLowerCase() || filePath;
		return this.parsers.find((parser) => parser.extensions.indexOf(extension) !== -1);
	}
	findLoaderForContentType(httpContentType) {
		let mime;
		if (!httpContentType) return;
		try {
			mime = parseHttpContentType(httpContentType);
		} catch (_err) {
			debug$1(`Invalid HTTP Content-Type header value: ${httpContentType}`);
			return;
		}
		const subType = mime.subtype.indexOf("x-") === 0 ? mime.subtype.substring(2) : mime.subtype;
		return this.parsers.find((parser) => parser.mimeTypes.find((loader) => loader.indexOf(`${mime.type}/${subType}`) !== -1));
	}
	getSupportedMimeTypes() {
		const mimeTypeSet = /* @__PURE__ */ new Set();
		this.parsers.forEach((loader) => {
			loader.mimeTypes.forEach((mimeType) => {
				mimeTypeSet.add(mimeType);
				mimeTypeSet.add(mimeType.replace("/", "/x-"));
			});
		});
		return Array.from(mimeTypeSet);
	}
};
function getExtension(fname) {
	const i = fname.lastIndexOf(".");
	return i === -1 ? "" : fname.substring(i);
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/core.js
/**
* Select most likely cover image.
* @param pictures Usually metadata.common.picture
* @return Cover image, if any, otherwise null
*/
function selectCover(pictures) {
	return pictures?.find((picture) => picture.type && [
		"front",
		"cover",
		"cover (front)"
	].includes(picture.type.toLowerCase())) ?? pictures?.[0] ?? null;
}
async function scanAppendingHeaders(tokenizer, options = {}) {
	let apeOffset = tokenizer.fileInfo.size;
	if (await hasID3v1Header(tokenizer)) {
		apeOffset -= 128;
		const lyricsLen = await getLyricsHeaderLength(tokenizer);
		apeOffset -= lyricsLen;
	}
	options.apeHeader = await APEv2Parser.findApeFooterOffset(tokenizer, apeOffset);
}
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/parseFile.js
var debug = (0, import_src.default)("music-metadata:parser");
/**
* Parse audio from Node file
* Requires a regular file; symlinks to regular files are supported.
* @param filePath - Media file to read meta-data from
* @param options - Parsing options
* @returns Metadata
* @throws {NotRegularFileError} If the opened filesystem object is not a regular file.
*/
async function parseFile(filePath, options = {}) {
	debug(`parseFile: ${filePath}`);
	const fileTokenizer = await fromFile(filePath, {
		...getTokenizerOptions(options),
		regularFileOnly: true
	});
	const parserFactory = new ParserFactory();
	try {
		const parserLoader = parserFactory.findLoaderForExtension(filePath);
		if (!parserLoader) debug("Parser could not be determined by file extension");
		try {
			return await parserFactory.parse(fileTokenizer, parserLoader, options);
		} catch (error) {
			if (error instanceof CouldNotDetermineFileTypeError || error instanceof UnsupportedFileTypeError) error.message += `: ${filePath}`;
			throw error;
		}
	} finally {
		await fileTokenizer.close();
	}
}
// host/library/metadata.ts
async function readTrackMetadata(filePath) {
	const fileName = basename(filePath);
	try {
		const { common, format } = await parseFile(filePath, { duration: true });
		const title = common.title?.trim() || fileName.replace(/\.[^.]+$/, "") || fileName;
		const artistText = common.artist?.trim() || common.artists?.map((value) => value.trim()).filter(Boolean).join("、") || "未知歌手";
		const structuredArtists = common.artists?.map((value) => value.trim()).filter(Boolean) ?? [];
		const artistNames = structuredArtists.length ? structuredArtists : artistText === "未知歌手" ? [] : [artistText];
		const albumTitle = common.album?.trim() || "";
		const duration = format.duration;
		const durationMs = typeof duration === "number" && Number.isFinite(duration) && duration >= 0 ? Math.round(duration * 1e3) : 0;
		const picture = selectCover(common.picture?.filter((entry) => /^image\//i.test(entry.format)));
		return {
			title,
			artistText,
			artistNames,
			albumTitle,
			durationMs,
			cover: picture?.data.byteLength ? Buffer.from(picture.data) : null,
			coverMime: picture?.data.byteLength ? picture.format : null,
			errorMessage: null
		};
	} catch (error) {
		return {
			title: fileName.replace(/\.[^.]+$/, "") || fileName,
			artistText: "未知歌手",
			artistNames: [],
			albumTitle: "",
			durationMs: 0,
			cover: null,
			coverMime: null,
			errorMessage: error instanceof Error ? error.message : String(error)
		};
	}
}
function audioExtension(filePath) {
	return /\.(mp3|m4a|aac|ogg|opus|wav|flac|webm)$/i.test(extname(filePath));
}
// host/library/scanner.ts
function throwIfAborted(signal) {
	if (signal?.aborted) throw new DOMException("Import cancelled", "AbortError");
}
/** Recheck a discovered entry before traversing or reading it. */
async function checkScanPath(root, candidate) {
	const info = await lstat(candidate);
	if (info.isSymbolicLink() || !isPathInside(root, candidate) || await realpathNative(candidate) !== candidate) throw new Error(`Music path changed during scan: ${candidate}`);
	return info;
}
async function scanMusicDirectory(requestedRoot, options = {}) {
	throwIfAborted(options.signal);
	const rootPath = options.canonicalRoot ?? await realpathNative(requestedRoot);
	if (!(await checkScanPath(rootPath, rootPath)).isDirectory()) throw new Error(`Not a directory: ${requestedRoot}`);
	const files = [];
	const warnings = [];
	let visited = 0;
	async function walk(directory) {
		throwIfAborted(options.signal);
		let entries;
		try {
			if (!(await checkScanPath(rootPath, directory)).isDirectory()) throw new Error(`Not a directory: ${directory}`);
			entries = await opendir(directory);
		} catch (error) {
			if (directory === rootPath) throw error;
			warnings.push({
				path: directory,
				message: error instanceof Error ? error.message : String(error)
			});
			return;
		}
		for await (const entry of entries) {
			throwIfAborted(options.signal);
			const absolutePath = join(directory, entry.name);
			if (entry.isDirectory()) {
				await walk(absolutePath);
				continue;
			}
			if (!entry.isFile()) continue;
			if (!audioExtension(entry.name)) continue;
			try {
				const info = await checkScanPath(rootPath, absolutePath);
				if (!info.isFile()) throw new Error(`Not a regular file: ${absolutePath}`);
				files.push({
					absolutePath,
					pathKey: normalizePathKey(absolutePath),
					relativePath: relative(rootPath, absolutePath).split(sep).join("/"),
					fileName: basename(absolutePath),
					sizeBytes: info.size,
					mtimeMs: Math.trunc(info.mtimeMs)
				});
				visited += 1;
				options.onVisited?.(visited);
			} catch (error) {
				warnings.push({
					path: absolutePath,
					message: error instanceof Error ? error.message : String(error)
				});
			}
		}
	}
	await walk(rootPath);
	throwIfAborted(options.signal);
	return {
		rootPath,
		audioFiles: files.sort((left, right) => left.relativePath.localeCompare(right.relativePath)),
		warnings,
		complete: warnings.length === 0
	};
}
// host/library/service.ts
function positiveInteger(value, fallback) {
	return value !== void 0 && Number.isSafeInteger(value) && value > 0 ? value : fallback;
}
function abortError() {
	return new DOMException("Import cancelled", "AbortError");
}
async function mapLimit(items, limit, mapper) {
	const results = new Array(items.length);
	let cursor = 0;
	let failed = false;
	async function worker() {
		while (!failed && cursor < items.length) {
			const index = cursor++;
			try {
				results[index] = await mapper(items[index], index);
			} catch (error) {
				failed = true;
				throw error;
			}
		}
	}
	const settled = await Promise.allSettled(Array.from({ length: Math.min(limit, items.length) }, () => worker()));
	for (const result of settled) if (result.status === "rejected") throw result.reason;
	return results;
}
var LocalLibraryService = class {
	repository;
	jobs = /* @__PURE__ */ new Map();
	activeImports = /* @__PURE__ */ new Set();
	listeners = /* @__PURE__ */ new Set();
	allowedRoots;
	importTail = Promise.resolve();
	batchSize;
	metadataConcurrency;
	closed = false;
	closePromise = null;
	constructor(repository, options = {}) {
		this.repository = repository;
		this.allowedRoots = canonicalAllowedRoots(options.allowedRoots);
		this.batchSize = positiveInteger(options.batchSize, 100);
		this.metadataConcurrency = positiveInteger(options.metadataConcurrency, 3);
	}
	ensureOpen() {
		if (this.closed) throw new Error("Library service is closed");
	}
	emit(progress) {
		for (const listener of this.listeners) try {
			listener(progress);
		} catch {}
	}
	onProgress(listener) {
		this.ensureOpen();
		this.listeners.add(listener);
		return () => this.listeners.delete(listener);
	}
	async listTracks() {
		this.ensureOpen();
		return this.repository.listTracks();
	}
	async getTrack(id) {
		this.ensureOpen();
		const track = this.repository.getTrack(id);
		if (!track) return null;
		return {
			id: track.id,
			name: track.fileName,
			title: track.title,
			artist: track.artistText,
			album: track.album,
			duration: track.durationMs / 1e3,
			status: track.status,
			cover: track.cover && track.coverMime ? {
				mime: track.coverMime,
				data: track.cover.toString("base64")
			} : void 0
		};
	}
	/**
	* Removes rows for files that were moved to the OS trash. Only absolute
	* paths are considered; unknown paths are ignored, never recreated.
	*/
	async removeTracksByPaths(paths) {
		this.ensureOpen();
		if (!Array.isArray(paths)) throw new TypeError("Track paths must be an array");
		const keys = paths.filter((path) => typeof path === "string" && isAbsolute(path)).map((path) => normalizePathKey(path));
		return this.repository.deleteTracksByPathKeys(keys);
	}
	addSource(rootPath) {
		this.ensureOpen();
		const jobId = randomUUID();
		const controller = new AbortController();
		this.jobs.set(jobId, controller);
		const promise = this.importTail.then(() => this.runImport(jobId, rootPath, controller.signal)).finally(() => {
			this.jobs.delete(jobId);
			this.activeImports.delete(promise);
		});
		this.importTail = promise.then(() => {}, () => {});
		this.activeImports.add(promise);
		return Promise.resolve({
			id: jobId,
			sourceId: null,
			promise
		});
	}
	async runImport(jobId, requestedRoot, signal) {
		if (signal.aborted) throw abortError();
		if (typeof requestedRoot !== "string" || !isAbsolute(requestedRoot)) throw new Error("Music source must be an absolute directory path");
		if (!this.allowedRoots.length) throw new Error("Music source is outside allowedRoots");
		const root = await realpathNative(requestedRoot);
		if (signal.aborted) throw abortError();
		if (!this.allowedRoots.some((allowed) => isPathInside(allowed, root))) throw new Error("Music source is outside allowedRoots");
		const sources = this.repository.listSources();
		const existing = sources.find((source) => source.root_path === root);
		const rootKey = normalizePathKey(root);
		if (sources.some((source) => source.root_path !== root && (normalizePathKey(source.root_path) === rootKey || isPathInside(source.root_path, root) || isPathInside(root, source.root_path)))) throw new Error("Music source overlaps an existing library source");
		this.emit({
			jobId,
			phase: "scanning",
			processed: 0,
			total: 0,
			warningCount: 0
		});
		const scan = await scanMusicDirectory(root, {
			canonicalRoot: root,
			signal,
			onVisited: (processed) => this.emit({
				jobId,
				phase: "scanning",
				processed,
				total: 0,
				warningCount: 0
			})
		});
		if (signal.aborted) throw abortError();
		const sourceId = this.repository.upsertSource(existing?.root_path_key ?? rootKey, root, basename(root));
		const warnings = [...scan.warnings];
		const seenPathKeys = /* @__PURE__ */ new Set();
		let added = 0;
		let updated = 0;
		let unchanged = 0;
		let processed = 0;
		for (let offset = 0; offset < scan.audioFiles.length; offset += this.batchSize) {
			if (signal.aborted) throw abortError();
			const batch = scan.audioFiles.slice(offset, offset + this.batchSize);
			this.emit({
				jobId,
				phase: "metadata",
				processed,
				total: scan.audioFiles.length,
				warningCount: warnings.length
			});
			const inputs = await mapLimit(batch, this.metadataConcurrency, async (file) => {
				if (signal.aborted) throw abortError();
				if (!(await checkScanPath(root, file.absolutePath)).isFile()) throw new Error(`Not a regular file: ${file.absolutePath}`);
				if (signal.aborted) throw abortError();
				const metadata = await readTrackMetadata(file.absolutePath);
				if (metadata.errorMessage) warnings.push({
					path: file.absolutePath,
					message: metadata.errorMessage
				});
				seenPathKeys.add(file.pathKey);
				return this.toUpsert(sourceId, file, metadata);
			});
			this.emit({
				jobId,
				phase: "writing",
				processed,
				total: scan.audioFiles.length,
				warningCount: warnings.length
			});
			if (signal.aborted) throw abortError();
			const results = this.repository.upsertTracks(inputs);
			for (const result of results) if (result.created) added += 1;
			else if (result.changed) updated += 1;
			else unchanged += 1;
			processed += batch.length;
			this.emit({
				jobId,
				phase: "writing",
				processed,
				total: scan.audioFiles.length,
				warningCount: warnings.length
			});
			await new Promise((resolve) => setImmediate(resolve));
		}
		if (signal.aborted) throw abortError();
		this.emit({
			jobId,
			phase: "finalizing",
			processed,
			total: scan.audioFiles.length,
			warningCount: warnings.length
		});
		if (signal.aborted) throw abortError();
		const missing = scan.complete ? this.repository.markMissing(sourceId, seenPathKeys) : 0;
		const result = {
			sourceId,
			added,
			updated,
			unchanged,
			missing,
			warnings
		};
		this.emit({
			jobId,
			phase: "done",
			processed,
			total: scan.audioFiles.length,
			warningCount: warnings.length
		});
		return result;
	}
	toUpsert(sourceId, file, metadata) {
		return {
			sourceId,
			pathKey: file.pathKey,
			relativePath: file.relativePath,
			fileName: file.fileName,
			sizeBytes: file.sizeBytes,
			mtimeMs: file.mtimeMs,
			title: metadata.title,
			artistText: metadata.artistText,
			artistNames: metadata.artistNames,
			albumTitle: metadata.albumTitle,
			durationMs: metadata.durationMs,
			cover: metadata.cover,
			coverMime: metadata.coverMime,
			lyricsJson: null,
			errorMessage: metadata.errorMessage
		};
	}
	async cancelImport(jobId) {
		this.jobs.get(jobId)?.abort();
	}
	async getSettings() {
		this.ensureOpen();
		return this.repository.getSettings();
	}
	async updateSettings(patch) {
		this.ensureOpen();
		if (patch.volume !== void 0 && (!Number.isFinite(patch.volume) || patch.volume < 0 || patch.volume > 1)) throw new RangeError("Volume must be between 0 and 1");
		if (patch.unmuteVolume !== void 0 && (!Number.isFinite(patch.unmuteVolume) || patch.unmuteVolume <= 0 || patch.unmuteVolume > 1)) throw new RangeError("Unmute volume must be greater than 0 and at most 1");
		return this.repository.updateSettings(patch);
	}
	close() {
		if (this.closePromise) return this.closePromise;
		this.closed = true;
		for (const controller of this.jobs.values()) controller.abort();
		this.closePromise = Promise.allSettled([...this.activeImports]).then(() => {
			this.jobs.clear();
			this.listeners.clear();
		});
		return this.closePromise;
	}
};
// src/shared/library-sync.ts
/**
* Renderer-to-Host command channel for persistent library rows.
*
* KEM has no general Host RPC, so a hidden client-controlled setting carries
* the absolute paths whose files were moved to the OS trash. The Host deletes
* only its own SQLite rows; it never touches the filesystem.
*/
var LIBRARY_SYNC_KEY = "local-player.librarySync";
var MAX_PATH_LENGTH = 4096;
var MAX_COMMAND_ID = 64;
function parseLibrarySync(value) {
	if (typeof value !== "string" || !value || value.length > 4096) return null;
	let parsed;
	try {
		parsed = JSON.parse(value);
	} catch {
		return null;
	}
	if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
	const { id, paths } = parsed;
	if (typeof id !== "string" || !id || id.length > MAX_COMMAND_ID || !Array.isArray(paths) || !paths.length || paths.length > 40) return null;
	if (!paths.every((path) => typeof path === "string" && path.length > 0 && path.length <= MAX_PATH_LENGTH)) return null;
	return {
		id,
		paths: [...new Set(paths)]
	};
}
// host/library-sync.ts
/**
* Applies renderer deletion commands to the Host SQLite rows. Files are
* already in the OS trash; this channel never touches the filesystem.
*
* Services are injected optionally so a Host without configuration support
* can still serve the in-memory renderer library.
*/
function registerLibrarySync(host, library) {
	if (typeof host.inject !== "function") {
		if (host.configuration) attachLibrarySync(host, library);
		return;
	}
	host.inject(["configuration"], (scope) => attachLibrarySync(scope, library));
}
function attachLibrarySync(host, library) {
	const configuration = host.configuration;
	const onChange = configuration?.onChange;
	if (!configuration || typeof onChange !== "function") return;
	const stored = configuration.get(LIBRARY_SYNC_KEY);
	let last = typeof stored === "string" ? stored : "";
	let closed = false;
	const off = onChange.call(configuration, (change) => {
		if (closed || change.key !== "local-player.librarySync") return;
		if (typeof change.value !== "string" || change.value === last) return;
		last = change.value;
		const command = parseLibrarySync(change.value);
		if (!command) return;
		library.removeTracksByPaths(command.paths).catch((error) => {
			console.warn("无法同步已删除曲目的 SQLite 记录", error);
		});
	});
	host.effect?.(() => () => {
		closed = true;
		off();
	});
}
// src/shared/shortcut-signal.ts
/**
* Host-to-renderer command channel for player shortcuts.
*
* KEM declares and persists shortcuts in the Host, while playback lives in the
* renderer. The Host appends each trigger to a bounded history in one hidden
* setting; the renderer replays the actions it has not seen yet.
*/
var SHORTCUT_SIGNAL_KEY = "local-player.shortcutSignal";
var actionCodes = {
	previous: "p",
	next: "n"
};
var codeActions = {
	p: "previous",
	n: "next"
};
/** `<total commands>:<codes of the retained tail>`, for example `12:npn`. */
var signalPattern = /^(\d+):([pn]*)$/;
function parsePlayerShortcutSignal(value) {
	if (typeof value !== "string") return {
		sequence: 0,
		actions: []
	};
	const match = signalPattern.exec(value);
	if (!match) return {
		sequence: 0,
		actions: []
	};
	const sequence = Number(match[1]);
	if (!Number.isSafeInteger(sequence) || sequence < 0) return {
		sequence: 0,
		actions: []
	};
	return {
		sequence,
		actions: [...match[2]].map((code) => codeActions[code]).filter((action) => Boolean(action))
	};
}
function formatPlayerShortcutSignal(sequence, actions) {
	return `${Number.isSafeInteger(sequence) && sequence > 0 ? sequence : 0}:${actions.slice(-32).map((action) => actionCodes[action]).join("")}`;
}
// host/shortcuts.ts
var playerShortcutDeclarations = [{
	id: "previous-track",
	title: "上一首",
	description: "切换到上一首歌曲",
	action: "previous",
	defaultAccelerator: "Ctrl+Shift+Left",
	defaultGlobalAccelerator: "Alt+Shift+Left"
}, {
	id: "next-track",
	title: "下一首",
	description: "切换到下一首歌曲",
	action: "next",
	defaultAccelerator: "Ctrl+Shift+Right",
	defaultGlobalAccelerator: "Alt+Shift+Right"
}];
/**
* Declares the player shortcuts through KEM's kernel registry, which owns
* conflict detection, persistence, the settings UI, and Electron global
* registration. Each trigger is forwarded to the renderer through the hidden
* signal setting.
*
* Services are injected optionally so a Host without the shortcut kernel can
* still provide the library.
*/
function registerPlayerShortcuts(ctx) {
	if (typeof ctx.inject !== "function") {
		if (ctx.shortcuts && ctx.configuration) attachPlayerShortcuts(ctx);
		return;
	}
	ctx.inject(["shortcuts", "configuration"], (scope) => attachPlayerShortcuts(scope));
}
function attachPlayerShortcuts(ctx) {
	const shortcuts = ctx.shortcuts;
	const configuration = ctx.configuration;
	if (!shortcuts || !configuration) return;
	const stored = parsePlayerShortcutSignal(configuration.get(SHORTCUT_SIGNAL_KEY));
	let sequence = stored.sequence;
	let actions = [...stored.actions];
	let writing = Promise.resolve();
	let closed = false;
	const signal = (action) => {
		if (closed) return Promise.resolve();
		const write = writing.then(async () => {
			if (closed) return;
			const nextSequence = sequence + 1;
			const nextActions = [...actions, action].slice(-32);
			await configuration.update(SHORTCUT_SIGNAL_KEY, formatPlayerShortcutSignal(nextSequence, nextActions));
			sequence = nextSequence;
			actions = nextActions;
		}).catch((error) => {
			console.warn(`无法发送播放快捷键指令：${action}`, error);
		});
		writing = write;
		return write;
	};
	for (const declaration of playerShortcutDeclarations) shortcuts.register({
		id: declaration.id,
		title: declaration.title,
		description: declaration.description,
		defaultAccelerator: declaration.defaultAccelerator,
		defaultGlobalAccelerator: declaration.defaultGlobalAccelerator,
		onTrigger: () => signal(declaration.action)
	});
	ctx.effect?.(() => () => {
		closed = true;
	});
}
// host/index.ts
function dataDirectory(ctx, config) {
	if (config.dataDir) return resolve(config.dataDir);
	if (ctx.baseUrl?.startsWith("file:")) return join(dirname(fileURLToPath(ctx.baseUrl)), "local-player");
	throw new Error("KEM Host baseUrl is unavailable; configure local-player.dataDir");
}
var activeDatabases = /* @__PURE__ */ new Set();
function createLocalPlayerHostPlugin() {
	return { async apply(ctx, config = {}) {
		const directory = dataDirectory(ctx, config);
		mkdirSync(directory, { recursive: true });
		const databasePath = join(realpathSync.native(directory), "library.sqlite3");
		if (activeDatabases.has(databasePath)) throw new Error("Local player database is already active");
		activeDatabases.add(databasePath);
		let db;
		let service;
		let closing;
		const close = () => closing ??= (async () => {
			try {
				await service?.close();
			} finally {
				try {
					db?.close();
				} finally {
					activeDatabases.delete(databasePath);
				}
			}
		})();
		try {
			db = openLibraryDatabase(databasePath);
			const library = new LocalLibraryService(new LibraryRepository(db), {
				allowedRoots: config.allowedRoots,
				batchSize: config.batchSize,
				metadataConcurrency: config.metadataConcurrency
			});
			service = library;
			ctx.effect(() => close);
			ctx.provide("localPlayerLibrary", {
				listTracks: () => library.listTracks(),
				getTrack: (id) => library.getTrack(id),
				removeTracksByPaths: (paths) => library.removeTracksByPaths(paths),
				addSource: (rootPath) => library.addSource(rootPath),
				cancelImport: (jobId) => library.cancelImport(jobId),
				onProgress: (listener) => library.onProgress(listener),
				getSettings: () => library.getSettings(),
				updateSettings: (patch) => library.updateSettings(patch)
			});
			registerPlayerShortcuts(ctx);
			registerLibrarySync(ctx, library);
		} catch (error) {
			await close();
			throw error;
		}
	} };
}
var host_default = createLocalPlayerHostPlugin();
export { SyncTextHeader as a, AttachedPictureType as c, createLocalPlayerHostPlugin, Genres as d, host_default as default, ID3v1Parser as f, ID3v2Header as i, UINT32SYNCSAFE as l, createAudioTrackInfo as n, TextEncodingToken as o, hasID3v1Header as p, TrackType as r, TextHeader as s, MetadataCollector as t, attachedPictureType as u };
