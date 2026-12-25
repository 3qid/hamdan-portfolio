import Link from "next/link";
import { identity } from "@/data/projects";

export default function NotFound() {
  return (
    <main id="main" className="wrap flex min-h-screen flex-col justify-center py-20">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--amber)]">404</p>
      <h1 className="mt-4 display text-4xl font-bold md:text-6xl">Page not found</h1>
      <p className="mt-4 text-[var(--muted)]">That page does not exist on this portfolio.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">Back home</Link>
        <a href={`mailto:${identity.email}`} className="btn btn-ghost">Contact me</a>
      </div>
    </main>
  );
}
