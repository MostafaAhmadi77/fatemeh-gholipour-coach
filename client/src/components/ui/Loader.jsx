// Spinner with a label, used while data loads.
export function Loader({ label = 'در حال بارگذاری…' }) {
  return (
    <div role="status" className="text-mute flex items-center justify-center gap-3 p-8 text-sm">
      <span className="border-line border-t-lime h-5 w-5 animate-spin rounded-full border-2" />
      {label}
    </div>
  );
}
