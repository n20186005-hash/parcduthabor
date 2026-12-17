import JsonLd from './JsonLd';
import { faqSchema } from '@/lib/site';
import { TopicLinks } from './TopicRelated';
import { SITE } from '@/lib/site';
import type { NearbyLocale } from '@/lib/nearby/types';

const walks = {
  fr: {
    title: 'De Sainte-Anne aux jardins du Thabor',
    approach: 'Depuis le métro Sainte-Anne (lignes a et b), comptez environ dix minutes à pied par la rue Saint-Melaine jusqu’à la place du même nom. Pour retrouver votre groupe, précisez « grille côté église » plutôt que « devant le parc ».',
    route: 'Pour une courte promenade, suivez les parterres du jardin à la française jusqu’au kiosque et revenez par la même entrée. Si vous avez plus de temps, cherchez les plates-bandes étiquetées du jardin botanique et la roseraie. Gardez les allées sinueuses du jardin à l’anglaise pour la fin si vous souhaitez prolonger la balade.',
    evening: 'En décembre, une arrivée à 18 h ne laisse que 30 minutes avant la fermeture habituelle. Pour une illumination annoncée à Rennes, vérifiez le lieu précis et la date sur le programme de l’organisateur avant de prévoir un passage au parc.',
    links: ['Église Notre-Dame-en-Saint-Melaine', 'Place Sainte-Anne', 'Horaires municipaux', 'Accès et entrées'],
  },
  en: {
    title: 'Walking from Sainte-Anne to the gardens',
    approach: 'From Sainte-Anne metro (lines a and b), follow Rue Saint-Melaine for about ten minutes to Place Saint-Melaine. If you are meeting friends, specify the gate by the church. The Rue de Paris entrance has a long staircase. For a route avoiding those steps, start at Place Saint-Melaine or Rue de la Palestine.',
    route: 'For a short walk, follow the formal flower beds to the bandstand and double back to the church. With more time, look for the labelled beds in the botanical garden and continue to the rose garden. Add the winding paths of the English garden if you still have time before the gates close.',
    evening: 'In December, arriving at 6 pm leaves just half an hour before the usual closing time. If you see a listing for lights in Rennes, check the organiser’s date and venue before heading to the park.',
    links: ['Notre-Dame-en-Saint-Melaine church', 'Place Sainte-Anne', 'City opening hours', 'Entrance information'],
  },
  zh: {
    title: '从 Sainte-Anne 地铁站走到塔波公园',
    approach: '乘地铁 a 线或 b 线到 Sainte-Anne，沿 Rue Saint-Melaine 步行约十分钟，就到圣梅兰广场。约人碰面时，可以说好在教堂旁的园门等。Rue de Paris 入口必须走一段大台阶，推婴儿车或使用轮椅可优先考虑圣梅兰广场或 Rue de la Palestine 入口。',
    route: '时间紧，可以沿法式花园对称的花坛走到音乐亭，再原路回教堂旁的入口。想看植物，接着去找挂有植物名牌的花圃和玫瑰园。回程还有余裕，再绕进英式花园的曲径。',
    evening: '12 月若在 18:00 到达，离通常的闭园时间只剩半小时。看到雷恩灯饰活动预告时，先核对主办方列出的具体地点和日期，再决定是否把公园排进当晚行程。',
    links: ['圣梅兰教堂', '圣安娜广场', '市政府开放时间表', '旅游局入口说明'],
  },
  de: {
    title: 'Zu Fuß von Sainte-Anne zum Thabor',
    approach: 'Von der Metrostation Sainte-Anne (Linien a und b) gehst du über die Rue Saint-Melaine in etwa zehn Minuten zur Place Saint-Melaine. Das Tor neben der Kirche eignet sich als Treffpunkt.',
    route: 'Für einen kurzen Spaziergang folgst du den symmetrischen Beeten im französischen Garten bis zum Musikpavillon und gehst zurück zur Kirche. Mit mehr Zeit kannst du die beschilderten Beete im botanischen Garten und den Rosengarten erkunden. Zum Abschluss bieten sich die geschwungenen Wege im englischen Garten an.',
    links: ['Kirche Notre-Dame-en-Saint-Melaine', 'Place Sainte-Anne', 'Öffnungszeiten der Stadt', 'Eingänge und Anfahrt'],
    faq: [
      ['Welcher Ausgang führt zurück in die Altstadt?', 'Nimm das Tor neben der Kirche an der Place Saint-Melaine. Folge der Rue Saint-Melaine bis zur Place Hoche und geh weiter nach Sainte-Anne, wenn du die Metro nehmen möchtest.'],
      ['Wo vermeide ich die große Treppe?', 'Der Zugang von der Rue de Paris führt ausschließlich über Treppen. Wähle mit Rollstuhl oder Kinderwagen die Place Saint-Melaine oder die Rue de la Palestine.'],
      ['Lohnt sich ein Besuch im Dezember um 18 Uhr?', 'Bis zur regulären Schließung um 18.30 Uhr bleibt nur eine halbe Stunde. Bleib in der Nähe deines Ausgangs.'],
      ['Wie prüfe ich, wo eine Lichtveranstaltung stattfindet?', 'Vergleiche Datum und genaue Adresse im Programm des Veranstalters. Eine Ankündigung für Rennes allein sagt nichts über den Zugang zum Park am Abend aus.'],
      ['Kann ich mit dem Rad durch den Park fahren?', 'Fahrräder und Tretroller musst du im Park schieben. Plane für die Durchquerung Gehzeit ein.'],
      ['Wo bekomme ich etwas zu essen?', 'In der Nähe des Eingangs Rue de la Palestine gibt es einen Imbiss. Prüfe die Öffnungszeiten vor Ort.'],
      ['Was gilt bei Unwetter?', 'Der Park kann auch während der regulären Öffnungszeiten schließen. Plane dann für den Rückweg keine Abkürzung durch den Park ein.'],
    ],
  },
  it: {
    title: 'A piedi da Sainte-Anne ai giardini del Thabor',
    approach: 'Dalla metro Sainte-Anne (linee a e b) percorri rue Saint-Melaine per circa dieci minuti fino alla piazza omonima. Per ritrovarvi, datevi appuntamento al cancello accanto alla chiesa.',
    route: 'Per una passeggiata breve segui le aiuole simmetriche del giardino alla francese fino al chiosco della musica e torna alla chiesa. Se hai più tempo, cerca le aiuole con i cartellini botanici e prosegui verso il roseto. Per allungare il giro, imbocca i sentieri sinuosi del giardino inglese.',
    links: ['Chiesa di Notre-Dame-en-Saint-Melaine', 'Place Sainte-Anne', 'Orari del Comune', 'Ingressi e accessibilità'],
    faq: [
      ['Da quale uscita torno in centro storico?', 'Esci dal cancello accanto alla chiesa in place Saint-Melaine. Percorri rue Saint-Melaine fino a place Hoche, poi continua fino a Sainte-Anne per prendere la metro.'],
      ['Come evito la scalinata?', 'Da rue de Paris si entra soltanto tramite una grande scalinata. Con una sedia a rotelle o un passeggino scegli place Saint-Melaine o rue de la Palestine.'],
      ['Quanto tempo ho se arrivo alle 18 in dicembre?', 'La chiusura ordinaria è alle 18:30. Hai appena mezz’ora, compreso il ritorno al cancello.'],
      ['Dove si tengono le luminarie annunciate a Rennes?', 'Controlla data e indirizzo nel programma degli organizzatori. Un annuncio per la città non garantisce l’apertura serale del parco.'],
      ['Posso attraversare il parco in bici?', 'Bici e monopattini vanno condotti a mano. Calcola il tempo di attraversamento a piedi.'],
      ['Dove si trova il punto ristoro?', 'È vicino all’ingresso di rue de la Palestine. Verifica sul posto se è aperto prima di programmare la pausa.'],
      ['Che cosa succede in caso di maltempo?', 'Il parco può chiudere anche durante il normale orario di apertura. Per il rientro prevedi un percorso esterno.'],
    ],
  },
  es: {
    title: 'A pie desde Sainte-Anne hasta los jardines del Thabor',
    approach: 'Desde el metro de Sainte-Anne (líneas a y b), sigue la rue Saint-Melaine unos diez minutos hasta la plaza del mismo nombre. La verja junto a la iglesia es un buen punto de encuentro.',
    route: 'Para dar un paseo corto, sigue los parterres simétricos del jardín francés hasta el quiosco de música y vuelve a la iglesia. Si tienes más tiempo, busca las plantas etiquetadas del jardín botánico y continúa hasta la rosaleda. Puedes alargar el paseo por los senderos sinuosos del jardín inglés.',
    links: ['Iglesia de Notre-Dame-en-Saint-Melaine', 'Place Sainte-Anne', 'Horarios municipales', 'Entradas y accesibilidad'],
    faq: [
      ['¿Por qué puerta vuelvo al casco antiguo?', 'Sal por la verja junto a la iglesia en la plaza Saint-Melaine. Sigue la rue Saint-Melaine hasta la plaza Hoche y continúa hasta Sainte-Anne para tomar el metro.'],
      ['¿Cómo evito la escalinata?', 'Desde la rue de Paris solo se entra por una gran escalinata. Con silla de ruedas o carrito de bebé, elige la place Saint-Melaine o la rue de la Palestine.'],
      ['¿Cuánto tiempo queda si llego a las 18:00 en diciembre?', 'El cierre habitual es a las 18:30. Solo queda media hora, incluida la vuelta a la salida.'],
      ['¿Dónde se celebra un espectáculo de luces anunciado en Rennes?', 'Comprueba la fecha y la dirección en el programa del organizador. Un anuncio para la ciudad no garantiza que el parque abra de noche.'],
      ['¿Puedo cruzar en bicicleta?', 'Hay que llevar la bicicleta o el patinete de la mano. Calcula el tiempo del trayecto a pie.'],
      ['¿Dónde puedo comprar algo de comer?', 'Hay un punto de restauración cerca de la entrada de la rue de la Palestine. Comprueba allí su horario.'],
      ['¿Qué ocurre si hace mal tiempo?', 'El parque puede cerrar incluso en horario de apertura. Prevé una ruta de vuelta que no pase por los jardines.'],
    ],
  },
};

export default function ParkWalk({ locale }: { locale: NearbyLocale }) {
  const walk = walks[locale];
  const items = 'faq' in walk ? walk.faq.map(([q, a]) => ({ q, a })) : [];
  const urls = [
    `/${locale}/alentours/saint-melaine`,
    `/${locale}/alentours/place-sainte-anne`,
    'https://environnement-sante.metropole.rennes.fr/parcs-et-jardins-de-la-metropole/',
    SITE.tourismUrl,
  ];
  return (
    <section id="saint-melaine" className="section-padding">
      <div className="max-w-4xl mx-auto space-y-5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        <h2 className="font-display text-3xl font-semibold" style={{ color: 'var(--text-primary)' }}>{walk.title}</h2>
        <p>{walk.approach}</p>
        <p>{walk.route}</p>
        {'evening' in walk && <p>{walk.evening}</p>}
        {items.length > 0 && <JsonLd data={faqSchema(items)} />}
        {items.map(({ q: question, a: answer }) => (
          <details key={question} className="rounded-xl p-5" style={{ background: 'var(--bg-tertiary)' }}>
            <summary className="cursor-pointer font-medium">{question}</summary>
            <p className="mt-3">{answer}</p>
          </details>
        ))}
        <div className="flex flex-wrap gap-4 text-sm">
          {walk.links.map((label, i) => <a key={label} className="underline" href={urls[i]}>{label}</a>)}
          {locale === 'fr' && <a className="underline" href="#map">Carte du Thabor</a>}
        </div>
        <TopicLinks locale={locale} />
      </div>
    </section>
  );
}
