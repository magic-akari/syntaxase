export const { TextDecoder, TextEncoder } = globalThis;

// Amaro decodes its bundled WASM bytes from Base64 during initialization.
export const Buffer = {
	from(value, encoding) {
		if (encoding !== "base64") {
			throw new Error(`Unsupported encoding: ${encoding}`);
		}
		return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
	},
};
