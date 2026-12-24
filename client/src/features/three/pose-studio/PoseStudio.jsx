// «استودیو ژست» — the coach builds a move by posing the mannequin:
// tap a body part (or pick it from the list) -> 2–3 plain sliders, ready-made poses, mirror,
// keyframes + playback, equipment, camera presets, undo/redo, then save / send to athletes.
// State lives in one "doc" (studioDoc.js) with undo history (usePoseHistory.js).
import { useMemo, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Button, Card, Chip } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useAthletes } from '@/hooks/api/useAthletes';
import { queryKeys } from '@/hooks/api/queryKeys';
import { useCreateMove, useMoves } from '@/hooks/api/useMoves';
import { variantsApi } from '@/services/api';
import { DEFAULT_VARIANT } from '../poseMath';
import { MUSCLE_LABELS, musclesForMove } from '../muscles';
import { clipForMove } from '../rig/moveClip';
import Stage3D from '../Stage3D';
import { useModelPrefs } from '../useModelPrefs';
import { BodyPartPicker } from './BodyPartPicker';
import { JointSliders } from './JointSliders';
import { KeyframeTimeline } from './KeyframeTimeline';
import { MoveDetailsForm } from './MoveDetailsForm';
import { CAMERA_PRESETS } from './posePresets';
import { PropsPicker } from './PropsPicker';
import { QuickStart } from './QuickStart';
import * as D from './studioDoc';
import { usePoseHistory } from './usePoseHistory';

const EMPTY_DETAILS = { name: '', cue: '', muscles: {} };

export default function PoseStudio() {
  const toast = useToast();
  const queryClient = useQueryClient();
  const { prefs } = useModelPrefs();
  const { moves } = useMoves();
  const { data: athletes = [] } = useAthletes();
  const createMove = useCreateMove();
  const history = usePoseHistory(useMemo(() => D.newDoc(), []));
  const { doc, change, silent } = history;
  const [selected, setSelected] = useState('rKnee');
  const [playing, setPlaying] = useState(false);
  const [rep, setRep] = useState(0);
  const [view, setView] = useState({ az: 35, el: 12 });
  const [templateId, setTemplateId] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [details, setDetails] = useState(EMPTY_DETAILS);
  const [sendTo, setSendTo] = useState([]);
  const [saving, setSaving] = useState(false);
  const viewRef = useRef(null);

  const clip = useMemo(() => D.docClip(doc), [doc]);
  const pose = doc.frames[doc.index].pose;
  const muscles = Object.keys(details.muscles).length ? details.muscles : null;

  const edit = (updater, key) => {
    setPlaying(false);
    change(updater, key);
  };

  function pickTemplate(id) {
    setTemplateId(id);
    setPlaying(false);
    const move = moves.find((m) => m.id === id);
    if (!move) {
      change(() => D.newDoc());
      setEditingId(null);
      setDetails(EMPTY_DETAILS);
      return;
    }
    change(() => D.docFromClip(clipForMove(move)));
    setEditingId(move.custom ? move.id : null);
    setDetails({
      name: move.custom ? move.name : `${move.name} (نسخه من)`,
      cue: move.cue ?? '',
      muscles: { ...(musclesForMove(move) ?? {}) },
    });
    if (move.rig?.view) setView({ ...move.rig.view });
  }

  async function save() {
    if (details.name.trim().length < 2) return toast('نام حرکت را بنویس');
    setSaving(true);
    try {
      const camera = viewRef.current?.() ?? view;
      const muscleText = Object.keys(details.muscles)
        .map((k) => MUSCLE_LABELS[k] ?? k)
        .join('، ');
      const saved = await createMove.mutateAsync(
        D.movePayload(doc, { ...details, id: editingId, muscleText, view: camera }),
      );
      setEditingId(saved.id);
      for (const athleteId of sendTo) {
        await variantsApi.save(athleteId, saved.id, { ...DEFAULT_VARIANT, ...camera });
        queryClient.invalidateQueries({ queryKey: queryKeys.variants(athleteId) });
        queryClient.invalidateQueries({ queryKey: queryKeys.chat(athleteId) });
      }
      toast(sendTo.length ? 'حرکت ذخیره و برای شاگرد ارسال شد ✅' : 'حرکت در کتابخانه ذخیره شد ✅');
    } catch (error) {
      toast(error?.message || 'ذخیره نشد؛ دوباره امتحان کن');
    } finally {
      setSaving(false);
    }
  }

  // the selected part's sliders: under the 3D view on phones, in the side panel on desktop
  const sliders = (
    <JointSliders
      partId={selected}
      pose={pose}
      mirror={doc.mirror}
      onChange={(part, key, v) =>
        edit((d) => D.setJoint(d, part, key, v), `${doc.index}.${part}.${key}`)
      }
      onReset={(part) => edit((d) => D.resetPart(d, part))}
      onCopy={(part) => edit((d) => D.copyToOtherSide(d, part))}
    />
  );

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[1.35fr_1fr]">
      <div className="flex flex-col gap-3 lg:sticky lg:top-4">
        <Stage3D
          className="min-h-[400px] lg:min-h-[540px]"
          clip={clip}
          pose={playing ? null : pose}
          playing={playing}
          view={view}
          viewRef={viewRef}
          muscles={muscles}
          prefs={prefs}
          selectedPart={playing ? null : selected}
          onPickPart={(part) => {
            if (!part) return;
            setPlaying(false);
            setSelected(part);
          }}
          onRep={setRep}
          showReadout={false}
          hint="روی هر عضو بزن تا انتخاب شود · بکش تا بچرخی"
        >
          <div className="absolute left-2.5 top-2.5 flex gap-1.5" dir="rtl">
            <StageButton label="برگرداندن" onClick={history.undo} disabled={!history.canUndo}>
              ↶
            </StageButton>
            <StageButton label="انجام دوباره" onClick={history.redo} disabled={!history.canRedo}>
              ↷
            </StageButton>
          </div>
          <div
            className="absolute inset-x-2.5 bottom-2.5 flex flex-wrap justify-center gap-1.5"
            dir="rtl"
          >
            {CAMERA_PRESETS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setView({ az: c.az, el: c.el })}
                className="border-line bg-ink/80 hover:border-sage rounded-full border px-3 py-1 text-[11.5px] text-white"
              >
                {c.label}
              </button>
            ))}
          </div>
        </Stage3D>
        <div className="lg:hidden">{sliders}</div>
        <KeyframeTimeline
          doc={doc}
          playing={playing}
          rep={rep}
          onSelect={(i) => {
            setPlaying(false);
            silent((d) => ({ ...d, index: i }));
          }}
          onAdd={() => edit(D.addFrame)}
          onDuplicate={() => edit(D.duplicateFrame)}
          onDelete={() => edit((d) => D.deleteFrame(d, d.index))}
          onMove={(delta) => edit((d) => D.moveFrame(d, d.index, delta))}
          onHold={(v) => change((d) => D.setHold(d, d.index, v), 'hold')}
          onSpeed={(v) => change((d) => ({ ...d, speed: v }), 'speed')}
          onReps={(v) => change((d) => ({ ...d, reps: v }), 'reps')}
          onPlay={() => setPlaying((p) => !p)}
        />
      </div>

      <div className="flex flex-col gap-3">
        <Card className="flex flex-col gap-3 p-4">
          <b className="text-sm">۱. شروع سریع</b>
          <QuickStart
            moves={moves}
            templateId={templateId}
            onTemplate={pickTemplate}
            onPreset={(preset) =>
              edit((d) => {
                const next = D.setPose(d, preset.pose);
                return {
                  ...next,
                  mirror: D.isSymmetric(preset.pose),
                  props: { ...d.props, ...(preset.props ?? {}) },
                };
              })
            }
            onOrientation={(o) => edit((d) => D.setOrientation(d, o))}
          />
        </Card>

        <Card className="flex flex-col gap-3 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <b className="text-sm">۲. تنظیم اعضای بدن</b>
            <div className="flex gap-1.5">
              <Chip on={doc.mirror} onClick={() => silent((d) => ({ ...d, mirror: !d.mirror }))}>
                قرینه {doc.mirror ? 'روشن' : 'خاموش'}
              </Chip>
              <Chip onClick={() => edit(D.resetBody)}>بازنشانی کل بدن</Chip>
            </div>
          </div>
          <BodyPartPicker selected={selected} onSelect={setSelected} />
          <div className="hidden lg:block">{sliders}</div>
        </Card>

        <Card className="flex flex-col gap-3 p-4">
          <b className="text-sm">۳. وسیله</b>
          <PropsPicker
            props={doc.props}
            onChange={(patch) => edit((d) => ({ ...d, props: { ...d.props, ...patch } }))}
          />
        </Card>

        <Card className="flex flex-col gap-3 p-4">
          <b className="text-sm">۴. مشخصات، ذخیره و ارسال</b>
          <MoveDetailsForm
            details={details}
            onChange={(patch) => setDetails((d) => ({ ...d, ...patch }))}
            athletes={athletes}
            sendTo={sendTo}
            onToggleAthlete={(id) =>
              setSendTo((list) =>
                list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
              )
            }
            onSave={save}
            saving={saving}
            editing={!!editingId}
          />
          <Button variant="ghost" size="sm" onClick={() => pickTemplate('')}>
            حرکت جدید از اول
          </Button>
        </Card>
      </div>
    </div>
  );
}

function StageButton({ label, children, ...props }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      className="border-line bg-ink/80 hover:border-sage grid h-9 w-9 place-items-center rounded-full border text-lg text-white disabled:opacity-35"
      {...props}
    >
      {children}
    </button>
  );
}
