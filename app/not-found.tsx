import Link from "next/link";
import { identity } from "@/data/projects";

export default function NotFound() {
  return (
    <main id="main" className="wrap flex min-h-screen flex-col justify-center py-20">
      <p className="eyebrow">404</p>
      <h1 className="display mt-4 text-4xl font-semibold md:text-5xl">Page not found</h1>
      <p className="prose mt-4">That page does not exist on this portfolio.</p>
      <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold">
        <Link href="/" className="action action-primary">Back home</Link>
        <a href={`mailto:${identity.email}`} className="action">Contact me</a>
      </div>
    </main>
  );
}
