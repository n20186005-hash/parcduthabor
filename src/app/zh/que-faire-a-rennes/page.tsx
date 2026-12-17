import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('zh', 'que-faire-a-rennes');

export default function Page() {
  return <TopicPage locale="zh" slug="que-faire-a-rennes" />;
}
