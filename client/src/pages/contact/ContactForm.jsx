// Consultation form. ?plan=basic|pro|vip in the URL preselects the plan.
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button, Icon, SelectField, TextAreaField, TextField } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { contactPage } from '@/data/contact';
import { plans } from '@/data/plans';
import { useSendContact } from '@/hooks/api/useContact';
import { isValidMobile } from '@/utils/digits';
import { buildContactMessage } from './buildContactMessage';

export function ContactForm() {
  const [searchParams] = useSearchParams();
  const toast = useToast();
  const sendContact = useSendContact();
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const field = (name) => String(form.get(name) ?? '');

    const newErrors = {};
    if (field('name').trim().length < 2) newErrors.name = 'نام خود را وارد کنید.';
    if (!isValidMobile(field('phone')))
      newErrors.phone = 'شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد.';
    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;

    const planName = plans.find((p) => p.id === field('plan'))?.name ?? '';
    const message = buildContactMessage({
      name: field('name'),
      phone: field('phone'),
      age: field('age'),
      weight: field('weight'),
      goal: field('goal'),
      planName,
      note: field('note'),
    });
    sendContact.mutate(message, {
      onSuccess: () => setSent(true),
      onError: (error) =>
        toast(error instanceof Error ? error.message : 'ارسال نشد؛ دوباره امتحان کن'),
    });
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-3 py-10">
        <span className="bg-lime text-ink grid h-14 w-14 place-items-center rounded-full">
          <Icon name="check" className="h-7 w-7" />
        </span>
        <h2 className="text-xl font-bold">{contactPage.successTitle}</h2>
        <p className="text-mute">{contactPage.successText}</p>
        <Button variant="ghost" onClick={() => setSent(false)}>
          ثبت درخواست دیگر
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" noValidate>
      <h2 className="text-xl font-bold sm:col-span-2">{contactPage.formTitle}</h2>
      <TextField name="name" label="نام *" error={errors.name} />
      <TextField name="phone" label="موبایل *" dir="ltr" inputMode="tel" error={errors.phone} />
      <TextField name="age" label="سن" inputMode="numeric" />
      <TextField name="weight" label="وزن" inputMode="decimal" />
      <SelectField name="goal" label="هدف" defaultValue="">
        <option value="">انتخاب کن</option>
        {contactPage.goals.map((goal) => (
          <option key={goal}>{goal}</option>
        ))}
      </SelectField>
      <SelectField name="plan" label="پلن مورد نظر" defaultValue={searchParams.get('plan') ?? ''}>
        <option value="">انتخاب کن</option>
        {plans.map((plan) => (
          <option key={plan.id} value={plan.id}>
            {plan.name}
          </option>
        ))}
      </SelectField>
      <div className="sm:col-span-2">
        <TextAreaField name="note" label="توضیحات" />
      </div>
      <Button type="submit" className="sm:col-span-2" disabled={sendContact.isPending}>
        {sendContact.isPending ? 'در حال ارسال…' : 'ارسال درخواست'}
      </Button>
    </form>
  );
}
