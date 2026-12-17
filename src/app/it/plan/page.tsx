import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('it', 'plan');

export default function Page() {
  return <TopicPage locale="it" slug="plan" />;
}
