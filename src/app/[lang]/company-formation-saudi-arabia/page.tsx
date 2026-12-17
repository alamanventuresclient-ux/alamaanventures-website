import Link from "next/link";
import type { Metadata } from "next";
import { breadcrumbLd, getDict, pageMeta, type Lang } from "@/i18n";
import { site, waLink } from "@/site";
import { posts } from "@/blog/posts";
import { Icon } from "@/components/Icon";
import { CTA, JsonLd, PageHero, displayCls } from "@/components/ui";

// Pillar page for "company formation in Saudi Arabia" / "تأسيس شركة في السعودية".
const path = "/company-formation-saudi-arabia/";
const reviewed = "2026-12-17"; // keep in step with `formation.updated` in the dictionaries

export async function generateMetadata({ params }: PageProps<"/[lang]/company-formation-saudi-arabia">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const f = getDict(lang).formation;
  const meta = pageMeta(lang, path, f.seoTitle, f.seoDescription);
  return { ...meta, title: { absolute: f.seoTitle }, openGraph: { ...meta.openGraph, type: "article" } };
}

export default async function CompanyFormationGuide({ params }: PageProps<"/[lang]/company-formation-saudi-arabia">) {
  const lang = (await params).lang as Lang;
  const t = getDict(lang);
  const f = t.formation;
  const url = `${site.url}/${lang}${path}`;

  const sections = [
    { id: "misa-licence", title: f.whoTitle },
    { id: "legal-structures", title: f.entitiesTitle },
    { id: "steps", title: f.stepsTitle },
    { id: "documents", title: f.docsTitle },
    { id: "after-registration", title: f.afterTitle },
    { id: "cost", title: f.costTitle },
    { id: "timeline", title: f.timeTitle },
    { id: "faq", title: f.faqTitle },
  ];

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: f.title,
      description: f.seoDescription,
      inLanguage: lang,
      mainEntityOfPage: url,
      image: `${site.url}/${lang === "ar" ? "og-ar" : "og"}.png`,
      dateModified: reviewed,
      author: { "@type": "Organization", name: site.name, url: `${site.url}/${lang}/` },
      publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/logo.png` } },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: f.faqs.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
    },
    breadcrumbLd(lang, [[f.title, path]]),
  ];

  const h2 = `scroll-mt-28 text-3xl text-navy-900 sm:text-4xl ${displayCls}`;
  const startBtn = (colors = "bg-navy-900 text-white hover:bg-brand") => (
    <a
      href={waLink(f.startMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 font-bold transition-colors ${colors}`}
    >
      <Icon name="whatsapp" className="size-5" />
      {f.startCta}
    </a>
  );

  return (
    <>
      <JsonLd data={ld} />
      <PageHero eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} photo="business-setup" />

      <div className="px-5 py-20 sm:py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[17rem_1fr] lg:gap-20">
          {/* Table of contents: sticky on desktop */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav aria-label={f.tocTitle} className="rounded-3xl bg-sand p-6">
              <p className="text-sm font-bold text-navy-900">{f.tocTitle}</p>
              <ol className="mt-4 space-y-2.5 text-sm">
                {sections.map((s, i) => (
                  <li key={s.id} className="flex gap-2">
                    <span className="font-bold text-gold">{i + 1}.</span>
                    <a href={`#${s.id}`} className="text-navy-800 hover:text-gold hover:underline">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <p className="mt-4 flex items-center gap-2 text-xs text-muted">
              <Icon name="clock" className="size-4" />
              <time dateTime={reviewed}>{f.updated}</time>
            </p>
          </aside>

          <article className="max-w-3xl space-y-20">
            <div className="space-y-5 text-lg leading-relaxed text-navy-800">
              {f.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <div className="pt-3">{startBtn()}</div>
            </div>

            <section>
              <h2 id="misa-licence" className={h2}>
                {f.whoTitle}
              </h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {f.who.map((w) => (
                  <div key={w.title} className="rounded-2xl border border-line bg-white p-7">
                    <h3 className="text-lg font-bold text-navy-900">{w.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{w.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 id="legal-structures" className={h2}>
                {f.entitiesTitle}
              </h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {f.entities.map((e) => (
                  <div key={e.title} className="rounded-2xl border border-line bg-white p-7">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-navy-900 text-gold-soft">
                      <Icon name="building" className="size-5" />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-navy-900">{e.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{e.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 id="steps" className={h2}>
                {f.stepsTitle}
              </h2>
              <ol className="mt-10">
                {f.steps.map((s, i) => (
                  <li key={s.title} className="relative flex gap-6 pb-10 last:pb-0">
                    {i < f.steps.length - 1 && <span className="absolute start-5 top-12 bottom-2 w-px bg-line" aria-hidden="true" />}
                    <span className="relative inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-gold-soft font-bold text-navy-950">
                      {i + 1}
                    </span>
                    <div className="pt-1.5">
                      <h3 className="text-xl font-bold text-navy-900">{s.title}</h3>
                      <p className="mt-2 leading-relaxed text-muted">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 id="documents" className={h2}>
                {f.docsTitle}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">{f.docsIntro}</p>
              <ul className="mt-6 space-y-4">
                {f.docs.map((d) => (
                  <li key={d} className="flex gap-4">
                    <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                      <Icon name="check" className="size-4" />
                    </span>
                    <span className="text-navy-900">{d}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-2xl bg-sand p-5 leading-relaxed text-navy-800">
                {f.docsNote}{" "}
                <Link href={`/${lang}/services/business-setup/`} className="font-semibold text-gold underline underline-offset-4">
                  {t.services["business-setup"].title}
                </Link>
              </p>
            </section>

            <section>
              <h2 id="after-registration" className={h2}>
                {f.afterTitle}
              </h2>
              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                {f.after.map((x) => (
                  <div key={x.title} className="rounded-2xl border border-line bg-white p-6">
                    <dt className="font-bold text-navy-900">{x.title}</dt>
                    <dd className="mt-1 text-muted">{x.desc}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <h2 id="cost" className={h2}>
                {f.costTitle}
              </h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-navy-800">
                {f.cost.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <h2 id="timeline" className={`mt-16 ${h2}`}>
                {f.timeTitle}
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-navy-800">{f.time}</p>
            </section>

            <section className="rounded-[2rem] bg-navy-900 p-8 text-white sm:p-12">
              <h2 className={`text-3xl sm:text-4xl ${displayCls}`}>{f.whyTitle}</h2>
              <ul className="mt-8 space-y-4">
                {f.why.map((w) => (
                  <li key={w} className="flex gap-4">
                    <Icon name="check" className="mt-1 size-5 shrink-0 text-gold-soft" />
                    <span className="text-slate-200">{w}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">{startBtn("bg-gold-soft text-navy-950 hover:bg-white")}</div>
            </section>

            <section>
              <h2 id="faq" className={h2}>
                {f.faqTitle}
              </h2>
              <div className="mt-8 divide-y divide-line rounded-2xl border border-line bg-white">
                {f.faqs.map((x) => (
                  <details key={x.q} className="group px-6 py-5 sm:px-8">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
                      <h3>{x.q}</h3>
                      <Icon name="plus" className="size-5 shrink-0 text-gold transition-transform group-open:rotate-45" />
                    </summary>
                    <p className="mt-3 leading-relaxed text-muted">{x.a}</p>
                  </details>
                ))}
              </div>
              <p className="mt-8 text-sm text-muted">{f.disclaimer}</p>
            </section>

            <section>
              <h2 className={h2}>{t.blog.related}</h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {posts.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/${lang}/blog/${p.slug}/`} className="group flex items-center justify-between gap-4 py-4 font-semibold text-navy-900 hover:text-gold">
                      {p[lang].title}
                      <Icon name="arrow" className="size-4 shrink-0 text-gold transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </div>

      <CTA t={t} />
    </>
  );
}
