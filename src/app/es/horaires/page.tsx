import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('es', 'horaires');

export default function Page() {
  return <TopicPage locale="es" slug="horaires" />;
}
