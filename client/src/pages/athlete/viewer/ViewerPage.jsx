// "/athlete/viewer" — pick any move and see it in 3D (with the coach's tuning, if any).
import { Suspense, useState } from 'react';
import { Badge, Card, PageHeader, SelectField } from '@/components/ui';
import { useMe } from '@/hooks/api/useAthletes';
import { useMoves, useVariants } from '@/hooks/api/useMoves';
import { ModelControls, MoveViewer, VariantNote } from '@/features/three';

export default function ViewerPage() {
  const { athleteId } = useMe();
  const { moves, byId } = useMoves();
  const { data: variants = {} } = useVariants(athleteId);
  const [moveId, setMoveId] = useState('squat');
  const move = byId(moveId);
  const variant = variants[moveId];

  return (
    <div>
      <PageHeader
        title="نمایش سه‌بعدی حرکات"
        subtitle="دور آدمک بچرخ و فرم درست را از هر زاویه ببین."
      />
      <div className="grid items-start gap-4 lg:grid-cols-[1.5fr_1fr]">
        <Suspense
          fallback={<div className="bg-surface min-h-[440px] rounded-[22px] lg:min-h-[560px]" />}
        >
          <MoveViewer move={move} variant={variant} className="min-h-[440px] lg:min-h-[560px]" />
        </Suspense>
        <div className="flex flex-col gap-3">
          <SelectField
            label="حرکت"
            value={moveId}
            onChange={(event) => setMoveId(event.target.value)}
          >
            {moves.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
                {variants[m.id] ? ' ✓' : ''}
              </option>
            ))}
          </SelectField>
          <Card className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <b className="text-lg">{move.name}</b>
              <Badge>{move.muscle}</Badge>
            </div>
            <p className="text-soft text-sm leading-7">{move.cue}</p>
            <VariantNote variant={variant} showUp={false} className="bg-ink" />
          </Card>
          <Suspense fallback={null}>
            <ModelControls />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
