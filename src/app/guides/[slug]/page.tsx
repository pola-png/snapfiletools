import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, ShieldCheck } from "lucide-react";
import { GUIDES, getGuideBySlug } from "@/lib/guides";
import { SITE_NAME, SITE_URL, TOOLS } from "@/lib/tools";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `${guide.href}/` },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      url: `${SITE_URL}${guide.href}/`,
      publishedTime: guide.publishedDate,
    },
  };
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const relatedTools = TOOLS.filter((t) =>
    guide.relatedToolSlugs.includes(t.slug)
  );
  const moreGuides = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        datePublished: guide.publishedDate,
        dateModified: guide.publishedDate,
        mainEntityOfPage: `${SITE_URL}${guide.href}/`,
        author: {
          "@type": "Organization",
          name: `${SITE_NAME} Editorial Team`,
          url: `${SITE_URL}/about/`,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: guide.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href="/guides"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to All Guides
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-md bg-blue-50 px-2.5 py-1 font-semibold text-blue-700">
            {guide.category}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-500">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {guide.readTime}
          </span>
          <span className="text-slate-400">·</span>
          <time dateTime={guide.publishedDate} className="text-slate-500">
            Updated December 23, 2026
          </time>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
          {guide.description}
        </p>
      </header>

      {/* Related Tool Quick-Launch Box */}
      {relatedTools.length > 0 && (
        <div className="mt-8 rounded-2xl border border-blue-200 bg-blue-50/70 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-800">
            Free Browser Tools Mentioned in This Guide
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {relatedTools.map((tool) => (
              <Link
                key={tool.slug}
                href={tool.href}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-sm font-semibold text-blue-700 shadow-xs ring-1 ring-blue-200 transition-colors hover:bg-blue-600 hover:text-white"
              >
                <span>{tool.name}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-blue-900/80">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
            100% private: images are processed locally in your browser and never
            uploaded.
          </p>
        </div>
      )}

      {/* Intro */}
      <div className="mt-8 space-y-4 text-base leading-relaxed text-slate-700">
        {guide.intro.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      {/* Article Sections */}
      <div className="mt-10 space-y-10">
        {guide.sections.map((section, idx) => (
          <section key={idx} className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {section.heading}
            </h2>
            {section.paragraphs.map((para, pIdx) => (
              <p key={pIdx} className="text-base leading-relaxed text-slate-700">
                {para}
              </p>
            ))}
            {section.bullets && (
              <ul className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-700 shadow-xs">
                {section.bullets.map((item, bIdx) => (
                  <li key={bIdx} className="flex gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
            {section.table && (
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
                <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50">
                    <tr>
                      {section.table.headers.map((header, hIdx) => (
                        <th
                          key={hIdx}
                          className="px-4 py-3 font-semibold text-slate-900"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {section.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50/70">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 ${
                              cIdx === 0
                                ? "font-medium text-slate-900"
                                : "text-slate-600"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {section.links && section.links.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {section.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 underline hover:text-blue-700"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* FAQs */}
      <section className="mt-12 border-t border-slate-200 pt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Frequently Asked Questions
        </h2>
        <div className="mt-5 space-y-3">
          {guide.faqs.map((faq, idx) => (
            <details
              key={idx}
              open={idx === 0}
              className="group rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                <span>{faq.question}</span>
                <span className="text-xl leading-none text-slate-400 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* More Guides */}
      <section className="mt-12 border-t border-slate-200 pt-10">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          More Helpful Guides
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {moreGuides.map((g) => (
            <Link
              key={g.slug}
              href={g.href}
              className="group rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-blue-300 hover:shadow-sm"
            >
              <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {g.category}
              </span>
              <h3 className="mt-2 text-sm font-semibold leading-snug text-slate-900 group-hover:text-blue-600">
                {g.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
