import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('de', 'plan');

export default function Page() {
  return <TopicPage locale="de" slug="plan" />;
}
