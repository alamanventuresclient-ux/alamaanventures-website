import Link from "next/link";
import type { Metadata } from "next";
import { breadcrumbLd, getDict, pageMeta, type Lang } from "@/i18n";
import { getLocalPage, localPages } from "@/madinah/pages";
import { site, waLink } from "@/site";
import { Icon } from "@/components/Icon";
import { CTA, JsonLd, PageHero, displayCls } from "@/components/ui";

// Local landing pages for Madinah searches, e.g. /en/company-formation-madinah/. Static sibling routes win over this one.
export const dynamicParams = false;
export const generateStaticParams = () => localPages.map((p) => ({ topic: p.slug }));

type Props = PageProps<"/[lang]/[topic]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, topic } = (await params) as { lang: Lang; topic: string };
  const c = getLocalPage(topic)![lang];
  return { ...pageMeta(lang, `/${topic}/`, c.title, c.description), title: { absolute: c.title } };
}

export default async function LocalPage({ params }: Props) {
  const { lang, topic } = (await params) as { lang: Lang; topic: string };
  const t = getDict(lang);
  const page = getLocalPage(topic)!;
  const c = page[lang];
  const service = t.services[page.service];
  const path = `/${topic}/`;
  const servicePath = `/services/${page.service}/`;
  const h2 = `text-2xl text-navy-900 sm:text-3xl ${displayCls}`;

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: c.title,
      serviceType: c.label,
      description: c.description,
      url: `${site.url}/${lang}${path}`,
      areaServed: { "@type": "City", name: lang === "ar" ? "المدينة المنورة" : "Madinah" },
      provider: { "@type": "ProfessionalService", name: lang === "ar" ? site.nameAr : site.name, url: `${site.url}/${lang}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faqs.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
    },
    breadcrumbLd(lang, [
      [t.nav.services, "/services/"],
      [service.title, servicePath],
      [c.title, path],
    ]),
  ];

  return (
    <>
      <JsonLd data={ld} />
      <PageHero eyebrow={service.title} title={c.title} subtitle={c.excerpt} photo={page.service} />

      <div className="px-5 py-16 sm:py-20 lg:px-8">
        <article className="mx-auto max-w-3xl">
          <Link href={`/${lang}${servicePath}`} className="text-sm font-semibold text-gold hover:underline">
            {service.title}
          </Link>

          <div className="mt-8 space-y-12">
            {c.sections.map((s) => (
              <section key={s.h}>
                <h2 className={h2}>{s.h}</h2>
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

          <section className="mt-14">
            <h2 className={h2}>{t.blog.faqTitle}</h2>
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
              <p className="text-xl font-bold">{t.blog.helpTitle}</p>
              <p className="mt-1 text-slate-300">{t.blog.helpBody}</p>
            </div>
            <a
              href={waLink(`${t.contact.waMessage} (${c.label})`)}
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

      {/* other Madinah pages, same service first */}
      <section className="bg-sand px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className={`text-3xl text-navy-900 ${displayCls}`}>{t.footer.madinahTitle}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...localPages]
              .filter((p) => p.slug !== topic)
              .sort((a, b) => Number(b.service === page.service) - Number(a.service === page.service))
              .map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${lang}/${p.slug}/`}
                    className="group flex h-full items-center justify-between gap-4 rounded-2xl bg-white p-6 font-bold text-navy-900 ring-1 ring-line transition-shadow hover:shadow-xl hover:shadow-navy-900/10"
                  >
                    {p[lang].label}
                    <Icon name="arrow" className="size-4 shrink-0 text-gold transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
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
