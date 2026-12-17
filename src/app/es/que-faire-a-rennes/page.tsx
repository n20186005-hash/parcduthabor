import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('es', 'que-faire-a-rennes');

export default function Page() {
  return <TopicPage locale="es" slug="que-faire-a-rennes" />;
}
