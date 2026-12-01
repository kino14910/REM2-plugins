// node_modules/.pnpm/music-metadata@13.0.3/node_modules/music-metadata/lib/id3v2/ID3v2Loader.js
var e = {
	parserType: "id3v2",
	leadingHeader: !0,
	extensions: [],
	mimeTypes: [],
	async load() {
		return (await import("./ID3v2Parser-2vru8J2U.js")).ID3v2Parser;
	}
};
async function t(t, n, r) {
	await new (await (e.load()))(t, n, r).parse();
}
export { t as n, e as t };
