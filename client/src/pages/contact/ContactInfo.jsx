// Phone / Instagram / address cards and working hours. Content: data/contact.js
import { Icon } from '@/components/ui';
import { contactPage } from '@/data/contact';

export function ContactInfo() {
  return (
    <aside className="flex flex-col gap-4">
      {contactPage.infoCards.map((card) => (
        <div
          key={card.title}
          className="border-line/60 bg-surface-card flex items-center gap-4 rounded-[22px] border p-5"
        >
          <span className="bg-lime/10 text-lime grid h-11 w-11 place-items-center rounded-xl">
            <Icon name={card.icon} />
          </span>
          <div>
            <p className="text-mute text-sm">{card.title}</p>
            <b>{card.value}</b>
          </div>
        </div>
      ))}

      <div className="border-line/60 bg-surface-card rounded-[22px] border p-5">
        <h3 className="mb-2 font-bold">{contactPage.hoursTitle}</h3>
        {contactPage.workingDays.map((day) => (
          <div key={day} className="border-line/40 flex justify-between border-t py-2 text-sm">
            <span>{day}</span>
            <span className="text-mute">{contactPage.workingHours}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
