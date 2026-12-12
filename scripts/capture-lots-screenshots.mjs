#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const OUT = '/cursor/stores/self/modele-5ans-fusion';
const DIST = path.resolve('dist');
const BASE = `file://${DIST}`;

const PAGES = [
	{ file: 'L01-fr-mbot2.png', path: '/mbot2-vs-cyberpi-comparatif/' },
	{ file: 'L01-uk-smart-home.png', path: '/uk/smart-home/smart-home-2027-home-assistant-homey-jeedom-alexa/' },
	{ file: 'L02-nl-lego.png', path: '/nl/mbot-vs-lego-robot/' },
	{ file: 'L02-ca-gifts.png', path: '/ca/robotics-gift-ideas-by-age/' },
	{ file: 'L03-uk-cyberpi.png', path: '/uk/makeblock-cyberpi-overview/' },
	{ file: 'L03-de-sphero.png', path: '/de/sphero-blueprint-robotics-test-modularer-roboter/' },
];

fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
for (const { file, path: p } of PAGES) {
	const url = `${BASE}${p}index.html`;
	await page.goto(url, { waitUntil: 'networkidle', timeout: 120000 });
	await page.screenshot({ path: path.join(OUT, file), fullPage: true });
	console.log('saved', file);
}
await browser.close();