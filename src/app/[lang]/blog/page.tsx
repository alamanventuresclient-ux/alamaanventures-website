import Link from "next/link";
import type { Metadata } from "next";
import { breadcrumbLd, getDict, pageMeta, type Lang } from "@/i18n";
import { formatDate, posts, readMinutes } from "@/blog/posts";
import { Icon } from "@/components/Icon";
import { CTA, JsonLd, PageHero, displayCls } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const b = getDict(lang).blog;
  return pageMeta(lang, "/blog/", b.seoTitle, b.seoDescription);
}

export default async function Blog({ params }: PageProps<"/[lang]/blog">) {
  const lang = (await params).lang as Lang;
  const t = getDict(lang);
  const b = t.blog;
  const sorted = [...posts].sort((x, y) => y.date.localeCompare(x.date));

  return (
    <>
      <JsonLd data={breadcrumbLd(lang, [[t.nav.blog, "/blog/"]])} />
      <PageHero eyebrow={b.eyebrow} title={b.title} subtitle={b.subtitle} />

      <section className="px-5 py-20 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* pillar guide first: it is the page we want to rank */}
          <Link
            href={`/${lang}/company-formation-saudi-arabia/`}
            className="reveal group flex flex-col justify-between gap-6 rounded-[2rem] bg-navy-900 p-8 text-white sm:flex-row sm:items-center sm:p-12"
          >
            <div>
              <p className="text-sm font-semibold text-gold-soft">{b.guideTitle}</p>
              <h2 className={`mt-3 text-3xl sm:text-4xl ${displayCls}`}>{t.formation.title}</h2>
              <p className="mt-3 text-slate-300">{b.guideBody}</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-gold-soft px-6 py-3 font-bold text-navy-950 sm:self-center">
              {b.guideCta}
              <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </span>
          </Link>

          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {sorted.map((p) => {
              const c = p[lang];
              return (
                <li key={p.slug} className="reveal">
                  <Link
                    href={`/${lang}/blog/${p.slug}/`}
                    className="group flex h-full flex-col rounded-3xl bg-white p-8 ring-1 ring-line transition-shadow hover:shadow-2xl hover:shadow-navy-900/10"
                  >
                    <p className="text-sm text-muted">
                      <time dateTime={p.date}>{formatDate(p.date, lang)}</time> · {readMinutes(c)} {b.minRead}
                    </p>
                    <h2 className={`mt-4 text-2xl text-navy-900 ${displayCls}`}>{c.title}</h2>
                    <p className="mt-3 grow leading-relaxed text-muted">{c.excerpt}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold">
                      {b.readMore}
                      <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CTA t={t} />
    </>
  );
}
