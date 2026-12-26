// Upload form for a medical test (title, date, image or PDF). Used on the athlete's «آزمایش‌ها» page.
import { useRef, useState } from 'react';
import { Button, Icon, TextField } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useMedicalTestActions } from '@/hooks/api/useMedicalTests';
import { ACCEPT, prepareMedicalFile } from './prepareMedicalFile';

const today = () => new Date().toISOString().slice(0, 10);

export function MedicalTestUploader({ athleteId }) {
  const toast = useToast();
  const { upload } = useMedicalTestActions(athleteId);
  const fileInput = useRef(null);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(today());
  const [file, setFile] = useState(null);
  const [preparing, setPreparing] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (!title.trim()) return toast('عنوان آزمایش را بنویس (مثلاً آزمایش خون کامل)');
    if (!file) return toast('عکس یا PDF برگه آزمایش را انتخاب کن');
    setPreparing(true);
    try {
      const dataUrl = await prepareMedicalFile(file);
      await upload.mutateAsync({ title: title.trim(), date, fileName: file.name, dataUrl });
      setTitle('');
      setFile(null);
      if (fileInput.current) fileInput.current.value = '';
      toast('آزمایش ارسال شد؛ مربی آن را می‌بیند ✅');
    } catch (error) {
      toast(error.message);
    } finally {
      setPreparing(false);
    }
  }

  const busy = preparing || upload.isPending;
  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
        <TextField
          label="عنوان"
          placeholder="مثلاً آزمایش خون کامل، ویتامین D، تیروئید"
          value={title}
          maxLength={120}
          onChange={(e) => setTitle(e.target.value)}
        />
        <TextField
          label="تاریخ آزمایش"
          type="date"
          dir="ltr"
          value={date}
          max={today()}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>
      <label className="border-line hover:border-sage flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-dashed p-5 text-center transition">
        <Icon name="upload" className="text-sage h-6 w-6" />
        <span className="text-sm font-bold">
          {file ? file.name : 'انتخاب عکس یا PDF برگه آزمایش'}
        </span>
        <span className="text-mute text-xs">عکس‌ها خودکار کوچک می‌شوند · PDF حداکثر ۳ مگابایت</span>
        <input
          ref={fileInput}
          type="file"
          accept={ACCEPT}
          className="hidden"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
      </label>
      <Button type="submit" className="self-start" disabled={busy}>
        {busy ? 'در حال ارسال…' : 'ارسال برای مربی'}
      </Button>
    </form>
  );
}
