import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('es', 'roseraie');

export default function Page() {
  return <TopicPage locale="es" slug="roseraie" />;
}
