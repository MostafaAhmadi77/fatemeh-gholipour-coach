// The coach style guide the assistant learned (re-summarized after each feedback). Coach can edit it.
import { useEffect, useState } from 'react';
import { Button, Card, CardTitle, TextAreaField } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useSaveStyleGuide } from '@/hooks/api/useAssistant';
import { longDate } from '@/utils/dates';

const SOURCE_LABELS = {
  ai: 'خلاصه‌شده با هوش مصنوعی',
  auto: 'به‌روزرسانی خودکار',
  coach: 'ویرایش شما',
  empty: '',
};

export function StyleGuideEditor({ styleGuide }) {
  const toast = useToast();
  const save = useSaveStyleGuide();
  const [text, setText] = useState(styleGuide.text);
  useEffect(() => setText(styleGuide.text), [styleGuide.text]);

  async function submit() {
    try {
      await save.mutateAsync(text);
      toast('راهنمای سبک ذخیره شد ✅');
    } catch (error) {
      toast(error.message);
    }
  }

  return (
    <Card className="flex flex-col gap-3">
      <CardTitle>راهنمای سبک شما</CardTitle>
      <p className="text-mute text-xs leading-6">
        دستیار این متن را در هر برنامه رعایت می‌کند و بعد از هر تأیید، رد، امتیاز یا ویرایش شما آن
        را خودش به‌روز می‌کند. هر بند را می‌توانی اینجا اصلاح یا حذف کنی.
        {styleGuide.updatedAt &&
          ` آخرین تغییر: ${longDate(styleGuide.updatedAt)}${SOURCE_LABELS[styleGuide.source] ? ` (${SOURCE_LABELS[styleGuide.source]})` : ''}.`}
      </p>
      <TextAreaField
        aria-label="راهنمای سبک"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="- برای مبتدی‌ها تکرار ۱۲ تا ۱۵&#10;- همیشه یک حرکت اصلاحی شانه در روز بالاتنه"
        className="min-h-[220px] leading-7"
      />
      <Button
        className="self-start"
        onClick={submit}
        disabled={save.isPending || text === styleGuide.text}
      >
        ذخیره راهنما
      </Button>
    </Card>
  );
}
