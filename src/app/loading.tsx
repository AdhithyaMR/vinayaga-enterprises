export default function Loading() {
  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center bg-white px-4">
      <div className="relative flex h-12 w-12 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-gold-400/30" />
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-forest-900 border-t-gold-500" />
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal-500">
        Loading Vinayaga Enterprises...
      </p>
    </div>
  );
}
