import type { NearbyLocale, Place } from './types';

const localized = (fr: string, en: string, zh: string, de: string, it: string, es: string) => ({ fr, en, zh, de, it, es });

export const guideLabels = {
  features: localized('Les points forts', 'Highlights', '景点特色', 'Die Höhepunkte', 'I punti salienti', 'Lo más destacado'),
  about: localized('À propos du lieu', 'About the site', '关于景点', 'Über den Ort', 'Storia del luogo', 'Sobre el lugar'),
  discover: localized('Repères sur place', 'What to look for on site', '现场看点', 'Vor Ort entdecken', 'Cosa osservare sul posto', 'Qué observar en el lugar'),
  moreNearby: localized('D’autres visites dans les environs', 'More places to visit nearby', '更多周边专页', 'Weitere Ziele in der Nähe', 'Altri luoghi da visitare nei dintorni', 'Más lugares que visitar cerca'),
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
  mapRatings: localized('Notes sur Google Maps', 'Google Maps ratings', 'Google 地图评分', 'Bewertungen auf Google Maps', 'Valutazioni su Google Maps', 'Valoraciones en Google Maps'),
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
const publicSpace = localized(
  'Promenade extérieure en accès libre. Les bâtiments et les marchés ont leurs propres horaires.',
  'Explore the public space independently. Buildings and markets keep separate hours.',
  '可自行游览户外公共区域，沿街建筑和市集另有开放时间。',
  'Der Außenbereich ist frei zugänglich. Für Gebäude und Märkte gelten eigene Zeiten.',
  'Lo spazio esterno è accessibile liberamente. Edifici e mercati hanno orari propri.',
  'El espacio exterior es de libre acceso. Los edificios y mercados tienen horarios propios.',
);
const always = localized('Accès 24 h/24.', 'Open 24 hours.', '全天开放。', 'Rund um die Uhr geöffnet.', 'Aperto 24 ore su 24.', 'Abierto las 24 horas.');
const guided = localized('Les visites intérieures se réservent sur un créneau de visite guidée.', 'Book a guided tour slot to see the interior.', '入内参观须预约导览场次。', 'Für die Innenbesichtigung einen Führungstermin buchen.', 'Prenota una visita guidata per vedere gli interni.', 'Reserva una visita guiada para ver el interior.');
const booking = localized('Le tarif figure sur la fiche du créneau choisi.', 'See the selected session for its ticket price.', '所选场次的预约页面会列出价格。', 'Der Preis steht beim gewählten Termin.', 'Il prezzo è indicato nella scheda dell’appuntamento.', 'El precio figura en la ficha de la sesión elegida.');
const months = localized('Octobre à février|Mars, avril et septembre|Mai à août', 'October–February|March, April and September|May–August', '10 月至次年 2 月|3 月、4 月及 9 月|5 月至 8 月', 'Oktober bis Februar|März, April und September|Mai bis August', 'Da ottobre a febbraio|Marzo, aprile e settembre|Da maggio ad agosto', 'De octubre a febrero|Marzo, abril y septiembre|De mayo a agosto');
const parkSchedule = ['08:00–18:00', '08:00–19:30', '08:00–20:00'];
const maurepasSchedule = ['08:15–17:45', '08:15–19:15', '08:15–19:45'];

const details: Record<string, { hours?: ReturnType<typeof localized>; price?: ReturnType<typeof localized>; link?: string }> = {
  'portes-mordelaises': { link: 'https://www.tourisme-rennes.com/sortir/les-portes-mordelaises/' },
  'parlement-bretagne': { hours: guided, price: booking, link: 'https://www.tourisme-rennes.com/sortir/parlement-de-bretagne/' },
  'piscine-saint-georges': {
    price: localized('Entrée piscine : adulte 5,85 €, moins de 18 ans 2,50 €, gratuit avant 5 ans.', 'Pool entry: €5.85 for adults, €2.50 for under-18s, free for under-5s.', '泳池单次票成人 5.85 欧元，未满 18 岁 2.50 欧元，未满 5 岁免费。', 'Schwimmbad: Erwachsene 5,85 €, unter 18 Jahren 2,50 €, unter 5 Jahren frei.', 'Biglietto piscina: adulti 5,85 €, minori di 18 anni 2,50 €, gratis sotto i 5 anni.', 'Entrada a la piscina: adultos 5,85 €, menores de 18 años 2,50 €, menores de 5 años gratis.'),
    hours: localized(
      "Consultez les créneaux du bassin. La caisse ferme 45 minutes avant la piscine.",
      "Check the pool sessions. The ticket desk closes 45 minutes before the pool closes.",
      "请查泳池开放场次。售票处比泳池提前 45 分钟关闭。",
      "Prüfe die Schwimmzeiten. Die Kasse schließt 45 Minuten vor dem Bad.",
      "Controlla gli orari della vasca. La cassa chiude 45 minuti prima della piscina.",
      "Consulta los turnos de baño. La taquilla cierra 45 minutos antes que la piscina.",
    ),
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
    hours: localized(
      "Horaires habituels du mardi au vendredi de 12 h à 19 h, le week-end de 14 h à 19 h. Fermé le lundi et les jours fériés. Fermeture à 17 h les 24 et 31 décembre. Vérifiez les horaires de vacances et ceux de chaque espace.",
      "Usual hours are noon to 7 pm Tuesday to Friday and 2 to 7 pm at weekends. Closed Mondays and public holidays. Closing time is 5 pm on 24 and 31 December. Check school holiday hours and individual spaces.",
      "通常周二至周五 12:00–19:00、周末 14:00–19:00 开放。周一和公共假日闭馆。12 月 24 日及 31 日提前至 17:00 闭馆。学校假期和各馆时段请另查。",
      "Regulär Dienstag bis Freitag 12–19 Uhr, am Wochenende 14–19 Uhr. Montags und an Feiertagen geschlossen. Am 24. und 31. Dezember nur bis 17 Uhr. Prüfe Ferienzeiten und die Zeiten der einzelnen Bereiche.",
      "Di norma da martedì a venerdì 12–19, nel fine settimana 14–19. Chiuso lunedì e festivi. Il 24 e il 31 dicembre chiude alle 17. Verifica gli orari delle vacanze scolastiche e dei singoli spazi.",
      "Horario habitual de martes a viernes de 12:00 a 19:00 y fines de semana de 14:00 a 19:00. Cierra los lunes y festivos. El 24 y el 31 de diciembre cierra a las 17:00. Consulta los horarios de vacaciones y de cada espacio.",
    ),
    price: localized('Exposition permanente du Musée de Bretagne gratuite. Les séances du planétarium et les activités payantes se réservent séparément.', 'Musée de Bretagne’s permanent exhibition is free. Book planetarium sessions and paid activities separately.', '布列塔尼博物馆常设展免费。天文馆场次和收费活动另行预约。', 'Die Dauerausstellung des Musée de Bretagne ist kostenlos. Planetarium und kostenpflichtige Angebote separat buchen.', 'La mostra permanente del Musée de Bretagne è gratuita. Prenota a parte il planetario e le attività a pagamento.', 'La exposición permanente del Musée de Bretagne es gratuita. Reserva aparte el planetario y las actividades de pago.'),
    link: 'https://www.leschampslibres.fr/venir/informations-pratiques',
  },
  'eglise-toussaints': {
    hours: localized('Lundi à vendredi 09:30–18:00, samedi 09:30–17:00 et dimanche 14:00–18:00.', 'Monday–Friday 09:30–18:00, Saturday 09:30–17:00 and Sunday 14:00–18:00.', '周一至周五 09:30–18:00，周六 09:30–17:00，周日 14:00–18:00。', 'Montag bis Freitag 09:30–18:00, Samstag 09:30–17:00 und Sonntag 14:00–18:00.', 'Da lunedì a venerdì 09:30–18:00, sabato 09:30–17:00 e domenica 14:00–18:00.', 'De lunes a viernes 09:30–18:00, sábados 09:30–17:00 y domingos 14:00–18:00.'),
  },
  'chapelle-saint-yves': {
    hours: localized('Façade visible depuis la rue. Intérieur ouvert pendant les expositions.', 'View the façade from the street. The interior opens during exhibitions.', '街上可看立面，室内在展期开放。', 'Die Fassade ist von der Straße aus sichtbar. Der Innenraum öffnet während Ausstellungen.', 'Facciata visibile dalla strada. Interno aperto durante le mostre.', 'Fachada visible desde la calle. Interior abierto durante las exposiciones.'),
    price: localized('La façade se visite librement depuis la rue. Pour entrer, consultez la fiche de l’exposition.', 'The street-side façade is free to see. For interior admission, see the exhibition listing.', '街上可免费欣赏立面。室内参观按展览公告安排。', 'Die Fassade ist frei zugänglich. Für den Eintritt siehe die jeweilige Ausstellung.', 'La facciata si vede liberamente dalla strada. Per entrare, consulta la scheda della mostra.', 'La fachada se ve gratis desde la calle. Para entrar, consulta la ficha de la exposición.'),
  },
  'couvent-jacobins': {
    hours: localized('Façade sur la place Sainte-Anne. Le cloître s’ouvre lors des visites et événements publics.', 'The façade faces Place Sainte-Anne. The cloister opens for tours and public events.', '从圣安娜广场看外观。回廊在公众导览和公开活动期间开放。', 'Die Fassade liegt am Place Sainte-Anne. Der Kreuzgang öffnet zu Führungen und öffentlichen Veranstaltungen.', 'La facciata si affaccia su Place Sainte-Anne. Il chiostro apre per visite ed eventi pubblici.', 'La fachada da a Place Sainte-Anne. El claustro abre para visitas y actos públicos.'),
    link: 'https://www.tourisme-rennes.com/sortir/le-couvent-des-jacobins-centre-des-congres-de-rennes-metropole/',
  },
  'saint-germain': {
    hours: localized('Ouverte en journée, sauf le dimanche après-midi.', 'Open during the day except Sunday afternoon.', '白天开放，周日下午关闭。', 'Tagsüber geöffnet, außer am Sonntagnachmittag.', 'Aperta di giorno, tranne la domenica pomeriggio.', 'Abierta de día, salvo el domingo por la tarde.'),
    link: 'https://www.tourisme-rennes.com/sortir/eglise-saint-germain/',
  },
  'saint-sauveur': {
    hours: localized('Tous les jours 07:00–19:00.', 'Daily 07:00–19:00.', '每天 07:00–19:00。', 'Täglich 07:00–19:00 Uhr.', 'Ogni giorno 07:00–19:00.', 'Todos los días, 07:00–19:00.'),
    link: 'https://www.tourisme-rennes.com/sortir/basilique-saint-sauveur/',
  },
  'hotel-de-ville': {
    price: localized(
      "La place et la vue sur la façade sont gratuites. Vérifiez les conditions de la visite des salons.",
      "The square and façade are free to view. Check the terms of any reception room tour separately.",
      "在广场看市政厅外观免费，接待厅导览的参加条件请另查。",
      "Platz und Fassade sind frei zugänglich. Für Führungen durch die Säle gelten eigene Bedingungen.",
      "La vista della facciata dalla piazza è gratuita. Verifica a parte le condizioni delle visite ai saloni.",
      "Ver la fachada desde la plaza es gratis. Consulta las condiciones de las visitas a los salones.",
    ),
    hours: localized('Façade sur la place publique. Mairie ouverte du lundi au vendredi, 08:30–17:00. Visites guidées sur calendrier.', 'The façade faces a public square. City Hall opens Monday–Friday, 08:30–17:00. Guided visits follow a separate calendar.', '广场可看外观。市政厅周一至周五 08:30–17:00 开放，导览按专门日程安排。', 'Die Fassade liegt am öffentlichen Platz. Rathaus geöffnet Montag bis Freitag, 08:30–17:00 Uhr. Führungen nach Terminplan.', 'Facciata sulla piazza pubblica. Municipio aperto da lunedì a venerdì, 08:30–17:00. Visite guidate a calendario.', 'Fachada en una plaza pública. Ayuntamiento abierto de lunes a viernes, 08:30–17:00. Visitas guiadas según calendario.'),
    link: 'https://www.tourisme-rennes.com/sortir/hotel-de-ville-de-rennes/',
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
  opera: {
    hours: localized(
      "Les représentations et les visites ont des horaires distincts. Vérifiez la date et l’heure sur votre billet.",
      "Performances and tours run on different schedules. Check the date and start time on your ticket.",
      "演出与导览分别排期，请按票面核对日期和开始时间。",
      "Vorstellungen und Führungen haben eigene Termine. Prüfe Datum und Beginn auf deiner Karte.",
      "Spettacoli e visite seguono calendari diversi. Controlla data e ora sul biglietto.",
      "Las funciones y las visitas tienen horarios distintos. Comprueba la fecha y la hora de la entrada.",
    ),
    price: booking, link: 'https://www.opera-rennes.fr/',
  },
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
  'parc-oberthur': 'Oberthür · C5',
  'parc-maurepas': 'Joliot-Curie – Chateaubriand · b',
  'parc-tanneurs': 'Les Prairies · C3',
  'piscine-saint-georges': 'Place Pasteur · C2 / C3 / C5',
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
