import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('zh', 'roseraie');

export default function Page() {
  return <TopicPage locale="zh" slug="roseraie" />;
}
