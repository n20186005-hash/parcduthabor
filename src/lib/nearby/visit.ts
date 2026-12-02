import type { NearbyLocale, Place } from './types';

const localized = (fr: string, en: string, zh: string, de: string, it: string, es: string) => ({ fr, en, zh, de, it, es });

export const guideLabels = {
  intro: localized('Découvrir le lieu', 'Discover the place', '探索景点', 'Den Ort entdecken', 'Scopri il luogo', 'Descubre el lugar'),
  facts: localized('Informations pratiques', 'Visitor essentials', '基本信息', 'Besucherinformationen', 'Informazioni utili', 'Información práctica'),
  duration: localized('Temps conseillé sur place', 'Suggested time on site', '建议停留', 'Empfohlene Aufenthaltsdauer', 'Tempo consigliato sul posto', 'Tiempo recomendado en el lugar'),
  minutes: localized('min', 'minutes', '分钟', 'Minuten', 'minuti', 'minutos'),
  address: localized('Adresse', 'Address', '地址', 'Adresse', 'Indirizzo', 'Dirección'),
  type: localized('Type de visite', 'Visit type', '景点类型', 'Besuchsart', 'Tipo di visita', 'Tipo de visita'),
  transit: localized('Arrêt pratique', 'Suggested stop', '推荐下车站点', 'Empfohlene Haltestelle', 'Fermata consigliata', 'Parada recomendada'),
  privacy: localized('Confidentialité', 'Privacy', '隐私政策', 'Datenschutz', 'Privacy', 'Privacidad'),
  terms: localized('Conditions d’utilisation', 'Terms of use', '使用条款', 'Nutzungsbedingungen', 'Condizioni d’uso', 'Términos de uso'),
  cookies: localized('Paramètres des cookies', 'Cookie settings', 'Cookie 设置', 'Cookie-Einstellungen', 'Impostazioni dei cookie', 'Ajustes de cookies'),
  rights: localized('Tous droits réservés.', 'All rights reserved.', '保留所有权利。', 'Alle Rechte vorbehalten.', 'Tutti i diritti riservati.', 'Todos los derechos reservados.'),
  independent: localized('Ce site est un guide touristique indépendant.', 'This site is an independent travel guide.', '本站是独立维护的旅游指南。', 'Diese Website ist ein unabhängiger Reiseführer.', 'Questo sito è una guida turistica indipendente.', 'Este sitio es una guía turística independiente.'),
  hours: localized('Horaires', 'Opening hours', '开放时间', 'Öffnungszeiten', 'Orari', 'Horarios'),
  price: localized('Tarifs', 'Admission', '门票价格', 'Eintritt', 'Biglietti', 'Entradas'),
  transport: localized('Transports', 'Transport', '交通方式', 'Anreise', 'Trasporti', 'Transporte'),
  route: localized('Parcours conseillé', 'Walking itinerary', '游览路线', 'Empfohlener Rundgang', 'Itinerario consigliato', 'Ruta recomendada'),
  notes: localized('À savoir', 'Before you go', '游览须知', 'Vor dem Besuch', 'Prima di partire', 'Antes de ir'),
  stay: localized('Où loger à Rennes', 'Where to stay in Rennes', '住宿建议', 'Übernachten in Rennes', 'Dove dormire a Rennes', 'Dónde alojarse en Rennes'),
  reviews: localized('Avis des visiteurs', 'Visitor reviews', '游客评价', 'Besucherbewertungen', 'Recensioni dei visitatori', 'Opiniones de visitantes'),
  readReviews: localized('Lire les avis sur Google Maps', 'Read reviews on Google Maps', '在 Google 地图查看点评', 'Bewertungen auf Google Maps lesen', 'Leggi le recensioni su Google Maps', 'Lee las reseñas en Google Maps'),
  official: localized('Informations de visite', 'Visitor information', '查看参观信息', 'Besuchsinformationen', 'Informazioni per la visita', 'Información de visita'),
  stepStart: localized('Quittez le Thabor par', 'Leave Thabor via', '从塔波公园此处出发', 'Verlasse den Thabor über', 'Esci dal Thabor da', 'Sal del Thabor por'),
  stepVia: localized('Passez par', 'Walk via', '途中经过', 'Gehe über', 'Passa per', 'Pasa por'),
  stepArrive: localized('Rejoignez', 'Continue to', '抵达', 'Gehe weiter bis', 'Prosegui verso', 'Sigue hasta'),
  qHours: localized('Quand venir ?', 'When should I go?', '什么时候去合适？', 'Wann lohnt sich der Besuch?', 'Quando andare?', '¿Cuándo conviene ir?'),
  qPrice: localized('Faut-il un billet ?', 'Do I need a ticket?', '需要买票吗？', 'Brauche ich eine Eintrittskarte?', 'Serve un biglietto?', '¿Necesito entrada?'),
  qSee: localized('Que voir en priorité ?', 'What should I see first?', '到了先看什么？', 'Was sollte ich zuerst ansehen?', 'Cosa vedere per prima cosa?', '¿Qué conviene ver primero?'),
  qPhoto: localized('D’où prendre une photo ?', 'Where is the best photo spot?', '在哪里拍照更好？', 'Wo kann ich gut fotografieren?', 'Da dove scattare una foto?', '¿Desde dónde puedo hacer una foto?'),
  qNext: localized('Quelle visite faire ensuite ?', 'Where should I go next?', '下一站可以去哪儿？', 'Welches Ziel passt als Nächstes?', 'Dove andare dopo?', '¿Adónde puedo ir después?'),
  qRoute: localized('Quel chemin prendre depuis le Thabor ?', 'Which route should I take from Thabor?', '从塔波公园怎么走？', 'Welcher Weg führt vom Thabor hierher?', 'Come arrivare dal Thabor?', '¿Cómo llego desde el Thabor?'),
};

const free = localized('Accès libre et gratuit.', 'Free entry.', '免费进入。', 'Eintritt frei.', 'Ingresso gratuito.', 'Entrada gratuita.');
const publicSpace = localized('Espace public en plein air.', 'Outdoor public space.', '室外公共空间。', 'Öffentlicher Außenbereich.', 'Spazio pubblico all’aperto.', 'Espacio público al aire libre.');
const always = localized('Accès 24 h/24.', 'Open 24 hours.', '全天开放。', 'Rund um die Uhr geöffnet.', 'Aperto 24 ore su 24.', 'Abierto las 24 horas.');
const guided = localized('Les visites intérieures se réservent sur un créneau de visite guidée.', 'Book a guided tour slot to see the interior.', '入内参观须预约导览场次。', 'Für die Innenbesichtigung einen Führungstermin buchen.', 'Prenota una visita guidata per vedere gli interni.', 'Reserva una visita guiada para ver el interior.');
const booking = localized('Le tarif figure sur la fiche du créneau choisi.', 'See the selected session for its ticket price.', '所选场次的预约页面会列出价格。', 'Der Preis steht beim gewählten Termin.', 'Il prezzo è indicato nella scheda dell’appuntamento.', 'El precio figura en la ficha de la sesión elegida.');
const months = localized('Octobre à février|Mars, avril et septembre|Mai à août', 'October–February|March, April and September|May–August', '10 月至次年 2 月|3 月、4 月及 9 月|5 月至 8 月', 'Oktober bis Februar|März, April und September|Mai bis August', 'Da ottobre a febbraio|Marzo, aprile e settembre|Da maggio ad agosto', 'De octubre a febrero|Marzo, abril y septiembre|De mayo a agosto');
const parkSchedule = ['08:00–18:00', '08:00–19:30', '08:00–20:00'];
const maurepasSchedule = ['08:15–17:45', '08:15–19:15', '08:15–19:45'];

const details: Record<string, { hours?: ReturnType<typeof localized>; price?: ReturnType<typeof localized>; link?: string }> = {
  'parlement-bretagne': { hours: guided, price: booking, link: 'https://www.tourisme-rennes.com/sortir/parlement-de-bretagne/' },
  'piscine-saint-georges': {
    hours: localized('Les créneaux du bassin et des bains-douches sont distincts. Pour nager, arrivez au moins 45 minutes avant la fermeture.', 'The pool and public showers have separate schedules. For a swim, arrive at least 45 minutes before closing.', '泳池与公共淋浴分别排班。来游泳请至少在闭馆前 45 分钟到达。', 'Schwimmbecken und öffentliche Duschen haben eigene Zeiten. Zum Schwimmen mindestens 45 Minuten vor Schließung ankommen.', 'La vasca e le docce pubbliche seguono orari distinti. Per nuotare, arriva almeno 45 minuti prima della chiusura.', 'La piscina y las duchas públicas tienen horarios separados. Para nadar, llega al menos 45 minutos antes del cierre.'),
    link: 'https://culture-sport.metropole.rennes.fr/les-horaires-des-piscines/',
  },
  'marche-des-lices': {
    hours: localized('Marché le samedi de 07:30 à 13:30.', 'Market on Saturdays, 07:30–13:30.', '集市每周六 07:30–13:30。', 'Markt samstags von 07:30 bis 13:30 Uhr.', 'Mercato il sabato dalle 07:30 alle 13:30.', 'Mercado los sábados de 07:30 a 13:30.'),
    price: free, link: 'https://www.tourisme-rennes.com/decouvrir-rennes/week-end/marche-des-lices-rennes-2/',
  },
  'musee-beaux-arts': {
    hours: localized('Du mardi au dimanche, 10:00–18:00. Fermé le lundi et les jours fériés.', 'Tuesday–Sunday, 10:00–18:00. Closed Mondays and public holidays.', '周二至周日 10:00–18:00，周一及公共假日闭馆。', 'Dienstag bis Sonntag, 10:00–18:00 Uhr. Montags und an Feiertagen geschlossen.', 'Da martedì a domenica, 10:00–18:00. Chiuso il lunedì e nei festivi.', 'De martes a domingo, 10:00–18:00. Cierra los lunes y festivos.'),
    price: localized('Collections permanentes gratuites. Expositions temporaires : 5 €, tarif réduit 3 €.', 'Permanent collections are free. Temporary exhibitions: €5, reduced €3.', '常设展免费。临展全票 5 欧元，优惠票 3 欧元。', 'Die Dauerausstellung ist kostenlos. Sonderausstellungen: 5 €, ermäßigt 3 €.', 'Collezioni permanenti gratuite. Mostre temporanee: 5 €, ridotto 3 €.', 'Colecciones permanentes gratuitas. Exposiciones temporales: 5 €, reducida 3 €.'),
    link: 'https://mba.rennes.fr/infos-pratiques/horaires-acces-tarifs',
  },
  'prairies-saint-martin': { hours: always, link: 'https://www.tourisme-rennes.com/sortir/les-prairies-saint-martin/' },
  'jardin-confluence': { hours: always },
  'plages-de-baud': { hours: localized('Ouvert tous les jours.', 'Open daily.', '每天开放。', 'Täglich geöffnet.', 'Aperto tutti i giorni.', 'Abierto todos los días.') },
  'champs-libres': {
    hours: localized('Mardi à vendredi 12:00–19:00, samedi et dimanche 14:00–19:00. Fermé le lundi et les jours fériés.', 'Tuesday–Friday 12:00–19:00, weekends 14:00–19:00. Closed Mondays and public holidays.', '周二至周五 12:00–19:00，周末 14:00–19:00。周一及公共假日闭馆。', 'Dienstag bis Freitag 12:00–19:00, am Wochenende 14:00–19:00. Montags und an Feiertagen geschlossen.', 'Da martedì a venerdì 12:00–19:00, nel fine settimana 14:00–19:00. Chiuso lunedì e festivi.', 'De martes a viernes 12:00–19:00, fines de semana 14:00–19:00. Cierra los lunes y festivos.'),
    link: 'https://www.leschampslibres.fr/venir/informations-pratiques',
  },
  'saint-melaine': {
    hours: localized('Lundi à samedi 09:00–18:30, mercredi à partir de 10:00. Dimanche 14:00–18:30.', 'Monday–Saturday 09:00–18:30, opening at 10:00 on Wednesday. Sunday 14:00–18:30.', '周一至周六 09:00–18:30，周三 10:00 开门。周日 14:00–18:30。', 'Montag bis Samstag 09:00–18:30, mittwochs ab 10:00. Sonntag 14:00–18:30.', 'Da lunedì a sabato 09:00–18:30, mercoledì dalle 10:00. Domenica 14:00–18:30.', 'De lunes a sábado 09:00–18:30, el miércoles desde las 10:00. Domingo 14:00–18:30.'),
  },
  'cathedrale-saint-pierre': {
    hours: localized('Lundi et jeudi à dimanche 09:30–12:00 et 15:00–18:00. Fermé mardi et mercredi.', 'Monday and Thursday–Sunday 09:30–12:00 and 15:00–18:00. Closed Tuesday and Wednesday.', '周一及周四至周日 09:30–12:00、15:00–18:00。周二、周三关闭。', 'Montag und Donnerstag bis Sonntag 09:30–12:00 und 15:00–18:00. Dienstag und Mittwoch geschlossen.', 'Lunedì e da giovedì a domenica 09:30–12:00 e 15:00–18:00. Chiuso martedì e mercoledì.', 'Lunes y de jueves a domingo 09:30–12:00 y 15:00–18:00. Cerrado martes y miércoles.'),
    link: 'https://www.tourisme-rennes.com/sortir/la-cathedrale-saint-pierre-2/',
  },
  'la-criee': {
    hours: localized('Pendant les expositions : mardi à dimanche 13:00–19:00. Fermé le 1er janvier, le 1er mai et le 25 décembre.', 'During exhibitions: Tuesday–Sunday 13:00–19:00. Closed 1 January, 1 May and 25 December.', '展期内周二至周日 13:00–19:00。1 月 1 日、5 月 1 日和 12 月 25 日闭馆。', 'Während der Ausstellungen: Dienstag bis Sonntag 13:00–19:00. Am 1. Januar, 1. Mai und 25. Dezember geschlossen.', 'Durante le mostre: da martedì a domenica 13:00–19:00. Chiuso il 1° gennaio, 1° maggio e 25 dicembre.', 'Durante las exposiciones: de martes a domingo 13:00–19:00. Cierra el 1 de enero, el 1 de mayo y el 25 de diciembre.'),
    price: free, link: 'https://www.tourisme-rennes.com/sortir/la-criee-centre-dart-contemporain/',
  },
  'parc-gayeulles': { hours: always },
  'parc-tanneurs': { hours: always },
  opera: { price: booking, link: 'https://www.opera-rennes.fr/' },
};

const cityStay = localized('Logez près de Sainte-Anne pour enchaîner les visites du centre à pied, ou près de la gare pour un départ en train tôt le matin.', 'Stay near Sainte-Anne to explore the centre on foot, or near the train station for an early departure.', '住宿选圣安娜广场附近，步行串游老城方便。次日要赶早班火车，就住雷恩火车站周边。', 'Übernachte nahe Sainte-Anne für Rundgänge zu Fuß oder am Bahnhof, wenn dein Zug früh abfährt.', 'Soggiorna vicino a Sainte-Anne per visitare il centro a piedi o vicino alla stazione per prendere un treno al mattino presto.', 'Alójate cerca de Sainte-Anne para recorrer el centro a pie o cerca de la estación si tu tren sale temprano.');
const eastStay = localized('Choisissez le centre autour de Sainte-Anne pour combiner ce lieu avec le vieux Rennes. Prévoyez le retour avec STAR après la promenade.', 'Base yourself near Sainte-Anne to combine this trip with old Rennes. Plan the return on STAR before setting out.', '住圣安娜广场附近便于兼顾老城。出发前用 STAR 查好回程。', 'Sainte-Anne ist ein guter Ausgangspunkt für dieses Ziel und die Altstadt. Plane die Rückfahrt vorab mit STAR.', 'Sainte-Anne è una base comoda per abbinare questa meta al centro storico. Organizza prima il rientro con STAR.', 'Sainte-Anne es una buena base para combinar esta visita con el casco antiguo. Planifica el regreso con STAR.');

const suggestedMinutes: Record<string, string> = {
  'saint-melaine': '15–25',
  'jardin-saint-georges': '15–25',
  'parc-oberthur': '30–45',
  'parlement-bretagne': '10–20',
  'piscine-saint-georges': '10–15',
  'place-hoche': '5–15',
  'saint-germain': '15–25',
  'place-sainte-anne': '15–25',
  'couvent-jacobins': '10–20',
  opera: '10–15',
  'hotel-de-ville': '10–15',
  'champ-jacquet': '5–15',
  'place-republique': '5–15',
  'musee-beaux-arts': '60–90',
  'champs-libres': '60–120',
  'marche-des-lices': '45–75',
  'portes-mordelaises': '15–25',
  'cathedrale-saint-pierre': '20–35',
  'saint-sauveur': '10–20',
  'chapelle-saint-yves': '5–15',
  'eglise-toussaints': '15–25',
  'la-criee': '25–45',
  parcheminerie: '5–15',
  'prairies-saint-martin': '45–75',
  'parc-tanneurs': '20–35',
  'parc-maurepas': '30–60',
  'parc-gayeulles': '60–120',
  'plages-de-baud': '30–60',
  'jardin-confluence': '15–30',
  'mail-francois-mitterrand': '15–30',
};

const exteriorTime = localized('façade et abords', 'exterior and surroundings', '外观与周边', 'Fassade und Umgebung', 'facciata e dintorni', 'fachada y alrededores');

const transportStops: Record<string, string> = {
  'jardin-saint-georges': 'Saint-Germain · b',
  'saint-melaine': 'Sainte-Anne · a / b',
  'place-hoche': 'Sainte-Anne · a / b',
  'place-sainte-anne': 'Sainte-Anne · a / b',
  'parlement-bretagne': 'Saint-Germain · b',
  'saint-germain': 'Saint-Germain · b',
  'couvent-jacobins': 'Sainte-Anne · a / b',
  opera: 'République · a',
  'hotel-de-ville': 'République · a',
  'champ-jacquet': 'Sainte-Anne · a / b',
  'place-republique': 'République · a',
  'musee-beaux-arts': 'Musée beaux-arts · C4 / C6 / 67',
  'champs-libres': 'Charles de Gaulle · a',
  'marche-des-lices': 'Sainte-Anne · a / b',
  'portes-mordelaises': 'Sainte-Anne · a / b',
  'cathedrale-saint-pierre': 'Sainte-Anne · a / b',
  'saint-sauveur': 'République · a',
  'chapelle-saint-yves': 'République · a',
  'eglise-toussaints': 'République · a',
  'la-criee': 'République · a',
  parcheminerie: 'République · a',
  'prairies-saint-martin': 'Les Prairies · C3',
  'parc-gayeulles': 'Les Gayeulles · b',
  'plages-de-baud': 'François Château · C4 / C6',
  'jardin-confluence': 'Mabilais · b',
  'mail-francois-mitterrand': 'Chèques Postaux · C4 / 11',
};

export function visitorDetails(place: Place, locale: NearbyLocale, accessAdvice: string) {
  const detail = details[place.slug];
  const seasonal = ['parc-oberthur', 'jardin-saint-georges', 'parc-maurepas'].includes(place.slug);
  const outside = place.access === 'outside' || place.access === 'market';
  const schedule = place.slug === 'parc-maurepas' ? maurepasSchedule : parkSchedule;
  const exteriorOnly = ['parlement-bretagne', 'piscine-saint-georges', 'opera', 'couvent-jacobins'].includes(place.slug);
  const time = `${suggestedMinutes[place.slug]} ${guideLabels.minutes[locale]}`;
  return {
    duration: exteriorOnly ? `${time} · ${exteriorTime[locale]}` : time,
    hours: detail?.hours?.[locale] ?? (seasonal
      ? months[locale].split('|').map((month, index) => `${month} ${schedule[index]}`).join(' · ')
      : outside ? publicSpace[locale] : accessAdvice),
    price: detail?.price?.[locale] ?? (outside || place.access === 'park'
      ? free[locale] : place.access === 'church' ? localized('Entrée libre pour la visite de l’église lors de son ouverture.', 'Free entry to the church during public opening hours.', '教堂对公众开放时可免费进入参观。', 'Freier Eintritt während der öffentlichen Öffnungszeiten der Kirche.', 'Ingresso libero durante l’apertura al pubblico della chiesa.', 'Entrada libre durante el horario de apertura al público de la iglesia.')[locale] : booking[locale]),
    link: detail?.link ?? (seasonal ? 'https://environnement-sante.metropole.rennes.fr/parcs-et-jardins-de-la-metropole/' : place.source),
    stop: transportStops[place.slug],
    stay: (place.gate === 'east' ? eastStay : cityStay)[locale],
  };
}
