/**
 * Chemins publics du lot L05 (tutoriels + index), hors fiches projet (voir lotL05SmartHomeProjectSlugs).
 */
import { SECTION_INDEX_PATHS } from './domotiqueSectionIndexes.mjs';

export const LOT_L05_SECTION_PATHS = [
	SECTION_INDEX_PATHS.rubrique.fr.replace(/\/rubrique\/$/, '/rubrique/esp32/'),
	SECTION_INDEX_PATHS['esp32-projects'].fr,
	SECTION_INDEX_PATHS['esp32-projects'].nl,
	SECTION_INDEX_PATHS['esp32-projects'].es,
	SECTION_INDEX_PATHS['esp32-projects'].it,
	SECTION_INDEX_PATHS['esp32-projects'].de,
	'/parcours-scratch-python-6-semaines/',
	'/tableau-reglages-capteurs-mbot2-depannage/',
];