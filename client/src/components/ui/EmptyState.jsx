// Dashed box for "nothing here yet".
export function EmptyState({ title, children }) {
  return (
    <div className="border-line rounded-2xl border border-dashed p-8 text-center">
      <p className="font-bold">{title}</p>
      {children && <div className="text-mute mt-2 text-sm">{children}</div>}
    </div>
  );
}
