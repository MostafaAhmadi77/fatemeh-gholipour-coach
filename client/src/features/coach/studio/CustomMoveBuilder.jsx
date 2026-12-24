// Studio tab 2 — "ساخت حرکت جدید": build start/end poses with sliders, preview, save to the library.
import { useMemo, useState } from 'react';
import { Button, RangeSlider, SelectField, Tabs, TextField } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useCreateMove, useMoves } from '@/hooks/api/useMoves';
import {
  DEFAULT_VARIANT,
  JOINT_LABELS,
  JOINT_LIMITS,
  musclesFromText,
  posesForMove,
  standingPoses,
  useModelPrefs,
} from '@/features/three';
import { toPersianDigits } from '@/utils/digits';
import { StageBox } from './StageBox';

const EDIT_TABS = [
  { id: 'start', label: 'حالت شروع' },
  { id: 'end', label: 'حالت پایان' },
  { id: 'play', label: '▶ پیش‌نمایش' },
];

export function CustomMoveBuilder() {
  const toast = useToast();
  const { prefs } = useModelPrefs();
  const { moves } = useMoves();
  const createMove = useCreateMove();
  const [poses, setPoses] = useState(standingPoses);
  const [editing, setEditing] = useState('end');
  const [name, setName] = useState('');
  const [muscleText, setMuscleText] = useState('');
  const [cue, setCue] = useState('');
  const [withDumbbells, setWithDumbbells] = useState(false);

  const poseIndex = editing === 'start' ? 0 : 1;
  const currentPose = poses[poseIndex];
  const muscles = useMemo(() => musclesFromText(`${muscleText} ${name}`), [muscleText, name]);
  const builtInMoves = moves.filter((m) => !m.custom);

  function setJoint(jointIndex, value) {
    setPoses((previous) => {
      const next = [[...previous[0]], [...previous[1]]];
      next[poseIndex][jointIndex] = value;
      return next;
    });
  }

  function startFrom(moveId) {
    const move = builtInMoves.find((m) => m.id === moveId);
    if (!move) return;
    const [start, end] = posesForMove(move);
    setPoses([[...start], [...end]]);
    setWithDumbbells(!!move.dumbbells);
  }

  async function save() {
    if (name.trim().length < 2) return toast('نام حرکت را بنویس');
    await createMove.mutateAsync({
      name: name.trim(),
      muscle: muscleText.trim() || 'حرکت اختصاصی',
      cue: cue.trim(),
      custom: true,
      pose: poses,
      dumbbells: withDumbbells,
    });
    toast('حرکت جدید به کتابخانه اضافه شد ✅');
    setName('');
    setCue('');
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[1.35fr_1fr]">
      <StageBox
        poses={poses}
        staticPose={editing === 'play' ? null : currentPose}
        variant={DEFAULT_VARIANT}
        dumbbells={withDumbbells}
        muscles={muscles}
        prefs={prefs}
      />

      <div className="flex flex-col gap-3">
        <p className="text-mute text-[13px] leading-7">
          حالت شروع و پایان حرکت را با اسلایدرها بساز؛ آدمک بین این دو حالت حرکت می‌کند.
        </p>
        <SelectField
          label="شروع از روی حرکت آماده"
          defaultValue=""
          onChange={(event) => startFrom(event.target.value)}
        >
          <option value="">ایستاده (خالی)</option>
          {builtInMoves.map((move) => (
            <option key={move.id} value={move.id}>
              {move.name}
            </option>
          ))}
        </SelectField>
        <Tabs items={EDIT_TABS} value={editing} onChange={setEditing} />

        {editing !== 'play' &&
          JOINT_LABELS.map((label, index) => (
            <RangeSlider
              key={label}
              label={label}
              value={currentPose[index]}
              min={JOINT_LIMITS[index][0]}
              max={JOINT_LIMITS[index][1]}
              format={(v) => (index < 2 ? toPersianDigits(v) : `${toPersianDigits(v)}°`)}
              onChange={(v) => setJoint(index, v)}
            />
          ))}

        <TextField
          label="نام حرکت"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="مثلاً اسکات سومو"
        />
        <TextField
          label="عضلات درگیر"
          value={muscleText}
          onChange={(event) => setMuscleText(event.target.value)}
          placeholder="مثلاً ران و باسن"
        />
        <TextField label="نکته اجرا" value={cue} onChange={(event) => setCue(event.target.value)} />
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="accent-sage"
            checked={withDumbbells}
            onChange={(event) => setWithDumbbells(event.target.checked)}
          />
          با دمبل
        </label>
        <Button onClick={save} disabled={createMove.isPending}>
          ذخیره در کتابخانه حرکات
        </Button>
      </div>
    </div>
  );
}
