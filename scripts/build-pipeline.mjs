#!/usr/bin/env node
/**
 * Pipeline de build unique (Phase 1) : Astro → marchés / affiliés → sitemap → Pagefind → vérifs.
 * Chaque script n’est exécuté qu’une fois (plus de doublons build:site + build:all).
 */
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = "dist";
const SITE = "https://robot-educatif.info";
const GO_SITE = "robot-educatif.info";

function run(label, cmd, args, extraEnv = {}) {
	console.log(`\n[build] ${label}`);
	const r = spawnSync(cmd, args, {
		cwd: root,
		stdio: "inherit",
		shell: false,
		env: { ...process.env, ...extraEnv },
	});
	if (r.status !== 0) {
		console.error(`[build] FAILED: ${label} (exit ${r.status ?? r.signal})`);
		process.exit(r.status ?? 1);
	}
}

function node(script, ...args) {
	run(script, process.execPath, [path.join(root, "scripts", script), ...args]);
}

/** @type {Array<{ label: string, fn: () => void }>} */
const STEPS = [
	{ label: "check-duel-guide-locales", fn: () => node("check-duel-guide-locales.mjs") },
	{
		label: "astro build",
		fn: () => {
			const astroCli = path.join(root, "node_modules", "astro", "bin", "astro.mjs");
			run("astro build", process.execPath, [astroCli, "build"], { ASTRO_BASE: "" });
		},
	},
	{ label: "verify-domotique-shell-i18n", fn: () => node("verify-domotique-shell-i18n.mjs") },
	{ label: "verify-domotique-tool-layout-static", fn: () => node("verify-domotique-tool-layout-static.mjs") },
	{ label: "verify-robot-tool-layout-static", fn: () => node("verify-robot-tool-layout-static.mjs") },
	{ label: "check-product-jsonld", fn: () => node("check-product-jsonld.mjs", dist) },
	{ label: "rewrite-relative-assets", fn: () => node("rewrite-relative-assets.mjs") },
	{ label: "ensure-inline-css-live-parity", fn: () => node("ensure-inline-css-live-parity.mjs", dist) },
	{
		label: "write-404-stats-tracker",
		fn: () => run("write-404-stats-tracker", process.execPath, [path.join(root, "scripts/write-404-stats-tracker.mjs")], {
			ASTRO_BASE: "",
		}),
	},
	{ label: "verify-blog-routes", fn: () => node("verify-blog-routes.mjs") },
	{ label: "mirror-en-to-uk-ca", fn: () => node("mirror-en-to-uk-ca.mjs", dist) },
	{ label: "apply-owner-pilots-dist", fn: () => node("apply-owner-pilots-dist.mjs", dist) },
	{ label: "uk-ca-geo", fn: () => node("uk-ca-geo.mjs", dist, "--site", SITE) },
	{ label: "apply-go-table-live-reference", fn: () => node("apply-go-table-live-reference.mjs") },
	{ label: "sanitize-go-table", fn: () => node("sanitize-go-table.mjs") },
	{ label: "verify-go-table-awin", fn: () => node("verify-go-table-awin.mjs") },
	{ label: "apply-amazon-asin-pays", fn: () => node("apply-amazon-asin-pays.mjs", dist, "--site", "robot_educatif") },
	{ label: "go-links (1/2)", fn: () => node("go-links.mjs", dist, "--site", GO_SITE) },
	{ label: "retarget-go-uk-ca", fn: () => node("retarget-go-uk-ca.mjs", dist) },
	{ label: "go-links (2/2)", fn: () => node("go-links.mjs", dist, "--site", GO_SITE) },
	{ label: "patch-anglo-post-go", fn: () => node("patch-anglo-post-go.mjs", dist) },
	{ label: "emit-go-legacy-pages", fn: () => node("emit-go-legacy-pages.mjs", dist) },
	{ label: "apply-go-table-search-dp", fn: () => node("apply-go-table-search-dp.mjs") },
	{ label: "sync-legacy-alias-urls", fn: () => node("sync-legacy-alias-urls.mjs") },
	{ label: "apply-amazon-tags-site", fn: () => node("apply-amazon-tags-site.mjs", dist, "--site", "robot_educatif") },
	{
		label: "massxf/postbuild",
		fn: () =>
			run("massxf/postbuild", process.execPath, [path.join(root, "scripts/massxf/postbuild.mjs")]),
	},
	{
		label: "live-sync/refresh-touched-src-snapshots",
		fn: () =>
			run("live-sync/refresh", process.execPath, [
				path.join(root, "scripts/live-sync/refresh-touched-src-snapshots.mjs"),
				dist,
			]),
	},
	{
		label: "live-sync/run",
		fn: () =>
			run("live-sync/run", process.execPath, [path.join(root, "scripts/live-sync/run.mjs")], {
				LIVE_SYNC_SKIP_PIP: "1",
			}),
	},
	{ label: "mirror-fr-to-fr-ca", fn: () => node("mirror-fr-to-fr-ca.mjs", dist) },
	{ label: "fix-fr-ca-relative-assets", fn: () => node("fix-fr-ca-relative-assets.mjs", dist) },
	{ label: "retarget-go-uk-ca (post fr-CA)", fn: () => node("retarget-go-uk-ca.mjs", dist) },
	{ label: "patch-market-titles-dist", fn: () => node("patch-market-titles-dist.mjs", dist) },
	{ label: "fix-og-placeholder-dist", fn: () => node("fix-og-placeholder-dist.mjs", dist) },
	{ label: "apply-noindex-follow-dist", fn: () => node("apply-noindex-follow-dist.mjs", dist) },
	{ label: "prune-sitemap-deindexed", fn: () => node("prune-sitemap-deindexed.mjs", dist) },
	{ label: "extend-sitemap-uk-ca", fn: () => node("extend-sitemap-uk-ca.mjs", dist) },
	{ label: "extend-sitemap-fr-ca", fn: () => node("extend-sitemap-fr-ca.mjs", dist) },
	{ label: "prune-sitemap-redirected-paths", fn: () => node("prune-sitemap-redirected-paths.mjs", dist) },
	{ label: "sync-sitemap-indexable-dist", fn: () => node("sync-sitemap-indexable-dist.mjs", dist) },
	{ label: "sync-hreflang-dist", fn: () => node("sync-hreflang-dist.mjs", dist) },
	{ label: "sitemap-hreflang", fn: () => node("sitemap-hreflang.mjs", dist) },
	{ label: "tag-pagefind-market-dist", fn: () => node("tag-pagefind-market-dist.mjs", dist) },
	{ label: "prepare-pagefind-index-dist", fn: () => node("prepare-pagefind-index-dist.mjs", dist) },
	{ label: "run-pagefind", fn: () => node("run-pagefind.mjs") },
	{ label: "apply-search-pagefind-dist", fn: () => node("apply-search-pagefind-dist.mjs", dist) },
	{ label: "fix-internal-links-nav-overflow", fn: () => node("fix-internal-links-nav-overflow.mjs", dist) },
	{ label: "sync-referenced-go-table", fn: () => node("sync-referenced-go-table.mjs", dist) },
	{ label: "verify-go-table-awin (final)", fn: () => node("verify-go-table-awin.mjs") },
	{ label: "emit-go-table-php", fn: () => node("emit-go-table-php.mjs", dist, "--site", GO_SITE) },
	{ label: "verify-go-legacy-dist", fn: () => node("verify-go-legacy-dist.mjs", dist) },
	{ label: "verify-zero-direct-amazon-dist", fn: () => node("verify-zero-direct-amazon-dist.mjs", dist) },
	{ label: "verify-amazon-anglo-dist", fn: () => node("verify-amazon-anglo-dist.mjs", dist) },
	{ label: "verify-sitemap-live-coverage", fn: () => node("verify-sitemap-live-coverage.mjs", dist) },
	{ label: "audit-maillage-dist", fn: () => node("audit-maillage-dist.mjs", dist, "--strict") },
	{ label: "verify-local-images-dist", fn: () => node("verify-local-images-dist.mjs", dist) },
	{ label: "verify-gsc-publication", fn: () => node("verify-gsc-publication.mjs", dist) },
	{ label: "check-go-ids-in-table", fn: () => node("check-go-ids-in-table.mjs", dist) },
	{ label: "ensure-body-rxm-dist", fn: () => node("ensure-body-rxm-dist.mjs", dist) },
	{
		label: "verify-gt-answer-refonte-grid",
		fn: () => node("verify-gt-answer-refonte-grid.mjs", dist),
	},
	{ label: "check-html-integrity", fn: () => node("check-html-integrity.mjs", dist) },
	{ label: "verify-rxm-dist", fn: () => node("massxf/verify-rxm-dist.mjs", dist) },
	{ label: "verify-no-legacy-rxm-layout", fn: () => node("verify-no-legacy-rxm-layout-dist.mjs", dist) },
	{ label: "gen-llms-full", fn: () => node("gen-llms-full.mjs") },
	{
		label: "verify-hreflang-sitemap.test",
		fn: () =>
			run(
				"verify-hreflang-sitemap.test",
				process.execPath,
				["--test", path.join(root, "scripts/verify-hreflang-sitemap.test.mjs")],
				{ HREFLANG_TEST_DIST: dist },
			),
	},
	{ label: "audit:site", fn: () => node("audit-site-5axes.mjs", dist) },
];

console.log("[build-pipeline] démarrage —", STEPS.length, "étapes");
const t0 = Date.now();
for (const step of STEPS) {
	step.fn();
}
console.log("\n[build-pipeline] terminé en", Math.round((Date.now() - t0) / 1000), "s");