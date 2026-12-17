import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('de', 'visiter-rennes-1-jour');

export default function Page() {
  return <TopicPage locale="de" slug="visiter-rennes-1-jour" />;
}
