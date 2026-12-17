import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('es', 'acces');

export default function Page() {
  return <TopicPage locale="es" slug="acces" />;
}
