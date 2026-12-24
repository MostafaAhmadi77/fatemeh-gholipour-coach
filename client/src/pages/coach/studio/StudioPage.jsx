// "/coach/studio" — 3D studio with three tabs: tune for an athlete, build a move, move from video.
import { Suspense, useState } from 'react';
import { EmptyState, Loader, PageHeader, Tabs } from '@/components/ui';
import { useAthletes } from '@/hooks/api/useAthletes';
import { CustomMoveBuilder } from '@/features/coach/studio/CustomMoveBuilder';
import { VariantTuner } from '@/features/coach/studio/VariantTuner';
import { VideoMoveBuilder } from '@/features/coach/studio/VideoMoveBuilder';
import { ModelControls } from '@/features/three';

const STUDIO_TABS = [
  { id: 'athlete', label: 'تنظیم و ارسال برای شاگرد' },
  { id: 'custom', label: 'ساخت حرکت جدید' },
  { id: 'video', label: 'حرکت از ویدیو' },
];

export default function StudioPage() {
  const [tab, setTab] = useState('athlete');
  const { data: athletes = [], isLoading } = useAthletes();

  return (
    <div>
      <PageHeader
        title="استودیو سه‌بعدی"
        subtitle="حرکت را برای هر شاگرد تنظیم کن و بفرست (شاگرد در پنلش و در چت می‌بیند)، حرکت تازه بساز یا از ویدیوی خودت حرکت سه‌بعدی بگیر."
      />
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <Tabs value={tab} onChange={setTab} items={STUDIO_TABS} />
        <Suspense fallback={null}>
          <ModelControls />
        </Suspense>
      </div>

      {tab === 'athlete' &&
        (isLoading ? (
          <Loader />
        ) : athletes.length ? (
          <VariantTuner athletes={athletes} />
        ) : (
          <EmptyState title="هنوز شاگردی ندارید" />
        ))}
      {tab === 'custom' && <CustomMoveBuilder />}
      {tab === 'video' && <VideoMoveBuilder />}
    </div>
  );
}
