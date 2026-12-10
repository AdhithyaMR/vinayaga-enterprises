import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center bg-ivory-50 px-4 py-16 text-center">
      <span className="rounded-full bg-forest-900 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-gold-400">
        Page Not Found
      </span>
      <h1 className="mt-4 font-display text-4xl font-semibold text-charcoal-900 sm:text-5xl">
        Looking for a Door or Interior Product?
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal-600">
        The page you requested could not be found. Browse our product categories or return to
        the Vinayaga Enterprises homepage.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-forest-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-forest-800"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/products/"
          className="inline-flex items-center rounded-xl border border-charcoal-300 bg-white px-5 py-3 text-sm font-semibold text-charcoal-800 transition hover:bg-ivory-100"
        >
          Explore Products
        </Link>
      </div>
    </div>
  );
}
