// Frame of the coach panel. The chat menu item shows the total unread count.
import { PanelLayout } from '@/components/layout/PanelLayout';
import { coachNavLinks } from '@/data/navigation';
import { useUnreadCounts } from '@/hooks/api/useChat';

export default function CoachLayout() {
  const unread = useUnreadCounts();
  const totalUnread = Object.values(unread.data ?? {}).reduce((sum, n) => sum + n, 0);
  const items = coachNavLinks.map((item) =>
    item.id === 'chat' ? { ...item, badge: totalUnread } : item,
  );
  return <PanelLayout items={items} subtitle="پنل مربی · سارا احمدی" />;
}
