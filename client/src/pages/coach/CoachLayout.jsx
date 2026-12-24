// Frame of the coach dashboard. Chat shows the unread count, bookings the pending count.
import { PanelLayout } from '@/components/layout/PanelLayout';
import { coachNavLinks } from '@/data/navigation';
import { useBookings } from '@/hooks/api/useBookings';
import { useUnreadCounts } from '@/hooks/api/useChat';

export default function CoachLayout() {
  const unread = useUnreadCounts();
  const bookings = useBookings();
  const badges = {
    chat: Object.values(unread.data ?? {}).reduce((sum, n) => sum + n, 0),
    bookings: (bookings.data ?? []).filter((b) => b.status === 'pending').length,
  };
  const items = coachNavLinks.map((item) => ({ ...item, badge: badges[item.id] }));
  return <PanelLayout items={items} subtitle="داشبورد مربی · فاطمه قلی‌پور" home="/coach" />;
}
