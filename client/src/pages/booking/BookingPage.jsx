// "/booking" — نوبت‌دهی: pick an assessment, a day and time from the coach's open slots,
// enter name + phone, submit. Logged-in athletes get the booking in their dashboard too.
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageIntro } from '@/components/site';
import { useAuth } from '@/context/AuthContext';
import { AssessmentPicker } from '@/features/booking/AssessmentPicker';
import { BookingSuccess } from '@/features/booking/BookingSuccess';
import { LightField } from '@/features/booking/LightField';
import { SlotPicker } from '@/features/booking/SlotPicker';
import { useMe } from '@/hooks/api/useAthletes';
import { useCreateBooking, useOpenSlots } from '@/hooks/api/useBookings';
import { useCatalog } from '@/hooks/api/useCatalog';
import { isValidMobile, onlyDigits, toPersianDigits } from '@/utils/digits';
import { slotDayLabel, slotTimeLabel } from '@/utils/slots';

function Step({ number, title, children }) {
  return (
    <section className="bg-surface-raised/60 ring-line rounded-[28px] p-5 ring-1 sm:p-7">
      <h2 className="mb-5 flex items-center gap-3 text-lg font-black text-white">
        <span className="bg-emerald grid h-8 w-8 place-items-center rounded-full text-sm text-white">
          {toPersianDigits(number)}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function BookingPage() {
  const [params] = useSearchParams();
  const { session } = useAuth();
  const me = useMe();
  const { assessments } = useCatalog();
  const slots = useOpenSlots();
  const createBooking = useCreateBooking();

  const [assessmentId, setAssessmentId] = useState(params.get('assessment') ?? assessments[0]?.id);
  const [day, setDay] = useState(null);
  const [slotId, setSlotId] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', note: '' });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);

  // prefill a logged-in athlete's name and phone
  useEffect(() => {
    if (me.data)
      setForm((f) => ({
        ...f,
        name: f.name || me.data.name,
        phone: f.phone || toPersianDigits(me.data.phone),
      }));
  }, [me.data]);

  const slot = slots.data?.find((s) => s.id === slotId);
  const assessment = assessments.find((a) => a.id === assessmentId);

  async function submit(event) {
    event.preventDefault();
    const next = {};
    if (!slot) next.slot = 'روز و ساعت را انتخاب کنید.';
    if (form.name.trim().length < 2) next.name = 'نام خود را وارد کنید.';
    if (!isValidMobile(form.phone)) next.phone = 'شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد.';
    setErrors(next);
    if (Object.keys(next).length) return;

    try {
      const booking = await createBooking.mutateAsync({
        slotId,
        assessmentId,
        name: form.name.trim(),
        phone: onlyDigits(form.phone),
        note: form.note.trim(),
      });
      setDone(booking);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      setErrors({ submit: error.message });
      setSlotId(null);
    }
  }

  function reset() {
    setDone(null);
    setSlotId(null);
    setForm((f) => ({ ...f, note: '' }));
  }

  return (
    <>
      <PageIntro
        eyebrow="Book a session"
        title="نوبت‌دهی و رزرو وقت معاینات"
        text="نوع معاینه، روز و ساعت را انتخاب کن. بعد از تأیید، جزئیات برایت ارسال می‌شود."
      />
      <div className="container-site grid gap-8 py-12 lg:grid-cols-[1fr_340px]">
        {done ? (
          <div className="lg:col-span-2">
            <BookingSuccess
              booking={done}
              isAthlete={session?.role === 'athlete'}
              onAnother={reset}
            />
          </div>
        ) : (
          <>
            <form onSubmit={submit} className="flex min-w-0 flex-col gap-5" noValidate>
              <Step number={1} title="نوع معاینه">
                <AssessmentPicker
                  assessments={assessments}
                  value={assessmentId}
                  onChange={setAssessmentId}
                />
              </Step>
              <Step number={2} title="روز و ساعت">
                {slots.isLoading ? (
                  <p className="text-mute">در حال دریافت زمان‌های آزاد…</p>
                ) : slots.isError ? (
                  <p className="text-danger">دریافت زمان‌ها ممکن نشد؛ صفحه را دوباره باز کنید.</p>
                ) : (
                  <SlotPicker
                    slots={slots.data ?? []}
                    day={day}
                    onDayChange={(d) => {
                      setDay(d);
                      setSlotId(null);
                    }}
                    slotId={slotId}
                    onSlotChange={setSlotId}
                  />
                )}
                {errors.slot && <p className="text-danger mt-3 text-sm">{errors.slot}</p>}
              </Step>
              <Step number={3} title="مشخصات شما">
                <div className="grid gap-4 sm:grid-cols-2">
                  <LightField
                    label="نام و نام خانوادگی"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    error={errors.name}
                    autoComplete="name"
                  />
                  <LightField
                    label="شماره موبایل"
                    dir="ltr"
                    inputMode="tel"
                    placeholder="09xxxxxxxxx"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        phone: toPersianDigits(onlyDigits(e.target.value)).slice(0, 11),
                      })
                    }
                    error={errors.phone}
                  />
                </div>
                <div className="mt-4">
                  <LightField
                    as="textarea"
                    label="توضیحات (اختیاری)"
                    placeholder="مثلاً آسیب‌دیدگی قبلی، هدف یا سؤال"
                    value={form.note}
                    onChange={(e) => setForm({ ...form, note: e.target.value })}
                  />
                </div>
              </Step>
              {errors.submit && (
                <p className="bg-danger/15 text-danger rounded-xl p-3 text-sm">{errors.submit}</p>
              )}
              <button
                type="submit"
                disabled={createBooking.isPending}
                className="bg-sage text-ink hover:bg-sage-dark h-14 rounded-full text-[15px] font-bold transition disabled:opacity-60 lg:hidden"
              >
                {createBooking.isPending ? 'در حال ثبت…' : 'ثبت درخواست نوبت'}
              </button>
            </form>

            <aside className="bg-surface-card hidden h-fit flex-col gap-4 rounded-[28px] p-6 text-white lg:sticky lg:top-28 lg:flex">
              <h2 className="font-black">خلاصه نوبت</h2>
              <dl className="divide-line divide-y text-sm">
                <div className="flex justify-between py-3">
                  <dt className="text-mute">معاینه</dt>
                  <dd className="font-bold">{assessment?.title ?? '—'}</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-mute">روز</dt>
                  <dd className="font-bold">{slot ? slotDayLabel(slot.date) : '—'}</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-mute">ساعت</dt>
                  <dd className="font-bold">{slot ? slotTimeLabel(slot.time) : '—'}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={submit}
                disabled={createBooking.isPending}
                className="bg-sage text-ink shadow-glow hover:bg-sage-dark h-12 rounded-full font-bold transition disabled:opacity-60"
              >
                {createBooking.isPending ? 'در حال ثبت…' : 'ثبت درخواست نوبت'}
              </button>
              <p className="text-mute text-xs leading-6">
                پرداخت هزینه معاینه حضوری و در روز مراجعه انجام می‌شود.
              </p>
            </aside>
          </>
        )}
      </div>
    </>
  );
}
