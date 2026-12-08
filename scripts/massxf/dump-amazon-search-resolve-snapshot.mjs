#!/usr/bin/env node
import { buildSearchAsinIndex, resolveSearchQuery } from '../../src/lib/amazonSearchResolve.mjs';
import {
	listAmazonSearchProjectQueries,
	snapshotKey,
} from './amazon-search-project-queries.mjs';

const index = buildSearchAsinIndex();
const resolutions = {};
for (const { lang, query } of listAmazonSearchProjectQueries()) {
	resolutions[snapshotKey(lang, query)] = resolveSearchQuery(query, index);
}
process.stdout.write(JSON.stringify(resolutions));