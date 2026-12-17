export type LandingFact = { label: string; value: string };
export type LandingHighlight = { title: string; body: string };
export type LandingHours = {
  title: string;
  intro: string;
  periods: { label: string; time: string }[];
  greenhouseTitle: string;
  greenhouseTime: string;
  tip: string;
};

export type LandingContent = {
  locale: 'de' | 'it' | 'es';
  htmlLang: string;
  title: string;
  description: string;
  heading: string;
  lede: string;
  facts: LandingFact[];
  introTitle: string;
  intro: string[];
  highlightsTitle: string;
  highlights: LandingHighlight[];
  practicalTitle: string;
  practical: string[];
  openingHours: LandingHours;
  mapTitle: string;
  mapBody: string;
  guideTitle: string;
  guideBody: string;
  guideLinks: { href: string; label: string }[];
  topLinkLabel: string;
  footerNote: string;
};

export const deContent: LandingContent = {
  locale: 'de',
  htmlLang: 'de',
  title: 'Parc du Thabor Rennes | Top Sehenswürdigkeit in Rennes (Kostenlos)',
  description:
    'Plane deinen Spaziergang im Parc du Thabor in Rennes. Finde den passenden Eingang, den Rosengarten, die Schließzeiten und den Rückweg in die Altstadt.',
  heading: 'Parc du Thabor in Rennes: Rennes\u2019 schönster Park & Top-Sehenswürdigkeit',
  lede: 'Von der Place Saint-Melaine führen die symmetrischen Beete zum Musikpavillon. Für die Rosen lohnt sich der Weg durch den botanischen Garten. Auf dem Rückweg kommst du über die Rue Saint-Melaine zu den Cafés an der Place Sainte-Anne.',
  facts: [
    { label: 'Eintritt', value: 'Kostenlos' },
    { label: 'Fläche', value: '10 Hektar' },
    { label: 'Lage', value: 'Zentrum von Rennes' },
  ],
  introTitle: 'Warum der Thabor-Garten zu den Top-Sehenswürdigkeiten von Rennes zählt',
  intro: [
    'Der Parc du Thabor gilt als einer der schönsten Parks Frankreichs und gehört für viele Reisende zu den Rennes-Sehenswürdigkeiten, die man nicht auslassen sollte. Der Garten vereint eine französische Anlage, einen englischen Landschaftsgarten und einen botanischen Garten – alles an einem Ort, ganzjährig geöffnet und ohne Eintritt.',
    'Direkt am historischen Zentrum gelegen, lässt sich der Park ideal mit den wichtigsten Aktivitäten in Rennes verbinden: Die Kathedrale Saint-Pierre, das Parlement de Bretagne und die charmanten Gassen der Altstadt liegen nur wenige Gehminuten entfernt. Auch bei wechselhaftem Wetter lohnt sich der Besuch – die Wege sind gut gepflegt und es gibt zahlreiche schattige Bereiche.',
  ],
  highlightsTitle: 'Das erwartet dich im Thabor-Garten',
  highlights: [
    {
      title: 'Rosengarten (Roseraie)',
      body: 'Eine der schönsten Rosensammlungen der Region mit unzähligen Sorten. In der Blütezeit verwandelt sich die Anlage in ein duftendes Farbenmeer – ein Paradies für Fotografen.',
    },
    {
      title: 'Kostenlose Volière & Teiche',
      body: 'Die Voliere mit ihren Vögeln und die ruhigen Teichbereiche sind besonders bei Familien beliebt. Vögel, Enten und das Grün laden zum Verweilen ein.',
    },
    {
      title: 'Französischer & englischer Garten',
      body: 'Formale Beete und Rasenflächen wechseln sich mit naturnahen Wegen, Wasserläufen und Hügeln ab. Schöne Aussichtspunkte über die Stadt sind inklusive.',
    },
    {
      title: 'Botanischer Garten',
      body: 'Eine große Pflanzensammlung mit botanischen Beschriftungen – interessant für alle, die Rennes mit neugierigen Augen entdecken wollen.',
    },
  ],
  practicalTitle: 'Anreise, Öffnungszeiten & praktische Tipps',
  practical: [
    'Eintritt frei und ganzjährig geöffnet; die Öffnungszeiten wechseln mit den Jahreszeiten.',
    'Der Park liegt an der Place Saint-Mélaine im Stadtzentrum, gut erreichbar zu Fuß von den Metrostationen République (Linie a) und Sainte-Anne (Linien a und b).',
    'Direkt angrenzend befindet sich die Église Saint-Mélaine; die Cathédrale Saint-Pierre ist nur wenige Gehminuten entfernt.',
    'Ein Besuch des Thabor-Gartens passt perfekt zu einem Stadtspaziergang durch die Altstadt von Rennes – am Vormittag oder späten Nachmittag ist es am schönsten.',
  ],
  openingHours: {
    title: 'Öffnungszeiten nach Saison',
    intro: 'Der Park ist ganzjährig geöffnet, mit saisonalen Öffnungszeiten. Eintritt frei.',
    periods: [
      { label: '1. Oktober – 28. Februar', time: '07:30 – 18:30' },
      { label: '1. März – 30. April', time: '07:30 – 20:00' },
      { label: '1. Mai – 31. August', time: '07:30 – 20:30' },
      { label: '1. September – 30. September', time: '07:30 – 20:00' },
    ],
    greenhouseTitle: 'Orangerie',
    greenhouseTime: 'Für Ausstellungen und Veranstaltungen in der Orangerie gilt das jeweilige Programm.',
    tip: 'Bei schlechtem Wetter können die Zeiten angepasst werden. Quelle: Office de Tourisme de Rennes (tourisme-rennes.com).',
  },
  mapTitle: 'Lageplan: Parc du Thabor in Rennes',
  mapBody: 'Interaktive Karte des Parks und seiner Umgebung im Zentrum von Rennes.',
  guideTitle: 'Plane deinen Rennes-Besuch',
  guideBody:
    'Im vollständigen Guide findest du die Öffnungszeiten nach Saison, ausführliche Wegbeschreibungen, Rundwege durch den Park, Tipps für Regentage sowie viele Fotos.',
  guideLinks: [
    { href: '/fr', label: 'Zum vollständigen Guide (Französisch)' },
    { href: '/en', label: 'Englischer Reiseführer' },
  ],
  topLinkLabel: 'Zum vollständigen Guide',
  footerNote:
    'Parc du Thabor, Place Saint-Mélaine, 35000 Rennes, Frankreich. Unabhängiger Reise-Guide – kein offizielles Angebot der Stadt Rennes.',
};

export const itContent: LandingContent = {
  locale: 'it',
  htmlLang: 'it',
  title: 'Cosa vedere a Rennes: visita al Parc du Thabor (Ingresso Gratuito)',
  description:
    'Visita il Parc du Thabor a Rennes. Scegli l’ingresso, trova il roseto, controlla l’orario di chiusura e prosegui a piedi verso il centro storico.',
  heading: 'Cosa vedere a Rennes: il Parc du Thabor, il giardino da non perdere',
  lede: 'Da place Saint-Melaine segui le aiuole simmetriche fino al chiosco della musica. Per vedere le rose, prosegui attraverso l’orto botanico. Al ritorno, rue Saint-Melaine porta ai caffè di place Sainte-Anne.',
  facts: [
    { label: 'Ingresso', value: 'Gratuito' },
    { label: 'Superficie', value: '10 ettari' },
    { label: 'Posizione', value: 'Centro di Rennes' },
  ],
  introTitle: 'Perché il Thabor è uno dei luoghi da visitare assolutamente a Rennes',
  intro: [
    'Considerato uno dei parchi più belli di Francia, il Parc du Thabor unisce un giardino alla francese, un giardino all\u2019inglese e un orto botanico. È tra le cose da vedere a Rennes più amate dai visitatori: aperto tutto l\u2019anno e completamente gratuito.',
    'Si trova proprio ai margini del centro storico: da qui raggiungi a piedi la Cathédrale Saint-Pierre e il Parlamento di Bretagna. Se stai organizzando un itinerario su cosa vedere a Rennes, inserisci il Thabor come tappa naturale di una passeggiata nel cuore della città.',
  ],
  highlightsTitle: 'Cosa trovi dentro il Thabor',
  highlights: [
    {
      title: 'Roseto (Roseraie)',
      body: 'Una delle collezioni di rose più ricche della regione. Nel periodo di fioritura è uno spettacolo di colori e profumi, perfetto per le foto.',
    },
    {
      title: 'Voliera gratuita & stagni',
      body: 'La voliera con i suoi uccelli e i laghetti tranquilli piacciono molto alle famiglie con bambini.',
    },
    {
      title: 'Giardino alla francese e all\u2019inglese',
      body: 'Aiuole formali e grandi prati si alternano a vialetti ombreggiati, corsi d\u2019acqua e piccoli rilievi con belle viste sulla città.',
    },
    {
      title: 'Orto botanico',
      body: 'Una vasta collezione botanica segnalata con cartellini – un motivo in più per visitare questo angolo verde di Rennes.',
    },
  ],
  practicalTitle: 'Come arrivare, orari e consigli pratici',
  practical: [
    'Ingresso gratuito e apertura tutto l\u2019anno; gli orari variano con le stagioni.',
    'Il parco si trova in Place Saint-Mélaine, raggiungibile a piedi dalle fermate della metropolitana République (linea a) e Sainte-Anne (linee a e b).',
    'Accanto al parco sorge la chiesa di Saint-Mélaine; la Cathédrale Saint-Pierre è a pochi minuti a piedi.',
    'Ideale come tappa di una passeggiata nel centro storico: la luce del mattino o del tardo pomeriggio è la più bella per le foto.',
  ],
  openingHours: {
    title: 'Orari di apertura per stagione',
    intro: 'Il parco è aperto tutto l’anno, con orari stagionali. Ingresso gratuito.',
    periods: [
      { label: '1 ottobre – 28 febbraio', time: '07:30 – 18:30' },
      { label: '1 marzo – 30 aprile', time: '07:30 – 20:00' },
      { label: '1 maggio – 31 agosto', time: '07:30 – 20:30' },
      { label: '1 settembre – 30 settembre', time: '07:30 – 20:00' },
    ],
    greenhouseTitle: 'Orangerie',
    greenhouseTime: 'Per mostre ed eventi nell’orangerie consulta il programma.',
    tip: 'Gli orari possono cambiare in caso di maltempo. Fonte: Office de Tourisme de Rennes (tourisme-rennes.com).',
  },
  mapTitle: 'Mappa: Parc du Thabor a Rennes',
  mapBody: 'Mappa interattiva del parco e dei dintorni nel centro di Rennes.',
  guideTitle: 'Organizza la tua visita a Rennes',
  guideBody:
    'Nella guida completa trovi orari per stagione, indicazioni dettagliate, itinerari a piedi dentro il parco, consigli per i giorni di pioggia e molte foto.',
  guideLinks: [
    { href: '/fr', label: 'Vai alla guida completa (in francese)' },
    { href: '/en', label: 'Guida in inglese' },
  ],
  topLinkLabel: 'Vai alla guida completa',
  footerNote:
    'Parc du Thabor, Place Saint-Mélaine, 35000 Rennes, Francia. Guida indipendente – non è un sito ufficiale del comune di Rennes.',
};

export const esContent: LandingContent = {
  locale: 'es',
  htmlLang: 'es',
  title: 'Qué ver en Rennes: Parc du Thabor, el jardín imprescindible',
  description:
    'Prepara tu paseo por el Parc du Thabor de Rennes. Elige la entrada, localiza la rosaleda, consulta el cierre y vuelve a pie al casco antiguo.',
  heading: 'Qué ver en Rennes: el Parc du Thabor, el jardín imprescindible',
  lede: 'Desde la plaza Saint-Melaine, sigue los parterres simétricos hasta el quiosco de música. Para ver las rosas, continúa por el jardín botánico. De vuelta, la rue Saint-Melaine lleva a los cafés de la plaza Sainte-Anne.',
  facts: [
    { label: 'Entrada', value: 'Gratuita' },
    { label: 'Superficie', value: '10 hectáreas' },
    { label: 'Ubicación', value: 'Centro de Rennes' },
  ],
  introTitle: 'Por qué el Thabor es imprescindible para tu visita a Rennes',
  intro: [
    'Considerado uno de los parques más bellos de Francia, el Parc du Thabor combina un jardín francés, un jardín inglés y un jardín botánico. Está abierto todo el año y la entrada es gratuita, lo que lo convierte en una de las mejores actividades en Rennes, también con poco presupuesto.',
    'Se encuentra junto al centro histórico: la Catedral de San Pedro y el Parlamento de Bretaña quedan a pocos minutos a pie. Si estás preparando tu lista de qué ver en Rennes, reserva al menos una hora para pasear por sus avenidas, el rosedal y el jardín botánico.',
  ],
  highlightsTitle: 'Qué hay dentro del Parc du Thabor',
  highlights: [
    {
      title: 'Rosedal (Roseraie)',
      body: 'Una de las colecciones de rosas más ricas de la región. En floración es un espectáculo de color y aroma, ideal para fotografiar.',
    },
    {
      title: 'Voladero gratuito & estanques',
      body: 'El aviario con sus aves y los estanques tranquilos encantan a las familias y a quien busca relax.',
    },
    {
      title: 'Jardín francés e inglés',
      body: 'Parterres formales y grandes praderas se combinan con senderos sombreados, riachuelos y miradores sobre la ciudad.',
    },
    {
      title: 'Jardín botánico',
      body: 'Una amplia colección botánica etiquetada, perfecta para curiosear mientras descubres qué ver en Rennes más allá de los monumentos.',
    },
  ],
  practicalTitle: 'Cómo llegar, horarios y consejos',
  practical: [
    'Entrada gratuita y apertura todo el año; el horario cambia según la estación.',
    'El parque está en la Place Saint-Mélaine, accesible a pie desde las estaciones de metro République (línea a) y Sainte-Anne (líneas a y b).',
    'Junto al parque se encuentra la iglesia de Saint-Mélaine; la Catedral de San Pedro está a pocos minutos andando.',
    'Encaja perfectamente con un paseo por el casco antiguo de Rennes: la luz de la mañana o del atardecer es la mejor para las fotos.',
  ],
  openingHours: {
    title: 'Horarios de apertura por temporada',
    intro: 'El parque está abierto todo el año, con horario según la temporada. Entrada gratuita.',
    periods: [
      { label: '1 de octubre – 28 de febrero', time: '07:30 – 18:30' },
      { label: '1 de marzo – 30 de abril', time: '07:30 – 20:00' },
      { label: '1 de mayo – 31 de agosto', time: '07:30 – 20:30' },
      { label: '1 de septiembre – 30 de septiembre', time: '07:30 – 20:00' },
    ],
    greenhouseTitle: 'Orangerie',
    greenhouseTime: 'Consulta el programa para ver las exposiciones y los actos en la orangerie.',
    tip: 'Los horarios pueden cambiar con el mal tiempo. Fuente: Office de Tourisme de Rennes (tourisme-rennes.com).',
  },
  mapTitle: 'Mapa: Parc du Thabor en Rennes',
  mapBody: 'Mapa interactivo del parque y sus alrededores en el centro de Rennes.',
  guideTitle: 'Planifica tu visita a Rennes',
  guideBody:
    'En la guía completa encontrarás horarios por temporada, indicaciones detalladas, recorridos a pie por el parque, ideas para días de lluvia y muchas fotos.',
  guideLinks: [
    { href: '/fr', label: 'Ir a la guía completa (en francés)' },
    { href: '/en', label: 'Guía en inglés' },
  ],
  topLinkLabel: 'Ir a la guía completa',
  footerNote:
    'Parc du Thabor, Place Saint-Mélaine, 35000 Rennes, Francia. Guía independiente – no es un sitio oficial del Ayuntamiento de Rennes.',
};
