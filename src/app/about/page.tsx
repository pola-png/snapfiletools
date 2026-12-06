import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, SITE_DOMAIN, SITE_NAME } from "@/lib/tools";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${SITE_NAME} (${SITE_DOMAIN}) — fast, free, privacy-first image tools that run 100% in your browser.`,
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        About {SITE_NAME}
      </h1>
      <p className="mt-2 text-sm text-slate-500">{SITE_DOMAIN}</p>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-700">
        <p>
          {SITE_NAME} was created with a simple goal: everyday image tasks like
          compressing a photo, converting a WebP or iPhone HEIC file, or
          resizing a thumbnail should be fast, free, and completely private.
        </p>
        <p>
          Most online converters require you to upload your personal photos to a
          remote server, wait in a processing queue, and hope your files are
          actually deleted afterward. We took a different approach. Every tool
          on {SITE_DOMAIN} runs 100% locally in your web browser using modern
          HTML5 Canvas APIs and client-side JavaScript.
        </p>
        <p>
          Because your images never leave your computer or phone, our tools work
          instantaneously and keep your personal photos, IDs, and screenshots
          under your complete control.
        </p>
        <p>
          Have a suggestion for a new tool or found a bug? Reach out anytime at{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-medium text-blue-600 underline"
          >
            {CONTACT_EMAIL}
          </a>{" "}
          or explore our{" "}
          <Link href="/" className="font-medium text-blue-600 underline">
            free image tools
          </Link>
          .
        </p>
      </div>
    </article>
  );
}
