import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('it', 'visiter-rennes-1-jour');

export default function Page() {
  return <TopicPage locale="it" slug="visiter-rennes-1-jour" />;
}
