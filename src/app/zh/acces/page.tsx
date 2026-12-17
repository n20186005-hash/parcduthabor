import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('zh', 'acces');

export default function Page() {
  return <TopicPage locale="zh" slug="acces" />;
}
