import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('zh', 'horaires');

export default function Page() {
  return <TopicPage locale="zh" slug="horaires" />;
}
