// "/coach" — overview: greeting, key numbers, upcoming bookings, recent activity, form checks.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, CardTitle, Icon, Loader, PageHeader, StatCard } from '@/components/ui';
import { ActivityFeed } from '@/features/coach/ActivityFeed';
import { AddAthleteModal } from '@/features/coach/AddAthleteModal';
import { UpcomingBookings } from '@/features/coach/UpcomingBookings';
import { useCoachOverview } from '@/features/coach/useCoachOverview';
import { FormReportList } from '@/features/formCheck/FormReportList';
import { useBookings } from '@/hooks/api/useBookings';
import { fullDate, greeting } from '@/utils/dates';
import { toPersianDigits } from '@/utils/digits';

export default function DashboardPage() {
  const overview = useCoachOverview();
  const { data: bookings = [] } = useBookings();
  const [adding, setAdding] = useState(false);
  if (overview.isLoading) return <Loader />;

  const pending = bookings.filter((b) => b.status === 'pending').length;

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title={`${greeting()}، فاطمه 🌿`}
        subtitle={fullDate()}
        actions={
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => setAdding(true)}>
              <Icon name="plus" className="h-4 w-4" /> افزودن شاگرد
            </Button>
            <Link to="/coach/program">
              <Button size="sm" variant="ghost">
                <Icon name="clip" className="h-4 w-4" /> برنامه جدید
              </Button>
            </Link>
            <Link to="/coach/studio">
              <Button size="sm" variant="ghost">
                <Icon name="cube" className="h-4 w-4" /> استودیو
              </Button>
            </Link>
          </div>
        }
      />
      <AddAthleteModal open={adding} onClose={() => setAdding(false)} />

      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        <StatCard
          highlight
          value={toPersianDigits(overview.athletes.length)}
          label="شاگرد فعال"
          icon={<Icon name="users" />}
        />
        <StatCard
          value={toPersianDigits(pending)}
          label="نوبت در انتظار تأیید"
          icon={<Icon name="calendar" />}
        />
        <StatCard
          value={toPersianDigits(overview.unreadTotal)}
          label="پیام خوانده‌نشده"
          icon={<Icon name="chat" />}
        />
        <StatCard
          value={toPersianDigits(overview.sentPrograms)}
          label="برنامه ارسال‌شده"
          icon={<Icon name="clip" />}
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <UpcomingBookings bookings={bookings} />
        <Card>
          <CardTitle className="mb-3">فعالیت‌های اخیر</CardTitle>
          <ActivityFeed items={overview.activity} />
        </Card>
      </div>

      <Card>
        <CardTitle className="mb-3">گزارش‌های بررسی فرم</CardTitle>
        <FormReportList reports={overview.latestReports} />
      </Card>
    </div>
  );
}
