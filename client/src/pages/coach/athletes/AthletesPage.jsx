// "/coach/athletes" — searchable athlete list + «افزودن شاگرد» button.
import { useState } from 'react';
import { Button, Card, EmptyState, Icon, Loader, PageHeader } from '@/components/ui';
import { useAthletes } from '@/hooks/api/useAthletes';
import { useUnreadCounts } from '@/hooks/api/useChat';
import { AddAthleteModal } from '@/features/coach/AddAthleteModal';
import { AthleteList } from '@/features/coach/AthleteList';
import { toPersianDigits } from '@/utils/digits';

export default function AthletesPage() {
  const { data: athletes = [], isLoading } = useAthletes();
  const unread = useUnreadCounts();
  const [search, setSearch] = useState('');
  const [adding, setAdding] = useState(false);
  const filtered = athletes.filter(
    (a) =>
      !search ||
      a.name.includes(search) ||
      a.phone.includes(search) ||
      toPersianDigits(a.phone).includes(search),
  );

  return (
    <div>
      <PageHeader
        title="شاگردان"
        subtitle={`${toPersianDigits(athletes.length)} شاگرد · خودتان اضافه کنید یا شاگرد از صفحه ثبت‌نام حساب بسازد.`}
        actions={
          <Button onClick={() => setAdding(true)}>
            <Icon name="plus" className="h-4 w-4" /> افزودن شاگرد
          </Button>
        }
      />
      <AddAthleteModal open={adding} onClose={() => setAdding(false)} />
      <Card>
        <label className="border-line bg-ink mb-4 flex items-center gap-2 rounded-full border px-4">
          <Icon name="search" className="text-mute h-4 w-4" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="جستجوی نام یا شماره…"
            className="h-11 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
        {isLoading ? (
          <Loader />
        ) : filtered.length ? (
          <AthleteList
            athletes={filtered}
            unread={unread.data}
            linkTo={(a) => `/coach/athletes/${a.id}`}
          />
        ) : (
          <EmptyState title="شاگردی پیدا نشد" />
        )}
      </Card>
    </div>
  );
}
