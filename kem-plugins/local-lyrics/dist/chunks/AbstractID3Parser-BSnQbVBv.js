import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { R as t, U as n, t as r } from "./BasicParser-jjr9GkrK.js";
import { n as i } from "./ID3v1Parser-DYtqIb4E.js";
var a = (0, (/* @__PURE__ */ e(t(), 1)).default)("music-metadata:parser:ID3"), o = class extends r {
	async parse() {
		try {
			await this.postId3v2Parse(), this.options.skipPostHeaders && this.metadata.hasAny() || await new i(this.metadata, this.tokenizer, this.options).parse(), this.finalize();
		} catch (e) {
			if (e instanceof n) a("End-of-stream");
			else throw e;
		}
	}
	finalize() {}
};
export { o as t };
