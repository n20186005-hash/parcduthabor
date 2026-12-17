import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('en', 'plan');

export default function Page() {
  return <TopicPage locale="en" slug="plan" />;
}
