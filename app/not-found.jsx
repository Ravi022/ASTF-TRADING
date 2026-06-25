import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-light text-center px-4">
      <p className="font-condensed text-xs font-bold uppercase tracking-[0.22em] text-brand-orange">404</p>
      <h1 className="font-display mt-4 text-5xl text-brand-dark">Page Not Found</h1>
      <p className="mt-4 max-w-md text-sm leading-7 text-brand-text-muted">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-lg bg-brand-orange px-6 py-3 font-condensed text-sm font-bold uppercase tracking-[0.08em] text-white transition hover:bg-brand-orange-dark"
      >
        Back to Home
      </Link>
    </div>
  );
}
