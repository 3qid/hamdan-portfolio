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
          <Link prefetch={false} href="/" className="display text-[15px] font-semibold tracking-tight">← {identity.name}</Link>
          <nav aria-label="Primary" className="flex flex-wrap items-center gap-5 text-sm">
            <Link prefetch={false} href="/#projects" className="nav-link">Projects</Link>
            <Link prefetch={false} href="/#contact" className="nav-link">Contact</Link>
            <a href={identity.github} target="_blank" rel="noopener noreferrer" className="nav-link">GitHub</a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="main" className="wrap py-12 md:py-16">
        <p className="eyebrow">Case study · {project.role}</p>
        <h1 className="display mt-4 text-[2.4rem] leading-[1.08] sm:text-[2.9rem]">{project.title}</h1>
        <p className="prose mt-4 text-[1.05rem] leading-relaxed">{project.tagline}</p>

        <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="action action-primary">Open live app ↗</a>
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="action">View source ↗</a>
        </div>

        <dl className="mt-10">
          <div className="spec-row">
            <dt className="eyebrow">Stack</dt>
            <dd className="stack-line">{project.stack.join(" · ")}</dd>
          </div>
          <div className="spec-row">
            <dt className="eyebrow">Role</dt>
            <dd>{project.role}</dd>
          </div>
        </dl>

        <figure className="shot-frame mt-10">
          <Image
            src={project.screenshot}
            alt={`Screenshot of the ${project.title} live application`}
            width={1200}
            height={750}
            sizes="(max-width: 1160px) 100vw, 1104px"
            priority
            fetchPriority="high"
          />
          <figcaption className="shot-caption text-xs">
            Live app screenshot, captured 24 Dec 2026. Free-tier demos may take about a minute to wake.
          </figcaption>
        </figure>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <section className="writeup-section" aria-labelledby="problem">
              <h2 id="problem" className="display">Problem</h2>
              <p className="prose mt-3">{project.problem}</p>
            </section>

            <section className="writeup-section" aria-labelledby="built">
              <h2 id="built" className="display">What I built</h2>
              <ul className="prose-list mt-4 text-sm">
                {project.built.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>

            <section className="writeup-section" aria-labelledby="architecture">
              <h2 id="architecture" className="display">Architecture</h2>
              <div className="mt-4">
                <ArchitectureDiagram nodes={project.architecture} />
              </div>
            </section>

            <section className="writeup-section" aria-labelledby="testing">
              <h2 id="testing" className="display">Testing &amp; security</h2>
              <ul className="prose-list mt-4 text-sm">
                {project.testingAndSecurity.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>

            <section className="writeup-section" aria-labelledby="limits">
              <h2 id="limits" className="display">Limitations</h2>
              <ul className="prose-list mt-4 text-sm">
                {project.limitations.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-6">
              <p className="eyebrow">At a glance</p>
              <dl className="mt-3">
                <div className="spec-row">
                  <dt className="meta">Role</dt>
                  <dd>{project.role}</dd>
                </div>
                <div className="spec-row">
                  <dt className="meta">Live app</dt>
                  <dd><a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link">{project.title} live app ↗</a></dd>
                </div>
                <div className="spec-row">
                  <dt className="meta">Repository</dt>
                  <dd><a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="link">{project.title} source on GitHub ↗</a></dd>
                </div>
              </dl>
              <Link prefetch={false} href="/#projects" className="action mt-6 text-sm">
                ← All projects
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <footer className="rule">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6 text-xs text-[var(--faint)]">
          <span className="meta">{identity.name} · {identity.location}</span>
          <a href={`mailto:${identity.email}`} className="nav-link text-xs">{identity.email}</a>
        </div>
      </footer>
    </>
  );
}
