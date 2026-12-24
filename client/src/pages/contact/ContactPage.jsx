// "/contact" — consultation form + contact info.
import { PageHero, Section } from '@/components/ui';
import { contactPage } from '@/data/contact';
import { ContactForm } from './ContactForm';
import { ContactInfo } from './ContactInfo';

export default function ContactPage() {
  return (
    <>
      <PageHero {...contactPage.hero} />
      <Section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="border-line/60 bg-surface-card rounded-[22px] border p-6">
          <ContactForm />
        </div>
        <ContactInfo />
      </Section>
    </>
  );
}
