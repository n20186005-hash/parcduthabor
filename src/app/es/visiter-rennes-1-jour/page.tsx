import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('es', 'visiter-rennes-1-jour');

export default function Page() {
  return <TopicPage locale="es" slug="visiter-rennes-1-jour" />;
}
