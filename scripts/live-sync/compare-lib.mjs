import { createHash } from "node:crypto";

export const BASE = "https://robot-educatif.info";

export function stripNoise(html) {
	return html
		.toString("utf8")
		.replace(/\?nc=[^"'&)\s]+/g, "")
		.replace(/<lastmod>[^<]+<\/lastmod>/gi, "<lastmod></lastmod>")
		.replace(/<!-- [a-f0-9]{8,16} -->/g, "")
		.replace(/<meta name="generator" content="[^"]*">/gi, "")
		.replace(/dateModified":"[^"]+"/g, 'dateModified":""')
		.replace(/datePublished":"[^"]+"/g, 'datePublished":""')
		.replace(/<time datetime="[^"]+"/gi, '<time datetime=""')
		.replace(/\s+/g, " ")
		.trim();
}

export function equivalentAfterVolatile(local, live) {
	const ls = stripNoise(local);
	const lv = stripNoise(live);
	return createHash("sha256").update(ls).digest("hex") === createHash("sha256").update(lv).digest("hex");
}

export function classifyResidual(local, live, u) {
	if (equivalentAfterVolatile(local, live)) {
		return { status: "ok", cause: null };
	}
	const loc = local.toString("utf8");
	const liv = live.toString("utf8");
	const delta = loc.length - liv.length;
	const causes = [];
	if (/rubrique-hub-page|main\.rh/.test(loc) && /guide-tpl--refonte|gt-wrap/.test(liv)) {
		causes.push("rubrique_template_mismatch");
	}
	if (Math.abs(delta) < 4096) {
		causes.push("residual_whitespace_or_markup");
	}
	if (Math.abs(delta) >= 4096) {
		causes.push("content_or_layout_drift");
	}
	if (u.startsWith("/categorie/") && liv.length < 500) {
		causes.push("live_404_dist_only");
	}
	if (!causes.length) causes.push("content_or_layout_drift");
	return { status: "diff", cause: causes.join(", "), delta };
}

export function flatPath(p) {
	const stem = p.replace(/^\/|\/$/g, "").replace(/\//g, "__");
	return stem || "home";
}

export function pathFromFlat(fl) {
	if (fl === "home") return "/";
	return `/${fl.replace(/__/g, "/")}/`;
}