// Studio tab 1 — "تنظیم برای شاگرد": tune a move for one athlete (depth, angles, stance, tempo,
// note, camera angle). The athlete sees exactly this version in their panel.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Button, RangeSlider, SelectField, TextAreaField } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useMoves, useSaveVariant, useVariants } from '@/hooks/api/useMoves';
import {
  DEFAULT_VARIANT,
  musclesForMove,
  posesForMove,
  useModelPrefs,
  withDefaults,
} from '@/features/three';
import { toPersianDigits } from '@/utils/digits';
import { StageBox } from './StageBox';

const percent = (value) => `${toPersianDigits(Math.round(value * 100))}٪`;
const degrees = (value) => `${toPersianDigits(value)}°`;
const seconds = (value) => toPersianDigits(value.toFixed(1));

export function VariantTuner({ athletes }) {
  const toast = useToast();
  const { prefs } = useModelPrefs();
  const { moves, byId } = useMoves();
  const [athleteId, setAthleteId] = useState(athletes[0]?.id ?? '');
  const [moveId, setMoveId] = useState('squat');
  const [variant, setVariant] = useState(DEFAULT_VARIANT);
  const savedVariants = useVariants(athleteId);
  const saveVariant = useSaveVariant(athleteId);
  const viewRef = useRef(null);
  const move = byId(moveId);

  // load the saved tuning when athlete or move changes
  useEffect(() => {
    setVariant(withDefaults(savedVariants.data?.[moveId]));
  }, [savedVariants.data, moveId]);

  const poses = useMemo(() => posesForMove(move), [move]);
  const muscles = useMemo(() => musclesForMove(move), [move]);
  const view = useMemo(() => ({ az: variant.az, el: variant.el }), [variant.az, variant.el]);
  const update = (patch) => setVariant((v) => ({ ...v, ...patch }));

  async function save() {
    const cameraAngle = viewRef.current?.() ?? { az: variant.az, el: variant.el };
    await saveVariant.mutateAsync({ moveId, variant: { ...variant, ...cameraAngle } });
    toast('تنظیم برای شاگرد ذخیره شد ✅');
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[1.35fr_1fr]">
      <StageBox
        poses={poses}
        seq={move.seq}
        variant={variant}
        view={view}
        viewRef={viewRef}
        dumbbells={move.dumbbells}
        bench={move.id === 'hip-thrust'}
        muscles={muscles}
        prefs={prefs}
      />

      <div className="flex flex-col gap-3">
        <p className="text-mute text-[13px] leading-7">
          حرکت پایه را انتخاب کن و برای هر شاگرد جدا تنظیم کن. شاگرد همین نسخه را در پنلش می‌بیند و
          می‌تواند دورش بچرخد.
        </p>
        <div className="grid grid-cols-2 gap-2">
          <SelectField
            label="شاگرد"
            value={athleteId}
            onChange={(event) => setAthleteId(event.target.value)}
          >
            {athletes.map((athlete) => (
              <option key={athlete.id} value={athlete.id}>
                {athlete.name}
                {athlete.goal ? ` · ${athlete.goal}` : ''}
              </option>
            ))}
          </SelectField>
          <SelectField
            label="حرکت"
            value={moveId}
            onChange={(event) => setMoveId(event.target.value)}
          >
            {moves.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
                {m.custom ? ' (اختصاصی)' : ''}
              </option>
            ))}
          </SelectField>
        </div>

        <h3 className="mt-1 text-sm font-bold">فرم حرکت</h3>
        <RangeSlider
          label="عمق / دامنه حرکت"
          value={variant.depth}
          min={0.4}
          max={1.3}
          step={0.05}
          format={percent}
          onChange={(v) => update({ depth: v })}
        />
        <RangeSlider
          label="خم شدن بیشتر/کمتر تنه"
          value={variant.torso}
          min={-20}
          max={30}
          format={degrees}
          onChange={(v) => update({ torso: v })}
        />
        <RangeSlider
          label="خم شدن بیشتر/کمتر زانو"
          value={variant.knee}
          min={-25}
          max={25}
          format={degrees}
          onChange={(v) => update({ knee: v })}
        />
        <RangeSlider
          label="زاویه بازو"
          value={variant.arm}
          min={-40}
          max={40}
          format={degrees}
          onChange={(v) => update({ arm: v })}
        />
        <RangeSlider
          label="عرض پاها"
          value={variant.stance}
          min={0.7}
          max={1.6}
          step={0.05}
          format={percent}
          onChange={(v) => update({ stance: v })}
        />
        <RangeSlider
          label="چرخش پنجه به بیرون"
          value={variant.toe}
          min={0}
          max={35}
          format={degrees}
          onChange={(v) => update({ toe: v })}
        />

        <h3 className="mt-1 text-sm font-bold">تمپو (ثانیه)</h3>
        <div className="grid grid-cols-3 gap-3">
          <RangeSlider
            label="پایین رفتن"
            value={variant.down}
            min={0.4}
            max={4}
            step={0.1}
            format={seconds}
            onChange={(v) => update({ down: v })}
          />
          <RangeSlider
            label="مکث"
            value={variant.hold}
            min={0}
            max={3}
            step={0.1}
            format={seconds}
            onChange={(v) => update({ hold: v })}
          />
          <RangeSlider
            label="بالا آمدن"
            value={variant.up}
            min={0.4}
            max={4}
            step={0.1}
            format={seconds}
            onChange={(v) => update({ up: v })}
          />
        </div>

        <TextAreaField
          label="یادداشت برای شاگرد"
          value={variant.note}
          onChange={(event) => update({ note: event.target.value })}
          placeholder="مثلاً: فعلاً تا ۸۵٪ پایین برو"
        />
        <div className="grid grid-cols-2 gap-2">
          <Button onClick={save} disabled={!athleteId || saveVariant.isPending}>
            ذخیره برای شاگرد
          </Button>
          <Button variant="ghost" onClick={() => setVariant({ ...DEFAULT_VARIANT })}>
            بازنشانی
          </Button>
        </div>
        <p className="text-mute text-xs">
          زاویه دوربین فعلی هم ذخیره می‌شود؛ شاگرد حرکت را از همین زاویه می‌بیند.
        </p>
      </div>
    </div>
  );
}
