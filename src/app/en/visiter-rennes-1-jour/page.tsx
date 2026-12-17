import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('en', 'visiter-rennes-1-jour');

export default function Page() {
  return <TopicPage locale="en" slug="visiter-rennes-1-jour" />;
}
