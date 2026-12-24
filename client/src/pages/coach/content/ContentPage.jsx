// "/coach/content" — the coach edits the courses and program types shown on the public site.
import { useState } from 'react';
import { PageHeader, Tabs } from '@/components/ui';
import { CatalogEditor } from '@/features/coach/content/CatalogEditor';
import { CATALOG_KINDS } from '@/features/coach/content/catalogFields';

const TABS = Object.entries(CATALOG_KINDS).map(([id, config]) => ({ id, label: config.label }));

export default function ContentPage() {
  const [kind, setKind] = useState('courses');
  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="دوره‌ها و برنامه‌ها"
        subtitle="هر تغییری اینجا بدهی، همان لحظه در صفحه‌های سایت دیده می‌شود."
      />
      <Tabs items={TABS} value={kind} onChange={setKind} />
      <CatalogEditor key={kind} kind={kind} />
    </div>
  );
}
