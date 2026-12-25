import Image from "next/image";
import Link from "next/link";
import { featuredProjects, identity, mlOwnership, moreWork, skills } from "@/data/projects";
import { CopyEmail } from "@/components/CopyEmail";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function HomePage() {
  const [lead, ...rest] = featuredProjects;

  return (
    <>
      <header className="rule">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-5">
          <Link prefetch={false} href="/" className="display text-[15px] font-semibold tracking-tight">
            {identity.name}
          </Link>
          <nav aria-label="Primary" className="flex flex-wrap items-center gap-5 text-sm">
            <Link prefetch={false} href="#projects" className="nav-link">Projects</Link>
            <Link prefetch={false} href="#skills" className="nav-link">Skills</Link>
            <Link prefetch={false} href="#ml" className="nav-link">ML &amp; AI</Link>
            <Link prefetch={false} href="#contact" className="nav-link">Contact</Link>
            <a href={identity.github} target="_blank" rel="noopener noreferrer" className="nav-link">GitHub</a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="wrap pt-14 pb-16 md:pt-20 md:pb-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <p className="eyebrow">{identity.location}</p>
              <h1 className="mt-5 text-[2.6rem] leading-[1.06] sm:text-[3.2rem] lg:text-[3.5rem]">
                {identity.name}
                <span className="mt-2 block text-[1.35rem] font-medium leading-snug text-[var(--cobalt)] sm:text-[1.6rem]">
                  {identity.role}
                </span>
              </h1>
              <p className="prose mt-7 text-[1.05rem] leading-relaxed">
                I build and deploy full-stack web apps with React, TypeScript, Node.js and PostgreSQL —
                from persistent carts and Stripe payment webhooks to authenticated user state and live
                API integrations.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a href="#projects" className="action action-primary">See projects <span aria-hidden="true">↓</span></a>
                <a href="#contact" className="action">Contact</a>
                <a href={identity.github} target="_blank" rel="noopener noreferrer" className="action">GitHub ↗</a>
              </div>
            </div>
            <div className="lg:col-span-4 lg:pt-2">
              <p className="eyebrow">Selected work</p>
              <div className="mt-4">
                {featuredProjects.map((p, i) => (
                  <div key={p.slug} className="hero-index-row">
                    <span className="meta">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <Link prefetch={false} href={`/case-studies/${p.slug}`} className="link font-semibold">
                        {p.title}
                      </Link>
                      <p className="meta mt-1">{p.stack.slice(0, 3).join(" · ")}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="rule wrap section-pad" aria-labelledby="projects-heading">
          <div className="section-head">
            <div>
              <p className="eyebrow">01 / Work</p>
              <h2 id="projects-heading" className="mt-2">Selected projects</h2>
            </div>
            <p className="meta max-w-md">
              Deployed full-stack applications with live demos and public source. Screenshots captured
              24 Dec 2026; free-tier demos may take about a minute to wake.
            </p>
          </div>

          <article className="mt-10">
            <div className="shot-frame">
              <Link prefetch={false} href={`/case-studies/${lead.slug}`} aria-label={`Open ${lead.title} case study`}>
                <Image
                  src={lead.screenshot}
                  alt={`Screenshot of the ${lead.title} live application`}
                  width={1200}
                  height={750}
                  sizes="(max-width: 1160px) 100vw, 1104px"
                  priority
                />
              </Link>
            </div>
            <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <p className="meta">01 · {lead.role}</p>
                <h3 className="display mt-1 text-[1.75rem] leading-tight">{lead.title}</h3>
                <p className="prose mt-2">{lead.tagline}</p>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <p className="stack-line">{lead.stack.join(" · ")}</p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold lg:justify-end">
                  <Link prefetch={false} href={`/case-studies/${lead.slug}`} className="action">Case study</Link>
                  <a href={lead.liveUrl} target="_blank" rel="noopener noreferrer" className="action">Live app ↗</a>
                  <a href={lead.repoUrl} target="_blank" rel="noopener noreferrer" className="action">Source ↗</a>
                </div>
              </div>
            </div>
          </article>

          <div className="mt-16 space-y-16">
            {rest.map((p, i) => {
              const num = String(i + 2).padStart(2, "0");
              const text = (
                <div>
                  <p className="meta">{num} · {p.role}</p>
                  <h3 className="display mt-1 text-[1.55rem] leading-tight">{p.title}</h3>
                  <p className="prose mt-3">{p.tagline}</p>
                  <p className="stack-line mt-4">{p.stack.join(" · ")}</p>
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                    <Link prefetch={false} href={`/case-studies/${p.slug}`} className="action">Case study</Link>
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="action">Live app ↗</a>
                    <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="action">Source ↗</a>
                  </div>
                </div>
              );
              const shot = (
                <div className="shot-frame">
                  <Link prefetch={false} href={`/case-studies/${p.slug}`} aria-label={`Open ${p.title} case study`}>
                    <Image
                      src={p.screenshot}
                      alt={`Screenshot of the ${p.title} live application`}
                      width={1200}
                      height={750}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </Link>
                </div>
              );
              return (
                <article key={p.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {i % 2 === 0 ? (
                    <>
                      <div className="lg:col-span-5">{text}</div>
                      <div className="lg:col-span-7">{shot}</div>
                    </>
                  ) : (
                    <>
                      <div className="lg:col-span-7 lg:order-1">{shot}</div>
                      <div className="lg:col-span-5 lg:order-2">{text}</div>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section id="more" className="rule wrap section-pad" aria-labelledby="more-heading">
          <div className="section-head">
            <div>
              <p className="eyebrow">02 / More work</p>
              <h2 id="more-heading" className="mt-2">Other projects</h2>
            </div>
            <p className="meta max-w-md">
              Live demos, team projects and research, each labelled with its real scope.
            </p>
          </div>
          <div className="mt-8">
            {moreWork.map((w, i) => (
              <div key={w.title} className="index-row">
                <span className="meta">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display text-[1.05rem] font-semibold">{w.title}</h3>
                  <p className="meta mt-1">{w.tag}</p>
                </div>
                <p className="text-sm leading-relaxed text-[var(--muted)]">{w.blurb}</p>
                <div className="index-row-links flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
                  {w.liveUrl && (
                    <a href={w.liveUrl} target="_blank" rel="noopener noreferrer" className="action">Live ↗</a>
                  )}
                  {w.repoUrl && (
                    <a href={w.repoUrl} target="_blank" rel="noopener noreferrer" className="action">Code ↗</a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="rule wrap section-pad" aria-labelledby="skills-heading">
          <div className="section-head">
            <div>
              <p className="eyebrow">03 / Skills</p>
              <h2 id="skills-heading" className="mt-2">Technical skills</h2>
            </div>
            <p className="meta max-w-md">Technologies verified in the projects above.</p>
          </div>
          <dl className="mt-6">
            {skills.map((group) => (
              <div key={group.area} className="spec-row">
                <dt className="eyebrow">{group.area}</dt>
                <dd>{group.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="ml" className="rule wrap section-pad" aria-labelledby="ml-heading">
          <div className="section-head">
            <div>
              <p className="eyebrow">04 / ML &amp; AI</p>
              <h2 id="ml-heading" className="mt-2">Machine learning &amp; AI</h2>
            </div>
            <p className="meta max-w-md">
              What was trained here, what was frozen or pretrained, and where an external API was called.
              Nothing here is presented as diagnostic.
            </p>
          </div>
          <div className="mt-8">
            {mlOwnership.map((group, i) => (
              <div key={group.kind} className="index-row">
                <span className="meta">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display text-[1.05rem] font-semibold">{group.kind}</h3>
                <ul className="prose-list text-sm">
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <span />
              </div>
            ))}
          </div>
        </section>

        <section className="rule wrap section-pad" aria-labelledby="about-heading">
          <div className="section-head">
            <div>
              <p className="eyebrow">05 / About</p>
              <h2 id="about-heading" className="mt-2">About</h2>
            </div>
          </div>
          <div className="prose mt-7 space-y-4 text-[1.02rem]">
            <p className="text-[var(--ink)]">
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
        </section>

        <section id="contact" className="rule wrap section-pad" aria-labelledby="contact-heading">
          <p className="eyebrow">06 / Contact</p>
          <h2 id="contact-heading" className="display mt-3 text-[1.8rem]">Get in touch</h2>
          <div className="mt-6 flex flex-wrap items-baseline gap-x-7 gap-y-4">
            <a href={`mailto:${identity.email}`} className="action action-primary text-lg">
              {identity.email}
            </a>
            <CopyEmail />
            <a href={identity.github} target="_blank" rel="noopener noreferrer" className="nav-link text-sm font-semibold">
              GitHub ({identity.github.replace("https://github.com/", "")}) ↗
            </a>
          </div>
          <p className="meta mt-6">{identity.location} · Full-Stack Developer &amp; Web Developer roles</p>
        </section>
      </main>

      <footer className="rule">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6 text-xs text-[var(--faint)]">
          <span className="meta">{identity.name} · {identity.location}</span>
          <a href={identity.github} target="_blank" rel="noopener noreferrer" className="nav-link text-xs">
            3qid on GitHub
          </a>
        </div>
      </footer>
    </>
  );
}
