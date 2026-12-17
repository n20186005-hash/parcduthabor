import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('en', 'que-faire-a-rennes');

export default function Page() {
  return <TopicPage locale="en" slug="que-faire-a-rennes" />;
}
