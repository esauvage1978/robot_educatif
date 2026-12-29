/**
 * Paragraphes éditoriaux des fiches /error/ (causes, prévention, FAQ, intro étapes).
 */

/** @typedef {'fr'|'en'|'de'|'es'|'it'|'nl'} EditorialLang */

export const ERROR_EDITORIAL_LANGS = ['de', 'es', 'it', 'nl'];

function faqSymptomSupplement(symptoms, stripMdBold) {
	const parts = stripMdBold(symptoms)
		.trim()
		.split(/(?<=[.!?])\s+/)
		.filter((p) => p.length > 10);
	if (parts.length <= 1) return null;
	return parts.slice(1).join(' ').trim();
}

/**
 * @param {EditorialLang} lang
 * @param {{ productLabel: string, brandName: string, code: string, symFirst: string, stacks: string, mains: boolean, robot: boolean }} ctx
 */
export function buildCauseParagraphsForLang(lang, ctx) {
	const { productLabel, brandName, code, symFirst, stacks, mains, robot } = ctx;
	const device = productLabel || brandName;
	const packs = {
		de: [
			`Wenn bei ${device} die Meldung „${code}“ erscheint, passt die Umgebung meist nicht mehr zur ursprünglichen Installation: Netzwerk, Stromversorgung oder Einstellungen in der App. Häufig beobachten Anwender dabei Folgendes: ${symFirst}`,
			`Notieren Sie vor einem Werksreset alle jüngeren Änderungen, etwa einen Routerwechsel, VLAN-Regeln, einen anderen Zigbee-Kanal oder den Umstieg zwischen Zigbee2MQTT und ZHA. Genau solche Schritte stehen auch in den Support-Foren von ${brandName} im Mittelpunkt.`,
			mains
				? `Unterputzmodule am 230-V-Netz versagen oft wegen zu geringer LED-Last, fehlendem Neutralleiter oder lockeren Klemmen. Schalten Sie die zuständige Sicherung im Verteiler aus und prüfen Sie die Spannungsfreiheit, bevor Sie die Unterputzdose öffnen. Arbeiten Sie niemals unter Spannung.`
				: robot
					? `Im Unterricht oder zu Hause liegen die Ursachen bei Lernrobotern meist im Detail: ein falscher COM-Port, ein reines Ladekabel ohne Datenleitung, ein geöffnetes Terminal während des Flashens oder vertauschte Motorpolarität in mBlock.`
					: `Bei Funkverbindungen (${stacks || 'Zigbee oder WLAN'}) prüfen Sie die Reichweite (niedriger LQI), einen überlasteten Koordinator, veraltete Firmware oder Konverter sowie Geistergeräte, die in der Oberfläche noch geführt werden.`,
			`Vergleichen Sie die Zeitstempel in den Protokollen mit dem Zeitpunkt des Fehlers, etwa beim Koppeln, in einer Automation oder wenn ein batteriebetriebener Sensor aufwacht. So lassen sich Zigbee-Timeouts von WLAN- oder Cloudausfällen unterscheiden.`,
			`Kehrt die Störung nach einem Stromausfall zurück, kontrollieren Sie zuerst die Versorgung und die Funkrouter, bevor Sie ${device} zurücksetzen. Ein Werksreset kann erwünschte Kalibrierungen löschen.`,
			`Im Fehlercode-Index dieser Website finden Sie verwandte Meldungen: Treten ähnliche Texte bei Sonoff, Shelly, Homey oder Arduino/mBot auf, liegt oft dasselbe Störungsmuster in Netz oder Stromversorgung vor.`,
		],
		es: [
			`Cuando en ${device} aparece el mensaje «${code}», suele indicar que la red, la alimentación o la aplicación ya no coinciden con la instalación original. El síntoma más habitual es el siguiente: ${symFirst}`,
			`Antes de un restablecimiento de fábrica, anote los cambios recientes: sustitución del router, reglas VLAN, canal Zigbee o migración entre Zigbee2MQTT y ZHA. Ese tipo de reconfiguración aparece a menudo en las consultas de soporte de ${brandName}.`,
			mains
				? `Los micromódulos a 230 V fallan con frecuencia por carga LED insuficiente, ausencia de neutro o bornes flojos. Baje el magnetotérmico del circuito y compruebe que no hay tensión antes de abrir la caja empotrada. No trabaje nunca bajo tensión.`
				: robot
					? `En el aula o en casa, los robots educativos suelen fallar por motivos sencillos: puerto COM incorrecto, cable USB solo de carga, monitor serie abierto durante la carga del firmware o polaridad del motor invertida en mBlock.`
					: `En instalaciones inalámbricas (${stacks || 'Zigbee o Wi-Fi'}), revise el alcance (LQI bajo), un coordinador saturado, firmware o convertidores desactualizados y dispositivos fantasma que siguen emparejados en la interfaz.`,
			`Relacione la hora del registro con lo que estaba haciendo (emparejar, ejecutar una automatización o el despertar de un sensor a pilas). Así distinguirá los tiempos de espera Zigbee de una caída Wi-Fi o del servicio en la nube.`,
			`Si el fallo vuelve tras un corte de corriente, revise la alimentación y los repetidores inalámbricos antes de restablecer ${device}; un reset puede borrar calibraciones que conviene conservar.`,
			`Consulte el índice de códigos del sitio: mensajes parecidos en Sonoff, Shelly, Homey o Arduino/mBot suelen apuntar al mismo tipo de problema de red o de alimentación.`,
		],
		it: [
			`Quando ${device} mostra il messaggio «${code}», di solito rete, alimentazione o impostazioni dell’app non corrispondono più all’installazione originale. Il quadro tipico è il seguente: ${symFirst}`,
			`Prima di un reset di fabbrica, annotate le modifiche recenti: cambio router, regole VLAN, canale Zigbee o passaggio tra Zigbee2MQTT e ZHA. Migrazioni di questo tipo compaiono spesso nelle richieste di assistenza ${brandName}.`,
			mains
				? `I micromoduli a 230 V spesso non funzionano a causa di carico LED troppo basso, neutro assente o morsetti allentati. Staccate l’interruttore magnetotermico del quadro e verificate l’assenza di tensione prima di aprire la scatola. Non lavorate mai sotto tensione.`
				: robot
					? `A scuola o a casa i robot didattici smettono di funzionare per motivi banali: porta COM sbagliata, cavo USB solo per la ricarica, monitor seriale aperto durante il flash o polarità del motore invertita in mBlock.`
					: `Sul wireless (${stacks || 'Zigbee o Wi-Fi'}), controllate la portata (LQI basso), un coordinatore sovraccarico, firmware o converter obsoleti e dispositivi fantasma ancora accoppiati nell’interfaccia.`,
			`Confrontate l’orario dei log con l’azione in corso (associazione, automazione o risveglio di un sensore a batteria). Così distinguete i timeout Zigbee da cadute Wi-Fi o cloud.`,
			`Se il guasto riappare dopo un black-out, verificate alimentazione e router radio prima di resettare ${device}: un ripristino può cancellare calibrazioni utili.`,
			`Consultate l’indice dei codici errore del sito: messaggi simili su Sonoff, Shelly, Homey o Arduino/mBot indicano spesso lo stesso tipo di guasto su rete o alimentazione.`,
		],
		nl: [
			`Als op ${device} de melding ‘${code}’ verschijnt, sluiten netwerk, voeding of app-instellingen meestal niet meer aan op de oorspronkelijke installatie. Dit beeld zien we vaak: ${symFirst}`,
			`Noteer vóór een fabrieksreset recente wijzigingen: andere router, VLAN-regels, Zigbee-kanaal of de overstap tussen Zigbee2MQTT en ZHA. Zulke migraties komen geregeld terug op het supportforum van ${brandName}.`,
			mains
				? `Inbouwmodules op 230 V vallen vaak uit door te lage LED-last, een ontbrekende nul of losse klemmen. Zet de groepsschakelaar uit en controleer of de groep spanningsvrij is voordat u de inbouwdoos opent. Werk nooit onder spanning.`
				: robot
					? `Op school of thuis liggen problemen met leerrobots meestal aan een verkeerde COM-poort, een oplaadkabel zonder dataverbinding, een open seriële monitor tijdens het flashen of omgekeerde motorpolariteit in mBlock.`
					: `Bij draadloze installaties (${stacks || 'Zigbee of Wi-Fi'}) let u op het bereik (lage LQI), een overbelaste coördinator, verouderde firmware of converters en spookapparaten die nog in de interface staan.`,
			`Leg logtijden naast het moment van de storing: koppelen, een automatisering of het ontwaken van een batterijsensor. Zo onderscheidt u Zigbee-time-outs van Wi-Fi- of cloudstoringen.`,
			`Komt de storing terug na stroomuitval, controleer dan eerst voeding en Zigbee-routers op netstroom voordat u ${device} reset. Een reset wist soms nuttige kalibraties.`,
			`Vergelijk met de foutcode-index op de site: vergelijkbare meldingen bij Sonoff, Shelly, Homey of Arduino/mBot wijzen vaak op hetzelfde soort netwerk- of voedingsprobleem.`,
		],
	};
	const pack = packs[lang];
	if (!pack) throw new Error(`buildCauseParagraphsForLang: langue non gérée « ${lang} »`);
	return pack;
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
			`Wenn alles wieder läuft, notieren Sie Firmwarestände, Zigbee-Kanal, VLAN und die Position netzbetriebener Router. Screenshots aus der Hersteller-App oder Home Assistant helfen beim nächsten Mal.`,
			`Alle drei Monate lohnt ein kurzer Check: Sensorbatterien, freier Speicher auf dem Home-Assistant-Host, Backups und das Entfernen physisch ausgebauter Geräte aus der Oberfläche. Dann erscheint „${code}“ an ${device} seltener erneut.`,
			`Speichern Sie den Link zu diesem Artikel und zum Fehlercode-Überblick. Sind 230-V-Verdrahtung oder Garantie unklar, brechen Sie ab und nutzen Sie den offiziellen Support statt riskanter Versuche.`,
			`Bei selbst gehostetem Home Assistant sollten Sie den Speicher des Recorders und die CPU-Last während Updates im Auge behalten. Eine volle SQLite-Datenbank kann Zeitüberschreitungen erzeugen, die wie Zigbee- oder WLAN-Ausfälle aussehen.`,
		],
		es: [
			`Cuando el equipo vuelva a funcionar, anote versiones de firmware, canal Zigbee, VLAN y la ubicación de los enchufes Zigbee que hacen de repetidor. Las capturas de la aplicación o de Home Assistant ahorran tiempo en el siguiente incidente.`,
			`Cada trimestre conviene revisar pilas de sensores, espacio en disco del servidor Home Assistant, copias de seguridad y dispositivos retirados que aún figuren en la interfaz. Así «${code}» reaparece menos en ${device}.`,
			`Guarde el enlace a esta ficha y al índice de códigos. Si el cableado a 230 V o la garantía no están claros, deténgase y use el servicio técnico oficial en lugar de hacer pruebas arriesgadas.`,
			`En Home Assistant autoalojado, controle el espacio del Recorder y la carga de la CPU durante las actualizaciones: una base SQLite llena puede provocar tiempos de espera similares a fallos Zigbee o Wi-Fi.`,
		],
		it: [
			`Dopo la risoluzione, annotate versioni firmware, canale Zigbee, VLAN e dove avete le prese Zigbee alimentate a corrente che fungono da router. Screenshot da app o Home Assistant accelerano il prossimo intervento.`,
			`Ogni trimestre controllate batterie dei sensori, spazio su disco del server Home Assistant, backup e dispositivi rimossi che restano nell’interfaccia. Così «${code}» torna meno spesso su ${device}.`,
			`Conservate il link a questa scheda e all’indice dei codici errore. Se il cablaggio a 230 V o la garanzia non sono chiari, fermatevi e rivolgetevi all’assistenza ufficiale invece di tentativi rischiosi.`,
			`Su Home Assistant self-hosted, monitorate lo spazio del Recorder e il carico CPU negli aggiornamenti: un database SQLite pieno può causare timeout simili a guasti Zigbee o Wi-Fi.`,
		],
		nl: [
			`Noteer na een geslaagde reparatie firmwareversies, Zigbee-kanaal, VLAN en waar uw Zigbee-stekkers op netstroom als router hangen. Screenshots uit de app of Home Assistant helpen bij het volgende incident.`,
			`Elk kwartaal: sensorbatterijen, schijfruimte op de Home Assistant-host, back-ups en verwijderde apparaten uit de interface halen. Dan komt ‘${code}’ minder snel terug op ${device}.`,
			`Bewaar de link naar dit artikel en het foutcode-overzicht. Twijfelt u over de 230 V-bedrading of de garantie, stop dan en neem contact op met de klantenservice in plaats van te gokken.`,
			`Op self-hosted Home Assistant: houd schijfgebruik van de Recorder en CPU-belasting tijdens updates in de gaten. Een volle SQLite-database kan time-outs geven die op Zigbee- of Wi-Fi-storingen lijken.`,
		],
	};
	const pack = packs[lang];
	if (!pack) throw new Error(`buildPreventionParagraphsForLang: langue non gérée « ${lang} »`);
	return pack;
}

/**
 * @param {EditorialLang} lang
 * @param {{ entry: object, pickLocalized: (v: unknown, l: string) => string, splitFixSteps: (t: string) => string[], stripMdBold: (t: string) => string }} helpers
 * @param {{ productLabel: string, brandName: string, code: string }} ctx
 */
export function buildDefaultFaqForLang(lang, helpers, ctx) {
	const { entry, pickLocalized, splitFixSteps, stripMdBold } = helpers;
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
	const time = pickLocalized(entry.time, lang);
	if (!time) throw new Error(`buildDefaultFaqForLang: durée manquante pour ${entry.slug} [${lang}]`);

	const meaningExtra = faqSymptomSupplement(symptoms, stripMdBold);

	const qByLang = {
		de: {
			meaning: `Was bedeutet „${code}“ bei ${device}?`,
			first: `Was soll ich zuerst versuchen?`,
			support: `Soll ich den Hersteller-Support kontaktieren?`,
			duration: `Wie lange dauert die Fehlersuche?`,
			supportAnswer: (c, s, b) =>
				s ||
				(c
					? `${c} Besteht noch Garantie, wenden Sie sich vor dem Öffnen des Gehäuses an den offiziellen Support.`
					: `Wenn die Schritte oben zweimal nicht helfen, kontaktieren Sie den Support von ${b} mit Fotos und der Firmware-Version.`),
			durationAnswer: `Planen Sie etwa ${time} für eine geordnete Prüfung (Schwierigkeit ${entry.difficulty}/5).`,
		},
		es: {
			meaning: `¿Qué significa «${code}» en ${device}?`,
			first: `¿Qué debo probar primero?`,
			support: `¿Debo contactar con el servicio técnico?`,
			duration: `¿Cuánto suele tardar la resolución?`,
			supportAnswer: (c, s, b) =>
				s ||
				(c
					? `${c} Si el equipo está en garantía, use el servicio técnico oficial antes de abrir el dispositivo.`
					: `Si los pasos anteriores fallan dos veces, contacte con el servicio técnico de ${b} con fotos y la versión de firmware.`),
			durationAnswer: `Reserve unos ${time} para un diagnóstico ordenado (dificultad ${entry.difficulty}/5).`,
		},
		it: {
			meaning: `Cosa significa «${code}» su ${device}?`,
			first: `Qual è la prima cosa da provare?`,
			support: `Devo contattare l’assistenza del produttore?`,
			duration: `Quanto tempo serve in genere?`,
			supportAnswer: (c, s, b) =>
				s ||
				(c
					? `${c} Se il dispositivo è in garanzia, rivolgetevi all’assistenza ufficiale prima di aprirlo.`
					: `Se i passaggi precedenti non funzionano per due volte, contattate l’assistenza ${b} con foto e versione firmware.`),
			durationAnswer: `Prevedete circa ${time} per una verifica metodica (difficoltà ${entry.difficulty}/5).`,
		},
		nl: {
			meaning: `Wat betekent ‘${code}’ op ${device}?`,
			first: `Wat moet ik als eerste proberen?`,
			support: `Moet ik contact opnemen met de klantenservice?`,
			duration: `Hoelang duurt het oplossen meestal?`,
			supportAnswer: (c, s, b) =>
				s ||
				(c
					? `${c} Valt het apparaat nog onder de garantie, neem dan contact op met de klantenservice voordat u het opent.`
					: `Als bovenstaande stappen twee keer niet helpen, neem dan contact op met de klantenservice van ${b} met foto’s en firmwareversie.`),
			durationAnswer: `Reken op ongeveer ${time} voor een gestructureerde controle (moeilijkheid ${entry.difficulty}/5).`,
		},
	};

	const labels = qByLang[lang];
	if (!labels) throw new Error(`buildDefaultFaqForLang: langue non gérée « ${lang} »`);

	const items = [];
	if (meaningExtra) {
		items.push({ question: labels.meaning, answer: meaningExtra });
	}
	items.push(
		{ question: labels.first, answer: splitFixSteps(fix)[0] || fix },
		{
			question: labels.support,
			answer: labels.supportAnswer(caution, sav, brandName),
		},
		{ question: labels.duration, answer: labels.durationAnswer },
	);

	return items.map((item) => ({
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
		de: `Planen Sie rund ${time} ein und legen Sie ${tools || 'das passende Werkzeug'} bereit. Arbeiten Sie die Schritte nacheinander ab; bei Zigbee führt ein abgebrochenes Interview oft zu doppelten Geräteeinträgen.`,
		es: `Reserve unos ${time} y reúna ${tools || 'las herramientas adecuadas'}. Marque cada paso al completarlo; en Zigbee, una entrevista a medias deja dispositivos fantasma.`,
		it: `Prevedete circa ${time} e tenete a portata ${tools || 'gli strumenti indicati'}. Spuntate ogni passo; su Zigbee un’intervista interrotta crea dispositivi fantasma.`,
		nl: `Reken op ${time} en zorg voor ${tools || 'het juiste gereedschap'}. Vink elke stap af; bij Zigbee levert een halve interview vaak dubbele apparaten op.`,
	};
	const line = lines[lang] ?? lines.en;
	return line;
}