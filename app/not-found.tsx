import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[60svh] flex-col items-start justify-center py-20">
      <h1 className="h2">This page isn&apos;t here</h1>
      <p className="mt-4 max-w-[44ch] text-lg text-stone">The link may be old or mistyped. Everything we make is on one page.</p>
      <Link href="/#range" className="btn btn-leaf mt-8">
        See our products
      </Link>
    </div>
  );
}
