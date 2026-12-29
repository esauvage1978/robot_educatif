#!/usr/bin/env node
/**
 * Charge les modules shell domotique : échec immédiat si une langue requise manque.
 */
import '../src/data/radioCoverageSimulator.mjs';
import '../src/data/smartHomeCompat.mjs';
import '../src/data/smartHomeSpareParts.mjs';
import '../src/data/domotiqueSectionIndexes.mjs';

console.log('[verify-domotique-shell-i18n] OK — shells et langues requis présents.');