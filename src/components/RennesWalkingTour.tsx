import type { NearbyLocale } from '@/lib/nearby/types';

const tourUrl = 'https://www.viator.com/es-AR/tours/Rennes/Private-walking-tour-in-Rennes/d21943-41061P3?pid=P00339361&mcid=42383&medium=link&campaign=parcduthabor';

const copy = {
  fr: {
    title: 'Découvrir Rennes avec un guide privé',
    itinerary: 'Cette visite guidée à pied d’environ 3 heures passe par la place Sainte-Anne, les monuments du centre historique et les jardins du Thabor. Le rendez-vous et la fin de la visite sont place du Parlement de Bretagne.',
    free: 'La visite guidée est payante et facultative. Le parc du Thabor reste en accès libre et gratuit, et vous pouvez suivre l’itinéraire ci-dessus à votre rythme.',
    disclosure: 'Lien affilié : nous pouvons toucher une commission si vous réservez via ce lien.',
    action: 'Voir la visite sur Viator',
  },
  en: {
    title: 'Explore Rennes with a private guide',
    itinerary: 'This private walking tour takes about 3 hours and covers Place Sainte-Anne, landmarks in the old town and the Thabor gardens. It starts and ends at Place du Parlement de Bretagne.',
    free: 'The guided tour is optional and paid. Parc du Thabor is free to enter, and you can follow the route above at your own pace.',
    disclosure: 'Affiliate link: we may earn a commission if you book through this link.',
    action: 'View the tour on Viator',
  },
  zh: {
    title: '跟随私人导游步行游览雷恩',
    itinerary: '这段私人导览步行约 3 小时，途经圣安娜广场、老城区地标和塔波花园，在布列塔尼议会广场集合并结束。',
    free: '私人导览是自选的付费项目。塔波公园免费开放，你也可以按自己的节奏走完上方路线。',
    disclosure: '联盟链接：如通过此链接预订，本站可能获得佣金。',
    action: '在 Viator 查看导览',
  },
  de: {
    title: 'Rennes bei einem privaten Rundgang entdecken',
    itinerary: 'Der private Rundgang dauert etwa 3 Stunden und führt zur Place Sainte-Anne, zu Sehenswürdigkeiten in der Altstadt und durch die Gärten des Thabor. Treffpunkt und Ende sind an der Place du Parlement de Bretagne.',
    free: 'Die Führung ist freiwillig und kostenpflichtig. Der Eintritt in den Parc du Thabor ist frei. Du kannst der Route oben auch auf eigene Faust folgen.',
    disclosure: 'Affiliate-Link: Bei einer Buchung über diesen Link können wir eine Provision erhalten.',
    action: 'Führung auf Viator ansehen',
  },
  it: {
    title: 'Scopri Rennes con una guida privata',
    itinerary: 'Il tour privato a piedi dura circa 3 ore e tocca Place Sainte-Anne, i monumenti del centro storico e i giardini del Thabor. Il ritrovo e la conclusione sono in Place du Parlement de Bretagne.',
    free: 'Il tour guidato è facoltativo e a pagamento. L’ingresso al Parc du Thabor è gratuito e puoi seguire l’itinerario qui sopra al tuo ritmo.',
    disclosure: 'Link di affiliazione: potremmo ricevere una commissione se prenoti tramite questo link.',
    action: 'Vedi il tour su Viator',
  },
  es: {
    title: 'Descubre Rennes con un guía privado',
    itinerary: 'Este recorrido privado a pie dura unas 3 horas y pasa por la plaza Sainte-Anne, los monumentos del casco histórico y los jardines del Thabor. Empieza y termina en la Place du Parlement de Bretagne.',
    free: 'La visita guiada es opcional y de pago. La entrada al Parc du Thabor es gratuita y puedes seguir el itinerario anterior a tu ritmo.',
    disclosure: 'Enlace de afiliado: podemos recibir una comisión si reservas mediante este enlace.',
    action: 'Ver el tour en Viator',
  },
};

export default function RennesWalkingTour({ locale }: { locale: NearbyLocale }) {
  const tour = copy[locale];

  return (
    <section
      aria-labelledby="rennes-walking-tour"
      className="mt-8 rounded-xl border p-5 sm:p-6"
      style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}
    >
      <h2 id="rennes-walking-tour" className="font-display text-2xl font-semibold" style={{ color: 'var(--text-primary)' }}>
        {tour.title}
      </h2>
      <p className="mt-3" style={{ color: 'var(--text-secondary)' }}>{tour.itinerary}</p>
      <p className="mt-2" style={{ color: 'var(--text-secondary)' }}>{tour.free}</p>
      <p id="rennes-walking-tour-disclosure" className="mb-3 mt-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
        {tour.disclosure}
      </p>
      <a
        href={tourUrl}
        rel="sponsored"
        aria-describedby="rennes-walking-tour-disclosure"
        className="rennes-walking-tour-link rounded-lg px-5 py-3"
      >
        {tour.action}
      </a>
    </section>
  );
}
