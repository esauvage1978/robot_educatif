#!/usr/bin/env node
/**
 * Compte les blocs communs du modèle dans dist/*.html
 */
import fs from 'node:fs';
import path from 'node:path';

const dist = process.argv[2] || 'dist';
const markers = {
	breadcrumb: /class="gt-breadcrumb"/,
	hero: /class="gt-hero/,
	readAlso: /class="editorial-read-also"|class="gt-readalso/,
	share: /class="rx-share|ShareBarVisuel|gt-engage/,
	follow: /class="follow-block"|class="rx-follow/,
	rating: /id="pr-widget"|class="pr-widget/,
	questionForm: /class="aqf-form"|ArticleQuestionForm/,
	answer30: /id="cat-answer"|class="gt-answer"/,
	points: /class="gt-points"/,
	faqAccordion: /class="gt-faq"|gt-fold--faq/,
};

function walk(dir, out = []) {
	if (!fs.existsSync(dir)) return out;
	for (const name of fs.readdirSync(dir)) {
		const p = path.join(dir, name);
		const st = fs.statSync(p);
		if (st.isDirectory()) walk(p, out);
		else if (name.endsWith('.html')) out.push(p);
	}
	return out;
}

const files = walk(dist);
const counts = Object.fromEntries(Object.keys(markers).map((k) => [k, 0]));

for (const file of files) {
	const html = fs.readFileSync(file, 'utf8');
	for (const [key, re] of Object.entries(markers)) {
		if (re.test(html)) counts[key]++;
	}
}

const report = {
	pages: files.length,
	counts,
	generatedAt: new Date().toISOString(),
};
console.log(JSON.stringify(report, null, 2));