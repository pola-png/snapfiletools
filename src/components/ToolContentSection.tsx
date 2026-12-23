import Link from "next/link";
import { GUIDES } from "@/lib/guides";
import { SITE_NAME, SITE_URL, TOOLS } from "@/lib/tools";

export interface FaqItem {
  question: string;
  answer: string;
}

interface ToolContentSectionProps {
  currentSlug: string;
  howToTitle: string;
  steps: [string, string, string];
  guideTitle: string;
  guideParagraphs: string[];
  faqs: FaqItem[];
}

export function ToolContentSection({
  currentSlug,
  howToTitle,
  steps,
  guideTitle,
  guideParagraphs,
  faqs,
}: ToolContentSectionProps) {
  const currentTool = TOOLS.find((t) => t.slug === currentSlug);
  const relatedTools = TOOLS.filter((t) => t.slug !== currentSlug).slice(0, 3);
  const relatedGuides = GUIDES.filter((g) =>
    g.relatedToolSlugs.includes(currentSlug)
  ).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...(currentTool
        ? [
            {
              "@type": "WebApplication",
              name: currentTool.name,
              description: currentTool.description,
              url: `${SITE_URL}${currentTool.href}/`,
              applicationCategory: "MultimediaApplication",
              operatingSystem: "Any",
              browserRequirements: "Requires JavaScript and HTML5 Canvas",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
              provider: {
                "@type": "Organization",
                name: SITE_NAME,
                url: SITE_URL,
              },
            },
          ]
        : []),
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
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
    <div className="mt-12 space-y-12 border-t border-slate-200 pt-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* 3-Step How to Use Guide */}
      <section aria-labelledby="how-to-heading">
        <h2
          id="how-to-heading"
          className="text-2xl font-bold tracking-tight text-slate-900"
        >
          {howToTitle}
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                {index + 1}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {step}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Format & Practical Guide */}
      <section aria-labelledby="guide-heading" className="space-y-4">
        <h2
          id="guide-heading"
          className="text-2xl font-bold tracking-tight text-slate-900"
        >
          {guideTitle}
        </h2>
        <div className="space-y-4 text-base leading-relaxed text-slate-700">
          {guideParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section aria-labelledby="faq-heading">
        <h2
          id="faq-heading"
          className="text-2xl font-bold tracking-tight text-slate-900"
        >
          Frequently Asked Questions
        </h2>
        <div className="mt-5 space-y-3">
          {faqs.map((faq, idx) => (
            <details
              key={idx}
              className="group rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
              open={idx === 0}
            >
              <summary className="cursor-pointer list-none font-semibold text-slate-900 flex items-center justify-between gap-4">
                <span>{faq.question}</span>
                <span className="text-slate-400 transition-transform group-open:rotate-45 text-xl leading-none">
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

      {/* Related Guides */}
      {relatedGuides.length > 0 && (
        <section aria-labelledby="related-guides-heading">
          <div className="flex items-baseline justify-between gap-2">
            <h2
              id="related-guides-heading"
              className="text-xl font-bold tracking-tight text-slate-900"
            >
              Helpful Guides for This Tool
            </h2>
            <Link
              href="/guides"
              className="text-sm font-semibold text-blue-600 hover:underline"
            >
              All guides →
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {relatedGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={guide.href}
                className="group rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-blue-300 hover:shadow-sm"
              >
                <span className="inline-block rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
                  {guide.category} · {guide.readTime}
                </span>
                <h3 className="mt-2 text-sm font-semibold leading-snug text-slate-900 group-hover:text-blue-600">
                  {guide.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Related Tools */}
      <section aria-labelledby="related-heading">
        <h2
          id="related-heading"
          className="text-xl font-bold tracking-tight text-slate-900"
        >
          More Free Image Tools
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {relatedTools.map((tool) => (
            <Link
              key={tool.slug}
              href={tool.href}
              className="group rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-blue-300 hover:shadow-sm"
            >
              <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {tool.badge}
              </span>
              <h3 className="mt-2 font-semibold text-slate-900 group-hover:text-blue-600">
                {tool.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {tool.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
