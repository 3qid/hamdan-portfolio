import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { featuredProjects, identity } from "@/data/projects";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { ThemeToggle } from "@/components/ThemeToggle";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return featuredProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Case study`,
    description: project.tagline,
    alternates: { canonical: `/case-studies/${project.slug}` },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <header className="rule">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-5">
          <Link prefetch={false} href="/" className="display text-base font-bold">← {identity.name}</Link>
          <nav aria-label="Primary" className="flex flex-wrap items-center gap-5 text-sm">
            <Link prefetch={false} href="/#projects" className="hover:text-[var(--cobalt)]">Projects</Link>
            <Link prefetch={false} href="/#contact" className="hover:text-[var(--cobalt)]">Contact</Link>
            <a href={identity.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--cobalt)]">GitHub</a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="main" className="wrap py-12 md:py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--amber)]">
          Case study · {project.role}
        </p>
        <h1 className="mt-4 display text-4xl font-bold md:text-6xl">{project.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--muted)]">{project.tagline}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((s) => <span key={s} className="tag">{s}</span>)}
        </div>
        <div className="mt-7 flex flex-wrap gap-4 text-sm font-semibold">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Open live app ↗</a>
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">View source ↗</a>
        </div>

        <figure className="shot-frame mt-10">
          <Image
            src={project.screenshot}
            alt={`Screenshot of the ${project.title} live application`}
            width={1200}
            height={750}
            sizes="(max-width: 1024px) 100vw, 1180px"
            priority
            fetchPriority="high"
          />
          <figcaption className="border-t border-[var(--line)] px-3 py-2 text-xs text-[var(--muted)]">
            Live app screenshot, captured 24 Dec 2026. Free-tier demos may take about a minute to wake.
          </figcaption>
        </figure>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            <section aria-labelledby="problem">
              <h2 id="problem" className="display text-2xl font-bold">Problem</h2>
              <p className="mt-3 leading-relaxed text-[var(--muted)]">{project.problem}</p>
            </section>

            <section aria-labelledby="built">
              <h2 id="built" className="display text-2xl font-bold">What I built</h2>
              <ul className="prose-list mt-4 text-sm">
                {project.built.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>

            <section aria-labelledby="architecture">
              <h2 id="architecture" className="display text-2xl font-bold">Architecture</h2>
              <div className="mt-4">
                <ArchitectureDiagram nodes={project.architecture} />
              </div>
            </section>

            <section aria-labelledby="testing">
              <h2 id="testing" className="display text-2xl font-bold">Testing &amp; security</h2>
              <ul className="prose-list mt-4 text-sm">
                {project.testingAndSecurity.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>

            <section aria-labelledby="limits">
              <h2 id="limits" className="display text-2xl font-bold">Limitations</h2>
              <ul className="prose-list mt-4 text-sm">
                {project.limitations.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <div className="arch-node sticky top-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">At a glance</p>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-[var(--muted)]">Role</dt>
                  <dd className="font-semibold">{project.role}</dd>
                </div>
                <div>
                  <dt className="text-[var(--muted)]">Live app</dt>
                  <dd><a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="underline break-all">{project.title} live app ↗</a></dd>
                </div>
                <div>
                  <dt className="text-[var(--muted)]">Repository</dt>
                  <dd><a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="underline break-all">{project.title} source on GitHub ↗</a></dd>
                </div>
              </dl>
              <Link prefetch={false} href="/#projects" className="mt-6 inline-block text-sm font-semibold hover:text-[var(--cobalt)]">
                ← Back to all projects
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <footer className="rule">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6 text-xs text-[var(--muted)]">
          <span>{identity.name} · {identity.location}</span>
          <a href={`mailto:${identity.email}`} className="hover:text-[var(--cobalt)]">{identity.email}</a>
        </div>
      </footer>
    </>
  );
}
