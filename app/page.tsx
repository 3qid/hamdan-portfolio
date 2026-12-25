import Image from "next/image";
import Link from "next/link";
import { featuredProjects, identity, mlOwnership, moreWork, skills } from "@/data/projects";
import { CopyEmail } from "@/components/CopyEmail";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function HomePage() {
  return (
    <>
      <header className="rule">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-5">
          <Link prefetch={false} href="/" className="display text-base font-bold tracking-tight">
            {identity.name}
          </Link>
          <nav aria-label="Primary" className="flex flex-wrap items-center gap-5 text-sm">
            <Link prefetch={false} href="#projects" className="hover:text-[var(--cobalt)]">Projects</Link>
            <Link prefetch={false} href="#skills" className="hover:text-[var(--cobalt)]">Skills</Link>
            <Link prefetch={false} href="#ml" className="hover:text-[var(--cobalt)]">ML &amp; AI</Link>
            <Link prefetch={false} href="#contact" className="hover:text-[var(--cobalt)]">Contact</Link>
            <a href={identity.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--cobalt)]">GitHub</a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="wrap pt-14 pb-16 md:pt-20 md:pb-24">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--amber)]">
            {identity.location} · Available for Full-Stack &amp; Web Developer roles
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl leading-[1.05] font-bold md:text-6xl">
            {identity.name}
            <span className="block text-[var(--cobalt)]">{identity.role}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
            I build and deploy full-stack web apps with React, TypeScript, Node.js and real
            databases — from persistent carts and Stripe payment webhooks to authenticated user
            state and external API integrations.
          </p>
          <p className="mt-4 max-w-2xl text-sm text-[var(--muted)]">
            Selected work: <strong className="text-[var(--ink)]">Larnce Store</strong> (Next.js ·
            PostgreSQL · Stripe), <strong className="text-[var(--ink)]">pasteVIN</strong> (Express ·
            MySQL · NHTSA), <strong className="text-[var(--ink)]">CineFlex</strong> (React ·
            Express · TMDB). Machine learning is a second strength, not the headline.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">See projects</a>
            <a href="#contact" className="btn btn-ghost">Contact me</a>
            <a href={identity.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">GitHub</a>
          </div>
        </section>

        <section id="projects" className="rule wrap py-14 md:py-20" aria-labelledby="projects-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="projects-heading" className="display text-3xl font-bold md:text-4xl">
              Featured full-stack work
            </h2>
            <p className="text-sm text-[var(--muted)]">Three case studies with code and live apps</p>
          </div>

          <div className="mt-10 space-y-16">
            {featuredProjects.map((p, i) => (
              <article key={p.slug} className="grid items-start gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--amber)]">
                    Case study 0{i + 1} · {p.role}
                  </p>
                  <h3 className="mt-3 display text-2xl font-bold md:text-3xl">{p.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">{p.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((s) => <span key={s} className="tag">{s}</span>)}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
                    <Link prefetch={false} href={`/case-studies/${p.slug}`} className="underline decoration-[var(--cobalt)] decoration-2 underline-offset-4">
                      Read case study
                    </Link>
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--cobalt)]">
                      Live app ↗
                    </a>
                    <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--cobalt)]">
                      Source ↗
                    </a>
                  </div>
                </div>
                <div className="shot-frame lg:col-span-7">
                  <Link prefetch={false} href={`/case-studies/${p.slug}`} aria-label={`Open ${p.title} case study`}>
                    <Image
                      src={p.screenshot}
                      alt={`Screenshot of the ${p.title} live application`}
                      width={1200}
                      height={750}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      priority={i === 0}
                    />
                  </Link>
                  <p className="border-t border-[var(--line)] px-3 py-2 text-xs text-[var(--muted)]">
                    Live app screenshot, captured 24 Dec 2026. Free-tier demos may take about a minute to wake.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="more" className="rule wrap py-14 md:py-20" aria-labelledby="more-heading">
          <h2 id="more-heading" className="display text-3xl font-bold md:text-4xl">More work</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Live demos, team projects and research — each labelled with its real scope.
          </p>
          <div className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {moreWork.map((w) => (
              <div key={w.title} className="grid gap-3 py-5 md:grid-cols-12 md:items-center">
                <div className="md:col-span-3">
                  <h3 className="display text-lg font-bold">{w.title}</h3>
                  <span className="tag mt-2">{w.tag}</span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--muted)] md:col-span-7">{w.blurb}</p>
                <div className="flex flex-wrap gap-3 text-sm font-semibold md:col-span-2 md:justify-end">
                  {w.liveUrl && (
                    <a href={w.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--cobalt)]">Live ↗</a>
                  )}
                  {w.repoUrl && (
                    <a href={w.repoUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--cobalt)]">Code ↗</a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="rule wrap py-14 md:py-20" aria-labelledby="skills-heading">
          <h2 id="skills-heading" className="display text-3xl font-bold md:text-4xl">Skills</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">Only technologies proven in the code above.</p>
          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <div key={group.area} className="border-t-2 border-[var(--ink)] pt-4">
                <h3 className="display text-lg font-bold">{group.area}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => <li key={item} className="tag">{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="ml" className="rule wrap py-14 md:py-20" aria-labelledby="ml-heading">
          <h2 id="ml-heading" className="display text-3xl font-bold md:text-4xl">Machine learning &amp; AI</h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
            A second strength, clearly separated: what I trained, what was frozen or pretrained,
            and where an external AI API was called. No model here is presented as diagnostic.
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {mlOwnership.map((group) => (
              <div key={group.kind} className="arch-node">
                <h3 className="display text-base font-bold text-[var(--cobalt)]">{group.kind}</h3>
                <ul className="prose-list mt-4 text-sm">
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="rule wrap py-14 md:py-20" aria-labelledby="about-heading">
          <div className="grid gap-6 md:grid-cols-12">
            <h2 id="about-heading" className="display text-3xl font-bold md:col-span-4 md:text-4xl">About</h2>
            <div className="space-y-4 text-[var(--muted)] md:col-span-8">
              <p className="text-lg leading-relaxed text-[var(--ink)]">
                Based in Dubai, I work across the stack — React and TypeScript on the front, Node.js
                and Python APIs behind it, and PostgreSQL, MySQL or MongoDB underneath.
              </p>
              <p>
                The projects here are built end to end and deployed to real URLs, with server-side
                auth, payments, webhooks, caching and external integrations. I also build ML
                prototypes, and I state plainly where a model was trained by me, where a team
                owned part of the work, or where an external AI API was used.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="rule wrap py-14 md:py-20" aria-labelledby="contact-heading">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--amber)]">Contact</p>
          <h2 id="contact-heading" className="mt-3 display text-3xl font-bold md:text-5xl">
            Let&apos;s talk about the role.
          </h2>
          <p className="mt-4 text-sm text-[var(--muted)]">
            Dubai, UAE · Full-Stack Developer &amp; Web Developer roles
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href={`mailto:${identity.email}`} className="btn btn-primary">{identity.email}</a>
            <CopyEmail />
          </div>
        </section>
      </main>

      <footer className="rule">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6 text-xs text-[var(--muted)]">
          <span>{identity.name} · {identity.location}</span>
          <a href={identity.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--cobalt)]">
            3qid on GitHub
          </a>
        </div>
      </footer>
    </>
  );
}
