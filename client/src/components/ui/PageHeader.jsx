// Title row at the top of each panel page (title, subtitle, optional action buttons).
export function PageHeader({ title, subtitle, actions }) {
  return (
    <header className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-black sm:text-[28px]">{title}</h1>
        {subtitle && <p className="text-mute mt-1 text-sm">{subtitle}</p>}
      </div>
      {actions}
    </header>
  );
}
