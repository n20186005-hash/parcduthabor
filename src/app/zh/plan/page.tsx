import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('zh', 'plan');

export default function Page() {
  return <TopicPage locale="zh" slug="plan" />;
}
