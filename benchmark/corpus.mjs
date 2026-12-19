import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BENCHMARK_DIRECTORY = path.dirname(fileURLToPath(import.meta.url));

export const CACHE_DIRECTORY = path.join(BENCHMARK_DIRECTORY, ".cache");

export const BENCHMARK_CORPUS = [
	{
		id: "astro-config",
		label: "Astro config.ts",
		lang: "ts",
		repository: "https://github.com/withastro/astro",
		revision: "ab4ce0857a2926c9f703b86831f73c04d70fb752",
		upstreamPath: "packages/astro/src/types/public/config.ts",
		license: "MIT",
		url: "https://raw.githubusercontent.com/withastro/astro/ab4ce0857a2926c9f703b86831f73c04d70fb752/packages/astro/src/types/public/config.ts",
		bytes: 137_445,
		sha256: "fcfc4af9d2bec854b8eadd238aa0271f830505e841c4d7618b61e3faa95e86d1",
	},
	{
		id: "effect-schema-ast",
		label: "Effect SchemaAST.ts",
		lang: "ts",
		repository: "https://github.com/Effect-TS/effect",
		revision: "cbdb3bababf358b15b54ad912b5e7e8dc6b64ea6",
		upstreamPath: "packages/effect/src/SchemaAST.ts",
		license: "MIT",
		url: "https://raw.githubusercontent.com/Effect-TS/effect/cbdb3bababf358b15b54ad912b5e7e8dc6b64ea6/packages/effect/src/SchemaAST.ts",
		bytes: 163_773,
		sha256: "47602a456cecf1fe02557a05087fdc2ba6be1da483aa414423d3be955961f3bf",
	},
	{
		id: "hono-types",
		label: "Hono types.ts",
		lang: "ts",
		repository: "https://github.com/honojs/hono",
		revision: "e85c476c9122ce509be4d42e0f0500d45df02597",
		upstreamPath: "src/types.ts",
		license: "MIT",
		url: "https://raw.githubusercontent.com/honojs/hono/e85c476c9122ce509be4d42e0f0500d45df02597/src/types.ts",
		bytes: 89_913,
		sha256: "0872319d2f7cc09035137c53c9974da3a90b7ee8ec4412a93848ede901a76fd0",
	},
	{
		id: "sentry-ts",
		label: "Sentry schemas.ts",
		lang: "ts",
		repository: "https://github.com/getsentry/sentry",
		revision: "2bb7ce6c2407a8a6c37aecd4501f9c804b3e31fe",
		upstreamPath: "static/app/views/seer/markdown/embeds/schemas.ts",
		license: "FSL-1.1-Apache-2.0",
		url: "https://raw.githubusercontent.com/getsentry/sentry/2bb7ce6c2407a8a6c37aecd4501f9c804b3e31fe/static/app/views/seer/markdown/embeds/schemas.ts",
		bytes: 50_238,
		sha256: "41acbb115de47bcb338d7c982ff5c2c7d442fbaf5773df8ddcd2e2d726824626",
	},
	{
		id: "sentry-javascript-ts",
		label: "Sentry SDK client.ts",
		lang: "ts",
		repository: "https://github.com/getsentry/sentry-javascript",
		revision: "926c35752faf199ec4e6e8ae48341e1dd2ab62bc",
		upstreamPath: "packages/core/src/client.ts",
		license: "MIT",
		url: "https://raw.githubusercontent.com/getsentry/sentry-javascript/926c35752faf199ec4e6e8ae48341e1dd2ab62bc/packages/core/src/client.ts",
		bytes: 69_613,
		sha256: "61984d623f6cc879e1166a70f4da98c5cd43e549959ffac09799303d60bdcdd0",
	},
	{
		id: "vscode-ts",
		label: "VS Code path.ts",
		lang: "ts",
		repository: "https://github.com/microsoft/vscode",
		revision: "4689225ffc257761d749d79f21ab11bc201f4a65",
		upstreamPath: "src/vs/base/common/path.ts",
		license: "MIT",
		url: "https://raw.githubusercontent.com/microsoft/vscode/4689225ffc257761d749d79f21ab11bc201f4a65/src/vs/base/common/path.ts",
		bytes: 43_987,
		sha256: "3ee9852efa3c404fbb5b8015b9633f5b17b38b9ed619cfbbc38a89d2169dbacf",
	},
	{
		id: "angular-ts",
		label: "Angular styling.ts",
		lang: "ts",
		repository: "https://github.com/angular/angular",
		revision: "8fcdd696dbbdf86276eeb8afe25413fa11e76115",
		upstreamPath: "packages/core/src/render3/instructions/styling.ts",
		license: "MIT",
		url: "https://raw.githubusercontent.com/angular/angular/8fcdd696dbbdf86276eeb8afe25413fa11e76115/packages/core/src/render3/instructions/styling.ts",
		bytes: 43_400,
		sha256: "4117b1ad0c957acb5922e467e6c2f0e092827fdd819bcc23fdfda419fdf8e01e",
	},
	{
		id: "nest-ts",
		label: "NestJS route-conflict-detector.ts",
		lang: "ts",
		repository: "https://github.com/nestjs/nest",
		revision: "5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf",
		upstreamPath: "packages/core/router/route-conflict-detector.ts",
		license: "MIT",
		url: "https://raw.githubusercontent.com/nestjs/nest/5c944ceeb8eda6a2753b09dee5e712dd0cca1bdf/packages/core/router/route-conflict-detector.ts",
		bytes: 27_288,
		sha256: "e7cc7402697bfd89574897e1e60080d859aa671c72618906b0bd04fb3bc2cd4f",
	},
	{
		id: "typeorm-ts",
		label: "TypeORM AuroraMysqlQueryRunner.ts",
		lang: "ts",
		repository: "https://github.com/typeorm/typeorm",
		revision: "a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5",
		upstreamPath: "packages/typeorm/src/driver/aurora-mysql/AuroraMysqlQueryRunner.ts",
		license: "MIT",
		url: "https://raw.githubusercontent.com/typeorm/typeorm/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/driver/aurora-mysql/AuroraMysqlQueryRunner.ts",
		bytes: 108_599,
		sha256: "8df03c9075da9e754334993b0acd6629e4788caeef5375e920b64e215157cb52",
	},
	{
		id: "babylonjs-ts",
		label: "Babylon.js renderingManager.ts",
		lang: "ts",
		repository: "https://github.com/BabylonJS/Babylon.js",
		revision: "a6bf2aab455e2c5edd79f1810b95a77d92292046",
		upstreamPath: "packages/dev/core/src/Rendering/renderingManager.ts",
		license: "Apache-2.0",
		url: "https://raw.githubusercontent.com/BabylonJS/Babylon.js/a6bf2aab455e2c5edd79f1810b95a77d92292046/packages/dev/core/src/Rendering/renderingManager.ts",
		bytes: 89_457,
		sha256: "81096a76249c726d687a1d5e068ebc727e5e13f853320026799841c928125cf8",
	},
	{
		id: "vite-ts",
		label: "Vite config.ts",
		lang: "ts",
		repository: "https://github.com/vitejs/vite",
		revision: "e89f649086e1fe3b5a8fa73185bffafdae01ed41",
		upstreamPath: "packages/vite/src/node/config.ts",
		license: "MIT",
		url: "https://raw.githubusercontent.com/vitejs/vite/e89f649086e1fe3b5a8fa73185bffafdae01ed41/packages/vite/src/node/config.ts",
		bytes: 92_564,
		sha256: "3d5677a66f19df8367f0e3245d4d2d4c0b56e37157b6f419104342a8c5107029",
	},
	{
		id: "vitest-ts",
		label: "Vitest core.ts",
		lang: "ts",
		repository: "https://github.com/vitest-dev/vitest",
		revision: "eb03e649296d7eb08716bb824542d7056e13d74d",
		upstreamPath: "packages/vitest/src/node/core.ts",
		license: "MIT",
		url: "https://raw.githubusercontent.com/vitest-dev/vitest/eb03e649296d7eb08716bb824542d7056e13d74d/packages/vitest/src/node/core.ts",
		bytes: 67_272,
		sha256: "a70c89bce8e2651fe267f7aa3560941418548af3da8017f8356c73a470a9e3f6",
	},
	{
		id: "vue-core-ts",
		label: "Vue Suspense.ts",
		lang: "ts",
		repository: "https://github.com/vuejs/core",
		revision: "c4718f17f1b168317f326c916419ca26696ffced",
		upstreamPath: "packages/runtime-core/src/components/Suspense.ts",
		license: "MIT",
		url: "https://raw.githubusercontent.com/vuejs/core/c4718f17f1b168317f326c916419ca26696ffced/packages/runtime-core/src/components/Suspense.ts",
		bytes: 37_639,
		sha256: "b7bda3f5875f5592912859b9d83977d4be01b95af38d4dcac9df7b8a52700396",
	},
	{
		id: "zod-ts",
		label: "Zod compile.ts",
		lang: "ts",
		repository: "https://github.com/colinhacks/zod",
		revision: "e3309646b9165cffa3e0af305d9c01f6167bc2da",
		upstreamPath: "packages/zod/src/v4/core/compile.ts",
		license: "MIT",
		url: "https://raw.githubusercontent.com/colinhacks/zod/e3309646b9165cffa3e0af305d9c01f6167bc2da/packages/zod/src/v4/core/compile.ts",
		bytes: 113_829,
		sha256: "a44029d63c1b9e0f6074125df74c40cd53236b9afe49f6f433bb2b0090f817f8",
	},
	{
		id: "drizzle-orm-ts",
		label: "Drizzle ORM dialect.ts",
		lang: "ts",
		repository: "https://github.com/drizzle-team/drizzle-orm",
		revision: "3bcb6a27ec1f4f1602aeeb0af2f5aec61010d72d",
		upstreamPath: "drizzle-orm/src/gel-core/dialect.ts",
		license: "Apache-2.0",
		url: "https://raw.githubusercontent.com/drizzle-team/drizzle-orm/3bcb6a27ec1f4f1602aeeb0af2f5aec61010d72d/drizzle-orm/src/gel-core/dialect.ts",
		bytes: 45_788,
		sha256: "820e874fccded16beb3730f978e87b1d3edceb0b04b0f32ae6e37213308e2c96",
	},
	{
		id: "prisma-ts",
		label: "Prisma collection.ts",
		lang: "ts",
		repository: "https://github.com/prisma/prisma",
		revision: "abc90cb7e82095c98a0d5c6d52db60b5b55cf0a0",
		upstreamPath: "packages/3-extensions/sql-orm-client/src/collection.ts",
		license: "Apache-2.0",
		url: "https://raw.githubusercontent.com/prisma/prisma/abc90cb7e82095c98a0d5c6d52db60b5b55cf0a0/packages/3-extensions/sql-orm-client/src/collection.ts",
		bytes: 104_568,
		sha256: "af710bdf01d47e4f0236ede86ead2eed708d050e440faf9a745d5fd907365de3",
	},
	{
		id: "excalidraw-ts",
		label: "Excalidraw interactiveScene.ts",
		lang: "ts",
		repository: "https://github.com/excalidraw/excalidraw",
		revision: "9743fa54f920249a594305c9306e8204b6dbeaf7",
		upstreamPath: "packages/excalidraw/renderer/interactiveScene.ts",
		license: "MIT",
		url: "https://raw.githubusercontent.com/excalidraw/excalidraw/9743fa54f920249a594305c9306e8204b6dbeaf7/packages/excalidraw/renderer/interactiveScene.ts",
		bytes: 63_016,
		sha256: "7bc5bebc1813db57dd3a225a015048f73d831ba555a012a9f988f5ceebfaabaf",
	},
	{
		id: "typescript-lib-dom",
		label: "TypeScript lib.dom.d.ts",
		lang: "ts",
		sourceType: "script",
		repository: "https://github.com/microsoft/typescript-go",
		revision: "715a8bf8d11b6ffac48be74167ea8caefa09e7a7",
		upstreamPath: "tsc/internal/bundled/libs/lib.dom.d.ts",
		license: "Apache-2.0",
		url: "https://raw.githubusercontent.com/microsoft/typescript-go/715a8bf8d11b6ffac48be74167ea8caefa09e7a7/tsc/internal/bundled/libs/lib.dom.d.ts",
		bytes: 2_399_570,
		sha256: "2f8c8d9e23d03e00c353412f5b2be3b1fd893290fc0976ad2229681bb7d46a35",
	},
	{
		id: "react-router-tsx",
		label: "React Router lib.tsx",
		lang: "tsx",
		repository: "https://github.com/remix-run/react-router",
		revision: "0cdfce8f8ce17b8cacf7fdc5ce1cdb09d16237ea",
		upstreamPath: "packages/react-router/lib/dom/lib.tsx",
		license: "MIT",
		url: "https://raw.githubusercontent.com/remix-run/react-router/0cdfce8f8ce17b8cacf7fdc5ce1cdb09d16237ea/packages/react-router/lib/dom/lib.tsx",
		bytes: 111_764,
		sha256: "f4081f7a176e00c7be54b377c87fbb62dc83eb4166e2757d93a10c2d646fe01a",
	},
	{
		id: "sentry-tsx",
		label: "Sentry routes.tsx",
		lang: "tsx",
		repository: "https://github.com/getsentry/sentry",
		revision: "2bb7ce6c2407a8a6c37aecd4501f9c804b3e31fe",
		upstreamPath: "static/app/router/routes.tsx",
		license: "FSL-1.1-Apache-2.0",
		url: "https://raw.githubusercontent.com/getsentry/sentry/2bb7ce6c2407a8a6c37aecd4501f9c804b3e31fe/static/app/router/routes.tsx",
		bytes: 102_624,
		sha256: "aa0ae4118521074ccbc1168e5ce89132a200958c9cb2f791ef97ce8655e110e6",
	},
	{
		id: "excalidraw-tsx",
		label: "Excalidraw actionProperties.tsx",
		lang: "tsx",
		repository: "https://github.com/excalidraw/excalidraw",
		revision: "9743fa54f920249a594305c9306e8204b6dbeaf7",
		upstreamPath: "packages/excalidraw/actions/actionProperties.tsx",
		license: "MIT",
		url: "https://raw.githubusercontent.com/excalidraw/excalidraw/9743fa54f920249a594305c9306e8204b6dbeaf7/packages/excalidraw/actions/actionProperties.tsx",
		bytes: 84_712,
		sha256: "bc109a5efeb99feda3a68e67731c912ec6403747d818d8c53fa1a63a5734c4e1",
	},
];

export function corpusCachePath(corpus) {
	const extension = path.extname(corpus.upstreamPath);
	const fileName = `${corpus.id}-${corpus.sha256}${extension}`;
	return path.join(CACHE_DIRECTORY, fileName);
}

export function readCorpus(corpus) {
	const cachePath = corpusCachePath(corpus);
	let buffer;
	try {
		buffer = readFileSync(cachePath);
	} catch (error) {
		if (error.code === "ENOENT") {
			throw new Error(`Missing benchmark corpus ${corpus.id}. Run \`mise run bench:prepare\` first.`);
		}
		throw error;
	}

	verifyCorpus(corpus, buffer, cachePath);
	return buffer;
}

export function verifyCorpus(corpus, buffer, source) {
	if (buffer.length !== corpus.bytes) {
		throw new Error(`${corpus.id} from ${source} has ${buffer.length} bytes; expected ${corpus.bytes}`);
	}

	const digest = createHash("sha256").update(buffer).digest("hex");
	if (digest !== corpus.sha256) {
		throw new Error(`${corpus.id} from ${source} has SHA-256 ${digest}; expected ${corpus.sha256}`);
	}
}
