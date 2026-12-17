import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('zh', 'visiter-rennes-1-jour');

export default function Page() {
  return <TopicPage locale="zh" slug="visiter-rennes-1-jour" />;
}
