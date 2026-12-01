import { n as e, t } from "./TokenizerView-C1nY16GR.js";
import { U as n, u as r } from "./BasicParser-B-KlIGBy.js";
import { n as i, t as a } from "./ID3v2Parser-DY7nwFGc.js";
import { t as o } from "./ID3v2Token-BZSifNYI.js";
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/id3v2/EmbeddedID3v2.js
async function s(s, c, l, u) {
	if (r(u, l), u < o.len || c.fileInfo.size !== void 0 && u > c.fileInfo.size - c.position) throw new n();
	let d = t(c, u);
	try {
		await new a().parse(s, d, l), await d.consumeRemainder();
	} catch (t) {
		throw t instanceof e ? new i(`Embedded ID3v2 read exceeds chunk boundary: ${t.message}`) : t;
	} finally {
		await d.close();
	}
}
export { s as t };
