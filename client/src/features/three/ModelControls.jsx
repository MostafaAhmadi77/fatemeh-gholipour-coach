// Viewer option chips: realistic/simple model, working muscles, body type, sex.
import { Chip } from '@/components/ui';
import { useModelPrefs } from './useModelPrefs';

export default function ModelControls() {
  const { prefs, updatePrefs } = useModelPrefs();

  return (
    <div className="border-line bg-ink flex flex-col gap-2 rounded-2xl border p-3">
      <p className="text-mute text-[11.5px]">نمایش مدل</p>
      <div className="flex flex-wrap items-center gap-1.5">
        <Chip on={prefs.mode === 'real'} onClick={() => updatePrefs({ mode: 'real' })}>
          آدمک واقعی
        </Chip>
        <Chip on={prefs.mode === 'simple'} onClick={() => updatePrefs({ mode: 'simple' })}>
          مدل ساده
        </Chip>
        <span className="bg-line mx-1 h-5 w-px" />
        <Chip on={prefs.muscles} onClick={() => updatePrefs({ muscles: !prefs.muscles })}>
          عضلات درگیر
        </Chip>
      </div>
      {prefs.mode === 'real' && (
        <div className="flex flex-wrap items-center gap-1.5">
          <Chip on={prefs.body === 'thin'} onClick={() => updatePrefs({ body: 'thin' })}>
            لاغر
          </Chip>
          <Chip on={prefs.body === 'avg'} onClick={() => updatePrefs({ body: 'avg' })}>
            متوسط
          </Chip>
          <Chip on={prefs.body === 'musc'} onClick={() => updatePrefs({ body: 'musc' })}>
            عضلانی
          </Chip>
          <span className="bg-line mx-1 h-5 w-px" />
          <Chip on={prefs.sex === 'f'} onClick={() => updatePrefs({ sex: 'f' })}>
            زن
          </Chip>
          <Chip on={prefs.sex === 'm'} onClick={() => updatePrefs({ sex: 'm' })}>
            مرد
          </Chip>
        </div>
      )}
    </div>
  );
}
