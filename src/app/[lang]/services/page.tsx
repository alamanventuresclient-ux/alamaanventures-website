import Link from "next/link";
import type { Metadata } from "next";
import { breadcrumbLd, getDict, pageMeta, serviceSlugs, type Lang } from "@/i18n";
import { localPages } from "@/madinah/pages";
import { site } from "@/site";
import { Icon } from "@/components/Icon";
import { CTA, JsonLd, PageHero, displayCls, serviceIcons } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const seo = getDict(lang).seo.servicesIndex;
  return pageMeta(lang, "/services/", seo.title, seo.description);
}

// Every service area with all of its offerings on one page; each links on to its detail page and its Madinah pages.
export default async function Services({ params }: PageProps<"/[lang]/services">) {
  const lang = (await params).lang as Lang;
  const t = getDict(lang);
  const s = t.servicesSection;

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: serviceSlugs.map((slug, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: t.services[slug].title,
        url: `${site.url}/${lang}/services/${slug}/`,
      })),
    },
    breadcrumbLd(lang, [[t.nav.services, "/services/"]]),
  ];

  return (
    <>
      <JsonLd data={ld} />
      <PageHero eyebrow={t.nav.services} title={s.title} subtitle={s.subtitle} photo="office" />

      {serviceSlugs.map((slug, i) => {
        const sv = t.services[slug];
        const local = localPages.filter((p) => p.service === slug);
        return (
          <section key={slug} id={slug} className={`scroll-mt-24 px-5 py-24 lg:px-8 ${i % 2 ? "bg-sand" : ""}`}>
            <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1.4fr]">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <div className="flex items-center gap-4">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-soft">
                    <Icon name={serviceIcons[slug]} className="size-6" />
                  </span>
                  <span className="font-display text-4xl text-sand-dark" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <h2 className={`mt-6 text-3xl text-navy-900 sm:text-4xl ${displayCls}`}>{sv.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-navy-700">{sv.intro}</p>
                <Link
                  href={`/${lang}/services/${slug}/`}
                  className="group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-navy-900 px-6 font-bold text-white transition-colors hover:bg-brand"
                >
                  {s.learnMore}
                  <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </Link>
                {local.length > 0 && (
                  <ul className="mt-8 space-y-2">
                    {local.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`/${lang}/${p.slug}/`}
                          className="group inline-flex items-center gap-2 font-semibold text-navy-900 underline-offset-4 hover:text-gold hover:underline"
                        >
                          {p[lang].label}
                          <Icon name="arrow" className="size-4 text-gold transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <ul className="grid gap-5 self-start sm:grid-cols-2">
                {sv.offerings.map((o) => (
                  <li key={o.title} className="reveal rounded-2xl border border-line bg-white p-7">
                    <span className="inline-flex size-9 items-center justify-center rounded-full bg-gold/10 text-gold">
                      <Icon name="check" className="size-5" />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-navy-900">{o.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{o.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <CTA t={t} />
    </>
  );
}
