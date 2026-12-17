import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('de', 'que-faire-a-rennes');

export default function Page() {
  return <TopicPage locale="de" slug="que-faire-a-rennes" />;
}
