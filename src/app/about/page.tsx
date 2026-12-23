import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Code2, Mail, ShieldCheck, Wrench } from "lucide-react";
import { CONTACT_EMAIL, SITE_DOMAIN, SITE_NAME } from "@/lib/tools";

export const metadata: Metadata = {
  title: "About Us",
  description: `Meet the creator and team behind ${SITE_NAME} (${SITE_DOMAIN}) — fast, free, privacy-first image tools that run 100% in your browser.`,
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        About {SITE_NAME}
      </h1>
      <p className="mt-2 text-sm font-medium text-blue-600">{SITE_DOMAIN}</p>

      <div className="mt-8 grid items-center gap-8 md:grid-cols-5">
        <div className="space-y-5 text-base leading-relaxed text-slate-700 md:col-span-3">
          <p>
            <strong>{SITE_NAME}</strong> was built to fix a simple everyday
            annoyance: whenever you need to shrink a passport photo under 50KB,
            convert a stubborn iPhone{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">.heic</code>{" "}
            picture on Windows, or turn a web-saved{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">.webp</code>{" "}
            image into a normal JPG, most websites ask you to upload your personal
            files to a remote server, hit you with watermarks, or lock basic
            options behind a paywall.
          </p>
          <p>
            Our independent web engineering and editorial team created{" "}
            {SITE_NAME} as a cleaner, privacy-first alternative. Every tool on
            this site runs <strong>100% locally inside your web browser</strong>{" "}
            using HTML5 Canvas APIs, Web Workers, and open web standards. Your
            images never leave your phone or computer—which means faster results
            and complete peace of mind for IDs, receipts, family photos, and
            client work.
          </p>
        </div>

        <div className="md:col-span-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/local-privacy-diagram.svg"
            alt="SnapFileTools local browser processing privacy diagram"
            width={640}
            height={420}
            className="h-auto w-full rounded-2xl border border-slate-200 bg-white shadow-xs"
          />
        </div>
      </div>

      {/* Core Principles */}
      <section className="mt-10 grid gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <ShieldCheck className="h-6 w-6 text-emerald-600" />
          <h2 className="mt-3 text-base font-bold text-slate-900">
            Privacy by Architecture
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            We don&apos;t just promise to delete uploads—we don&apos;t have an
            image upload server at all. Processing happens strictly inside your
            browser memory.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <Code2 className="h-6 w-6 text-blue-600" />
          <h2 className="mt-3 text-base font-bold text-slate-900">
            Built &amp; Maintained In-House
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Every utility is actively tested across modern desktop and mobile
            browsers to stay fast, accessible, and free of bloated popups or
            forced sign-ups.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <BookOpen className="h-6 w-6 text-indigo-600" />
          <h2 className="mt-3 text-base font-bold text-slate-900">
            Original Educational Guides
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Alongside our utilities, we publish practical step-by-step guides
            answering real formatting, sizing, and compression questions.
          </p>
        </div>
      </section>

      {/* What You Can Do */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">
          What We Offer &amp; How We Keep It Free
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
          {SITE_NAME} provides seven dedicated image utilities (Compression,
          WebP Conversion, JPG↔PNG Conversion, Resizing with social &amp;
          passport presets, Aspect-Ratio Cropping, and HEIC to JPG) plus an
          expanding library of practical{" "}
          <Link href="/guides" className="font-semibold text-blue-600 underline">
            Image Optimization Guides
          </Link>
          . Because client-side processing keeps infrastructure lightweight, the
          site remains free to use for everyone and is supported by
          non-intrusive advertising.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Wrench className="h-4 w-4" />
            Explore All Tools
          </Link>
          <Link
            href="/guides"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <BookOpen className="h-4 w-4" />
            Read Our Guides
          </Link>
        </div>
      </section>

      {/* Direct Contact */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <Mail className="h-5 w-5 text-blue-600" />
          Get in Touch With the Team
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          Found a bug on a specific phone or browser? Want to request a new
          converter, passport preset, or tutorial? Reach us directly at{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-blue-600 underline"
          >
            {CONTACT_EMAIL}
          </a>
          . We read every message and use real user feedback to prioritize
          updates on {SITE_DOMAIN}.
        </p>
      </section>
    </article>
  );
}
