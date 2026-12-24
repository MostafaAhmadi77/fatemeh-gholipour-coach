// "/coach" — greeting, stats, recent activity, latest form checks, contact-form inbox.
import { Card, CardTitle, Icon, Loader, PageHeader, StatCard } from '@/components/ui';
import { ActivityFeed } from '@/features/coach/ActivityFeed';
import { ContactInbox } from '@/features/coach/ContactInbox';
import { useCoachOverview } from '@/features/coach/useCoachOverview';
import { FormReportList } from '@/features/formCheck/FormReportList';
import { fullDate, greeting } from '@/utils/dates';
import { toPersianDigits } from '@/utils/digits';

export default function DashboardPage() {
  const overview = useCoachOverview();
  if (overview.isLoading) return <Loader />;

  return (
    <div className="flex flex-col gap-5">
      <PageHeader title={`${greeting()}، سارا 👋`} subtitle={fullDate()} />

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <StatCard
          highlight
          value={toPersianDigits(overview.athletes.length)}
          label="شاگرد فعال"
          icon={<Icon name="users" />}
        />
        <StatCard
          value={toPersianDigits(overview.sentPrograms)}
          label="برنامه ارسال‌شده"
          icon={<Icon name="clip" />}
        />
        <StatCard
          value={toPersianDigits(overview.unreadTotal)}
          label="پیام خوانده‌نشده"
          icon={<Icon name="chat" />}
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <Card>
          <CardTitle className="mb-3">فعالیت‌های اخیر</CardTitle>
          <ActivityFeed items={overview.activity} />
        </Card>
        <Card>
          <CardTitle className="mb-3">گزارش‌های بررسی فرم</CardTitle>
          <FormReportList reports={overview.latestReports} />
        </Card>
      </div>

      <ContactInbox />
    </div>
  );
}
