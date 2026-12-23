import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { GUIDES } from "@/lib/guides";
import { SITE_NAME, SITE_URL } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Image Optimization Guides & Tutorials",
  description:
    "In-depth, practical guides on compressing passport photos under 50KB, WebP vs JPG vs PNG, opening HEIC on Windows 11, social media sizes, and browser privacy.",
  alternates: { canonical: "/guides/" },
};

export default function GuidesIndexPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${SITE_NAME} Image Optimization Guides`,
    url: `${SITE_URL}/guides/`,
    description:
      "Educational tutorials and troubleshooting guides for compressing, converting, resizing, and protecting digital images.",
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Knowledge Hub
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Image Optimization Guides &amp; Tutorials
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            Practical, step-by-step articles to help you solve everyday image
            problems—from shrinking passport photos under 50KB to opening iPhone
            HEIC files on Windows 11 and speeding up your website.
          </p>
        </div>

        <div className="mx-auto w-full max-w-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/guides-cover.svg"
            alt="Illustration of image format guides for JPG, PNG, WebP, and HEIC"
            width={800}
            height={380}
            className="h-auto w-full rounded-2xl border border-slate-200 shadow-xs"
          />
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={guide.href}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="rounded-md bg-blue-50 px-2.5 py-1 font-semibold text-blue-700">
                  {guide.category}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {guide.readTime}
                </span>
              </div>
              <h2 className="mt-4 text-lg font-bold leading-snug text-slate-900 group-hover:text-blue-600">
                {guide.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {guide.description}
              </p>
            </div>
            <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-blue-600">
              <span>Read Guide</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
