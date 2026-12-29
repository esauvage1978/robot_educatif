/**
 * Paragraphes éditoriaux des fiches /error/ (causes, prévention, FAQ, intro étapes).
 * Chaque langue publiée (de, es, it, nl) a son propre texte — pas de repli silencieux sur l’anglais.
 */

/** @typedef {'fr'|'en'|'de'|'es'|'it'|'nl'} EditorialLang */

export const ERROR_EDITORIAL_LANGS = ['de', 'es', 'it', 'nl'];

/**
 * @param {EditorialLang} lang
 * @param {{ productLabel: string, brandName: string, code: string, symFirst: string, stacks: string, mains: boolean, robot: boolean }} ctx
 */
export function buildCauseParagraphsForLang(lang, ctx) {
	const { productLabel, brandName, code, symFirst, stacks, mains, robot } = ctx;
	const device = productLabel || brandName;
	const packs = {
		de: [
			`Auf ${device} bedeutet « ${code} » meist, dass Netzwerk, Stromversorgung oder App-Einstellungen nicht mehr zum ursprünglichen Setup passen. Typisch: ${symFirst}`,
			`Vor einem Werksreset notieren Sie Änderungen: Router-Tausch, VLAN, Zigbee-Kanal oder Wechsel Zigbee2MQTT ↔ ZHA. Genau solche Migrationen tauchen oft im ${brandName}-Support auf.`,
			mains
				? `Unterputzmodule an 230 V scheitern häufig an zu geringer LED-Last, fehlendem Neutralleiter oder lockeren Klemmen. Sicherung im Verteiler ausschalten und Spannungsfreiheit prüfen — niemals unter Spannung arbeiten.`
				: robot
					? `Lernroboter in Klasse oder zu Hause: falscher COM-Port, reines Lade-USB-Kabel, offener Seriellmonitor beim Flashen oder invertierte Motorpolarität in mBlock sind die üblichen Ursachen.`
					: `Bei Funk (${stacks || 'Zigbee / Wi-Fi'}): Reichweite (niedriger LQI), überlasteter Coordinator, veraltete Firmware/Converter und Geistergeräte in der Oberfläche.`,
			`Gleichen Sie Log-Zeitstempel mit der Aktion ab (Kopplung, Automation, Batteriewechsel). So unterscheiden Sie Zigbee-Timeouts von WLAN- oder Cloud-Ausfällen.`,
			`Kommt der Fehler nach einer Stromunterbrechung zurück, zuerst Versorgung und Funk-Router prüfen, bevor Sie ${device} zurücksetzen — ein Reset kann Kalibrierungen löschen.`,
			`Vergleichen Sie mit dem Fehlercode-Index der Seite: ähnliche Meldungen bei Sonoff, Shelly, Homey oder Arduino/mBot deuten oft auf dieselbe Netz- oder Stromklasse hin.`,
		],
		es: [
			`En ${device}, « ${code} » suele indicar que la red, la alimentación o la app ya no coinciden con cómo se instaló el equipo. Patrón habitual: ${symFirst}`,
			`Antes de un reset de fábrica, anote cambios recientes: router, VLAN, canal Zigbee o paso de Zigbee2MQTT a ZHA (o al revés). Esas migraciones explican muchos hilos de soporte de ${brandName}.`,
			mains
				? `Los micromódulos a 230 V fallan a menudo por carga LED marginal, neutro ausente o bornes flojos. Corte el magnetotérmico y compruebe ausencia de tensión antes de abrir la caja empotrada.`
				: robot
					? `Los robots educativos fallan por motivos sencillos: puerto COM incorrecto, cable USB solo de carga, monitor serie abierto o polaridad de motor invertida en mBlock.`
					: `En radio (${stacks || 'Zigbee / Wi-Fi'}), revise alcance (LQI bajo), coordinador saturado, firmware obsoleto y dispositivos fantasma aún emparejados.`,
			`Cruce la hora del registro con lo que estaba haciendo (emparejar, automatización, despertar a pilas). Así separa timeouts Zigbee de caídas Wi-Fi o cloud.`,
			`Si el fallo vuelve tras un corte, revise alimentación y routers radio antes de resetear ${device}; un reset puede borrar calibraciones útiles.`,
			`Consulte el índice de códigos del sitio: un texto parecido en otra marca (Sonoff, Shelly, Homey, Arduino/mBot) apunta a menudo al mismo tipo de fallo de red o alimentación.`,
		],
		it: [
			`Su ${device}, « ${code} » indica di solito che rete, alimentazione o impostazioni app non corrispondono più all’installazione originale. Schema tipico: ${symFirst}`,
			`Prima di un reset di fabbrica, annotate cambi recenti: router, VLAN, canale Zigbee o passaggio Zigbee2MQTT ↔ ZHA. Queste migrazioni compaiono spesso nel supporto ${brandName}.`,
			mains
				? `I micromoduli a 230 V falliscono spesso per carico LED insufficiente, neutro assente o morsetti allentati. Interrompete il magnetotermico e verificate assenza di tensione prima di aprire la scatola.`
				: robot
					? `I robot didattici falliscono per motivi banali: porta COM sbagliata, cavo USB solo ricarica, monitor seriale aperto o polarità motore invertita in mBlock.`
					: `Sul wireless (${stacks || 'Zigbee / Wi-Fi'}), controllate portata (LQI basso), coordinatore saturo, firmware obsoleto e dispositivi fantasma ancora accoppiati.`,
			`Allineate l’orario dei log con l’azione (associazione, automazione, risveglio a batteria). Così distinguete timeout Zigbee da cadute Wi-Fi o cloud.`,
			`Se il guasto torna dopo un black-out, verificate alimentazione e router radio prima di resettare ${device}: un reset può cancellare calibrazioni utili.`,
			`Incrociate con l’indice codici errore del sito: messaggi simili su altre marche (Sonoff, Shelly, Homey, Arduino/mBot) indicano spesso la stessa classe di guasto rete o alimentazione.`,
		],
		nl: [
			`Op ${device} betekent « ${code} » meestal dat netwerk, voeding of app-instellingen niet meer overeenkomen met de oorspronkelijke setup. Typisch beeld: ${symFirst}`,
			`Noteer vóór een fabrieksreset recente wijzigingen: routerwissel, VLAN, Zigbee-kanaal of overstap Zigbee2MQTT ↔ ZHA. Zulke migraties staan centraal in veel ${brandName}-supportthreads.`,
			mains
				? `Inbouwmodules op 230 V falen vaak door te lage LED-last, ontbrekende nul of losse klemmen. Zet de groepsschakelaar uit en controleer spanningsvrijheid — nooit onder spanning werken.`
				: robot
					? `Educatierobots falen meestal door een verkeerde COM-poort, een oplaad-only USB-kabel, een open seriële monitor tijdens flashen of omgekeerde motorpolariteit in mBlock.`
					: `Bij draadloos (${stacks || 'Zigbee / Wi-Fi'}): bereik (lage LQI), overbelaste coordinator, verouderde firmware/converter en spookapparaten in de UI.`,
			`Leg logtijden naast de handeling (koppelen, automatisering, batterij-wake-up). Zo scheidt u Zigbee-time-outs van Wi-Fi- of cloudstoringen.`,
			`Komt de storing terug na stroomuitval, controleer eerst voeding en radio-routers vóór u ${device} reset — een reset kan nuttige kalibraties wissen.`,
			`Vergelijk met de foutcode-index op de site: gelijkaardige meldingen bij Sonoff, Shelly, Homey of Arduino/mBot wijzen vaak op dezelfde net- of voedingsklasse.`,
		],
	};
	return packs[lang] ?? [];
}

/**
 * @param {EditorialLang} lang
 * @param {{ productLabel: string, brandName: string, code: string }} ctx
 */
export function buildPreventionParagraphsForLang(lang, ctx) {
	const { productLabel, brandName, code } = ctx;
	const device = productLabel || brandName;
	const packs = {
		de: [
			`Nach erfolgreicher Reparatur Firmware-Version, Zigbee-Kanal, VLAN und Position strombetriebener Router festhalten. Screenshots aus Hersteller-App oder Home Assistant sparen beim nächsten Vorfall Zeit.`,
			`Vierteljährliche Pflege: Sensorbatterien, Home-Assistant-Festplatte, Backups und gelöschte Hardware aus der UI entfernen. So bleibt « ${code} » auf ${device} seltener.`,
			`Link zu dieser Fiche und zum Fehlercode-Hub behalten. Bei unklarem 230-V-Kabel oder Garantie: stoppen und offiziellen Support nutzen statt riskanter Experimente.`,
			`Bei selbst gehostetem Home Assistant Recorder-Speicher und CPU-Last während Updates im Blick behalten — eine volle SQLite-Datenbank kann Timeouts erzeugen, die nach Zigbee- oder WLAN-Ausfällen aussehen.`,
		],
		es: [
			`Cuando vuelva a funcionar, anote versiones de firmware, canal Zigbee, VLAN y ubicación de routers enchufados. Capturas de la app o de Home Assistant ahorran tiempo en el siguiente incidente.`,
			`Mantenimiento trimestral: pilas de sensores, espacio en disco de Home Assistant, copias y hardware retirado eliminado de la interfaz. Así « ${code} » reaparece menos en ${device}.`,
			`Guarde el enlace a esta ficha y al índice de códigos. Si el cableado 230 V o la garantía no están claros, pare y use soporte oficial en lugar de suposiciones arriesgadas.`,
			`En Home Assistant autoalojado, controle espacio del Recorder y CPU en actualizaciones: una base SQLite llena puede provocar timeouts que imitan fallos Zigbee o Wi-Fi.`,
		],
		it: [
			`Dopo la risoluzione, annotate versioni firmware, canale Zigbee, VLAN e posizione dei router su presa. Screenshot da app o Home Assistant accelerano il prossimo intervento.`,
			`Manutenzione trimestrale: batterie sensori, spazio disco Home Assistant, backup ed eliminazione hardware rimosso dall’interfaccia. Così « ${code} » torna meno spesso su ${device}.`,
			`Tenete il link a questa scheda e all’hub codici errore. Se cablaggio 230 V o garanzia non sono chiari, fermatevi e usate il supporto ufficiale invece di tentativi rischiosi.`,
			`Su Home Assistant self-hosted, monitorate spazio Recorder e carico CPU negli aggiornamenti: un database SQLite pieno può causare timeout simili a guasti Zigbee o Wi-Fi.`,
		],
		nl: [
			`Noteer na een geslaagde fix firmwareversies, Zigbee-kanaal, VLAN en waar netvoedingsrouters staan. Screenshots uit de app of Home Assistant helpen bij het volgende incident.`,
			`Kwartaalonderhoud: sensorbatterijen, schijfruimte Home Assistant, back-ups en verwijderde hardware uit de UI halen. Zo komt « ${code} » minder terug op ${device}.`,
			`Bewaar de link naar deze fiche en de foutcode-hub. Bij onduidelijke 230 V-bekabeling of garantie: stoppen en officiële support gebruiken in plaats van gokwerk.`,
			`Op self-hosted Home Assistant: Recorder-schijfgebruik en CPU tijdens updates in de gaten houden — een volle SQLite-database kan time-outs geven die op Zigbee- of Wi-Fi-storingen lijken.`,
		],
	};
	return packs[lang] ?? [];
}

/**
 * @param {EditorialLang} lang
 * @param {{ entry: object, pickLocalized: (v: unknown, l: string) => string, splitFixSteps: (t: string) => string[], stripMdBold: (t: string) => string, firstSentence: (t: string) => string }} helpers
 * @param {{ productLabel: string, brandName: string, code: string }} ctx
 */
export function buildDefaultFaqForLang(lang, helpers, ctx) {
	const { entry, pickLocalized, splitFixSteps, stripMdBold, firstSentence } = helpers;
	const { productLabel, brandName, code } = ctx;
	const device = productLabel || brandName;
	const symptoms = stripMdBold(
		typeof entry.symptoms === 'object'
			? pickLocalized(entry.symptoms, lang)
			: String(entry.symptoms || ''),
	);
	const fix = stripMdBold(
		typeof entry.fix === 'object' ? pickLocalized(entry.fix, lang) : String(entry.fix || ''),
	);
	const caution = stripMdBold(
		entry.caution
			? typeof entry.caution === 'object'
				? pickLocalized(entry.caution, lang)
				: String(entry.caution)
			: '',
	);
	const sav = stripMdBold(
		entry.savNote
			? typeof entry.savNote === 'object'
				? pickLocalized(entry.savNote, lang)
				: String(entry.savNote)
			: '',
	);
	const time = pickLocalized(entry.time, lang) || entry.time;
	const symFaq =
		symptoms.split(/(?<=[.!?])\s+/).length > 1
			? symptoms.split(/(?<=[.!?])\s+/).slice(1).join(' ').trim()
			: firstSentence(
					{
						de: `Der Code erscheint in App oder Logs, wenn die Konfiguration nicht mehr zum Gerät passt.`,
						es: `El código aparece en la app o registros cuando la configuración ya no encaja con el dispositivo.`,
						it: `Il codice compare in app o log quando la configurazione non corrisponde più al dispositivo.`,
						nl: `De code verschijnt in de app of logs wanneer de configuratie niet meer bij het apparaat past.`,
					}[lang] || '',
				);

	const packs = {
		de: [
			{ question: `Was bedeutet « ${code} » auf ${device}?`, answer: symFaq },
			{ question: `Was soll ich zuerst versuchen?`, answer: splitFixSteps(fix)[0] || fix },
			{
				question: `Soll ich den Hersteller-Support kontaktieren?`,
				answer:
					sav ||
					(caution
						? `${caution} Bei Garantie zuerst offiziellen Support nutzen, bevor Sie das Gehäuse öffnen.`
						: `Wenn die Schritte oben zweimal scheitern, ${brandName}-Support mit Fotos und Firmware-Version kontaktieren.`),
			},
			{
				question: `Wie lange dauert die Fehlersuche?`,
				answer: `Planen Sie etwa ${time} für eine methodische Prüfung (Schwierigkeit ${entry.difficulty}/5).`,
			},
		],
		es: [
			{ question: `¿Qué significa « ${code} » en ${device}?`, answer: symFaq },
			{ question: `¿Qué debo probar primero?`, answer: splitFixSteps(fix)[0] || fix },
			{
				question: `¿Debo contactar con soporte del fabricante?`,
				answer:
					sav ||
					(caution
						? `${caution} Si está en garantía, use soporte oficial antes de abrir el equipo.`
						: `Si los pasos anteriores fallan dos veces, contacte con soporte ${brandName} con fotos y versión de firmware.`),
			},
			{
				question: `¿Cuánto tarda la resolución?`,
				answer: `Cuente unos ${time} para un diagnóstico ordenado (dificultad ${entry.difficulty}/5).`,
			},
		],
		it: [
			{ question: `Cosa significa « ${code} » su ${device}?`, answer: symFaq },
			{ question: `Cosa provare per primo?`, answer: splitFixSteps(fix)[0] || fix },
			{
				question: `Devo contattare l’assistenza del produttore?`,
				answer:
					sav ||
					(caution
						? `${caution} Se in garanzia, usate il supporto ufficiale prima di aprire il dispositivo.`
						: `Se i passi sopra falliscono due volte, contattate il supporto ${brandName} con foto e versione firmware.`),
			},
			{
				question: `Quanto tempo serve per la risoluzione?`,
				answer: `Prevedete circa ${time} per una verifica metodica (difficoltà ${entry.difficulty}/5).`,
			},
		],
		nl: [
			{ question: `Wat betekent « ${code} » op ${device}?`, answer: symFaq },
			{ question: `Wat moet ik eerst proberen?`, answer: splitFixSteps(fix)[0] || fix },
			{
				question: `Moet ik de fabrikant-support contacteren?`,
				answer:
					sav ||
					(caution
						? `${caution} Bij garantie: eerst officiële support, open het apparaat niet zomaar.`
						: `Als bovenstaande stappen twee keer falen, neem contact op met ${brandName}-support met foto’s en firmwareversie.`),
			},
			{
				question: `Hoelang duurt het oplossen?`,
				answer: `Reken op ongeveer ${time} voor een gestructureerde check (moeilijkheid ${entry.difficulty}/5).`,
			},
		],
	};
	return (packs[lang] ?? []).map((item) => ({
		question: item.question,
		answer: stripMdBold(item.answer),
	}));
}

/**
 * @param {EditorialLang | 'fr' | 'en'} lang
 * @param {{ time: string, tools: string }} ctx
 */
export function buildStepsIntroForLang(lang, ctx) {
	const { time, tools } = ctx;
	const lines = {
		fr: `Prévoyez ${time} et ${tools || 'les outils adaptés'}. Cochez chaque étape avant de passer à la suivante pour éviter les régressions (surtout sur Zigbee où un appairage partiel crée des doublons).`,
		en: `Allow about ${time} and gather ${tools || 'the right tools'}. Check off each step—partial Zigbee interviews create ghost devices.`,
		de: `Planen Sie etwa ${time} und ${tools || 'das passende Werkzeug'}. Haken Sie jeden Schritt ab — unvollständige Zigbee-Interviews erzeugen Geistergeräte.`,
		es: `Reserve unos ${time} y ${tools || 'las herramientas adecuadas'}. Marque cada paso: entrevistas Zigbee a medias crean dispositivos fantasma.`,
		it: `Prevedete circa ${time} e ${tools || 'gli strumenti giusti'}. Spuntate ogni passo — interview Zigbee incomplete creano dispositivi fantasma.`,
		nl: `Reken op ${time} en ${tools || 'het juiste gereedschap'}. Vink elke stap af — halve Zigbee-interviews maken spookapparaten.`,
	};
	return lines[lang] ?? lines.en;
}