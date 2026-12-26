// Request form step: the coach's draft program (free text or loaded from the athlete's current program).
// Athlete info (level, injuries, notes…) is in AthleteInfoInput.jsx.
import { useState } from 'react';
import { Button, Icon, TextAreaField } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { assistantApi } from '@/services/api';

const PLACEHOLDER = `مثلاً:
شنبه: اسکات ۴×۱۲، لانج ۳×۱۰، پلانک ۳×۴۰ ثانیه
دوشنبه: پرس سرشانه ۳×۱۲، جلو بازو ۳×۱۲
چهارشنبه: ددلیفت رومانیایی ۴×۱۰، هیپ تراست ۴×۱۲`;

export function DraftInput({ athleteId, value, onChange }) {
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const set = (patch) => onChange({ ...value, ...patch });

  async function loadCurrent() {
    setLoading(true);
    try {
      const { text } = await assistantApi.currentProgram(athleteId);
      if (!text) toast('این شاگرد هنوز برنامه‌ای ندارد');
      else set({ draftText: text });
    } catch (error) {
      toast(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <TextAreaField
        label="پیش‌نویس برنامه"
        value={value.draftText}
        onChange={(e) => set({ draftText: e.target.value })}
        placeholder={PLACEHOLDER}
        className="min-h-[180px] leading-7"
      />
      <Button
        size="sm"
        variant="ghost"
        className="self-start"
        onClick={loadCurrent}
        disabled={loading}
      >
        <Icon name="clip" className="h-4 w-4" />
        {loading ? 'در حال بارگذاری…' : 'بارگذاری برنامه فعلی شاگرد'}
      </Button>
    </div>
  );
}
