// One before/after result card.
export function ResultCard({ result }) {
  return (
    <article className="border-line/60 bg-surface-card flex flex-col gap-3 rounded-[22px] border p-6">
      <div className="flex items-center justify-between">
        <b className="text-lg">{result.name}</b>
        <span className="bg-lime/10 text-lime rounded-full px-3 py-0.5 text-xs">{result.goal}</span>
      </div>
      <div>
        <b className="text-lime text-3xl font-black">{result.headline}</b>
        <p className="text-mute text-sm">{result.sub}</p>
      </div>
      <div className="grid grid-cols-2 gap-2 text-center text-sm">
        <div className="bg-ink rounded-xl p-3">
          <span className="text-mute text-xs">قبل</span>
          <br />
          {result.before}
        </div>
        <div className="bg-lime/10 text-lime rounded-xl p-3">
          <span className="text-xs">بعد</span>
          <br />
          {result.after}
        </div>
      </div>
      <p className="text-soft text-sm leading-7">«{result.quote}»</p>
    </article>
  );
}
