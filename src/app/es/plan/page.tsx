import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('es', 'plan');

export default function Page() {
  return <TopicPage locale="es" slug="plan" />;
}
