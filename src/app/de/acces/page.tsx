import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('de', 'acces');

export default function Page() {
  return <TopicPage locale="de" slug="acces" />;
}
