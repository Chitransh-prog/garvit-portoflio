import Link from "next/link";

export default function NotFound() {
  return (
    <div className="dj-shell min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md space-y-5">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--dj-bg-elev)] border border-[var(--dj-card-border)] text-xs font-bold uppercase tracking-widest text-[var(--dj-coral)]">
          Error 404
        </span>
        <h1 className="dj-display text-5xl sm:text-6xl font-extrabold">
          Page not{" "}
          <span className="dj-serif italic font-normal text-[var(--dj-coral)]">
            found.
          </span>
        </h1>
        <p className="text-sm text-[var(--dj-muted)]">
          The page or case study you are looking for does not exist or may have been unpublished.
        </p>
        <Link href="/" className="dj-btn-dark">
          Back to home
        </Link>
      </div>
    </div>
  );
}
