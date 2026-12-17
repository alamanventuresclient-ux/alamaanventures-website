import Link from "next/link";
import type { Metadata } from "next";
import { breadcrumbLd, getDict, pageMeta, type Lang } from "@/i18n";
import { formatDate, getPost, posts, readMinutes } from "@/blog/posts";
import { site, waLink } from "@/site";
import { Icon } from "@/components/Icon";
import { CTA, JsonLd, PageHero, displayCls } from "@/components/ui";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

type Props = PageProps<"/[lang]/blog/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = (await params) as { lang: Lang; slug: string };
  const post = getPost(slug)!;
  const c = post[lang];
  const meta = pageMeta(lang, `/blog/${slug}/`, c.title, c.description);
  return {
    ...meta,
    title: { absolute: c.title },
    openGraph: { ...meta.openGraph, type: "article", publishedTime: post.date },
  };
}

export default async function BlogPost({ params }: Props) {
  const { lang, slug } = (await params) as { lang: Lang; slug: string };
  const t = getDict(lang);
  const b = t.blog;
  const post = getPost(slug)!;
  const c = post[lang];
  const path = `/blog/${slug}/`;

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: c.title,
      description: c.description,
      inLanguage: lang,
      mainEntityOfPage: `${site.url}/${lang}${path}`,
      image: `${site.url}/${lang === "ar" ? "og-ar" : "og"}.png`,
      datePublished: post.date,
      dateModified: post.date,
      author: { "@type": "Organization", name: site.name, url: `${site.url}/${lang}/` },
      publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/logo.png` } },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faqs.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
    },
    breadcrumbLd(lang, [
      [t.nav.blog, "/blog/"],
      [c.title, path],
    ]),
  ];

  return (
    <>
      <JsonLd data={ld} />
      <PageHero eyebrow={b.eyebrow} title={c.title} subtitle={c.excerpt} />

      <div className="px-5 py-16 sm:py-20 lg:px-8">
        <article className="mx-auto max-w-3xl">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
            <Link href={`/${lang}/blog/`} className="font-semibold text-gold hover:underline">
              {t.nav.blog}
            </Link>
            <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
            <span>
              {readMinutes(c)} {b.minRead}
            </span>
          </p>

          <div className="mt-10 space-y-12">
            {c.sections.map((s) => (
              <section key={s.h}>
                <h2 className={`text-2xl text-navy-900 sm:text-3xl ${displayCls}`}>{s.h}</h2>
                {s.p?.map((p) => (
                  <p key={p} className="mt-4 text-lg leading-relaxed text-navy-800">
                    {p}
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-5 space-y-3">
                    {s.list.map((li) => (
                      <li key={li} className="flex gap-3 text-lg text-navy-800">
                        <Icon name="check" className="mt-1.5 size-4 shrink-0 text-gold" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.after && <p className="mt-5 rounded-2xl bg-sand p-5 leading-relaxed text-navy-800">{s.after}</p>}
              </section>
            ))}
          </div>

          {/* every article points back to the pillar guide */}
          <aside className="mt-14 rounded-3xl border border-gold/30 bg-gold/5 p-7">
            <p className="font-bold text-navy-900">{b.guideTitle}</p>
            <p className="mt-1 text-muted">{b.guideBody}</p>
            <Link
              href={`/${lang}/company-formation-saudi-arabia/`}
              className="group mt-4 inline-flex items-center gap-2 font-semibold text-gold underline-offset-4 hover:underline"
            >
              {t.formation.title}
              <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>
          </aside>

          <section className="mt-14">
            <h2 className={`text-2xl text-navy-900 sm:text-3xl ${displayCls}`}>{b.faqTitle}</h2>
            <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white">
              {c.faqs.map((x) => (
                <details key={x.q} className="group px-6 py-5 sm:px-8">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
                    <h3>{x.q}</h3>
                    <Icon name="plus" className="size-5 shrink-0 text-gold transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted">{x.a}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="mt-14 flex flex-col gap-4 rounded-3xl bg-navy-900 p-8 text-white sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xl font-bold">{b.helpTitle}</p>
              <p className="mt-1 text-slate-300">{b.helpBody}</p>
            </div>
            <a
              href={waLink(`${t.contact.waMessage} (${c.title})`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 shrink-0 items-center gap-2 self-start rounded-full bg-gold-soft px-6 font-bold text-navy-950 transition-colors hover:bg-white sm:self-center"
            >
              <Icon name="whatsapp" className="size-5" />
              {t.cta.whatsapp}
            </a>
          </div>
        </article>
      </div>

      {/* related articles */}
      <section className="bg-sand px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className={`text-3xl text-navy-900 ${displayCls}`}>{b.related}</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {posts
              .filter((p) => p.slug !== slug)
              .map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${lang}/blog/${p.slug}/`}
                    className="group flex h-full flex-col rounded-3xl bg-white p-7 ring-1 ring-line transition-shadow hover:shadow-xl hover:shadow-navy-900/10"
                  >
                    <h3 className="text-lg font-bold text-navy-900">{p[lang].title}</h3>
                    <p className="mt-2 grow text-sm leading-relaxed text-muted">{p[lang].excerpt}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold">
                      {b.readMore}
                      <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <CTA t={t} />
    </>
  );
}
