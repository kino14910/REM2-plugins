import { F as validateAllocation, W as EndOfStreamError } from "./BasicParser-CkSmO5Iv.js";
import { n as TokenizerBoundaryError, t as createTokenizerView } from "./TokenizerView-DTdn7mTa.js";
import { n as Id3v2ContentError, t as ID3v2Parser } from "./ID3v2Parser-BnMcg9v0.js";
import { i as ID3v2Header } from "./host.mjs";
// node_modules/.pnpm/music-metadata@13.0.1/node_modules/music-metadata/lib/id3v2/EmbeddedID3v2.js
/** Borrow the chunk payload; consume its remainder while leaving container padding to the caller. */
async function parseEmbeddedID3v2(metadata, tokenizer, options, size) {
	validateAllocation(size, options);
	if (size < ID3v2Header.len || tokenizer.fileInfo.size !== void 0 && size > tokenizer.fileInfo.size - tokenizer.position) throw new EndOfStreamError();
	const embeddedTokenizer = createTokenizerView(tokenizer, size);
	try {
		await new ID3v2Parser().parse(metadata, embeddedTokenizer, options);
		await embeddedTokenizer.consumeRemainder();
	} catch (error) {
		if (error instanceof TokenizerBoundaryError) throw new Id3v2ContentError(`Embedded ID3v2 read exceeds chunk boundary: ${error.message}`);
		throw error;
	} finally {
		await embeddedTokenizer.close();
	}
}
export { parseEmbeddedID3v2 as t };
