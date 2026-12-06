import type { Metadata } from "next";
import { CONTACT_EMAIL, SITE_DOMAIN, SITE_NAME } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for using ${SITE_NAME} (${SITE_DOMAIN}) free browser-based image utilities.`,
  alternates: { canonical: "/terms-of-service/" },
};

export default function TermsOfServicePage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Terms of Service
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Last Updated: December 6, 2026 · {SITE_DOMAIN}
      </p>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-700">
        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            1. Acceptance of Terms
          </h2>
          <p className="mt-2">
            By accessing or using {SITE_NAME} ({SITE_DOMAIN}), you agree to be
            bound by these Terms of Service. If you do not agree with any part
            of these terms, please discontinue use of the website.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            2. Use of Client-Side Tools
          </h2>
          <p className="mt-2">
            All tools on {SITE_DOMAIN} are provided free of charge for personal
            and commercial image editing, conversion, compression, resizing,
            and cropping. Because processing occurs entirely inside your web
            browser, you retain full ownership and responsibility for all
            images you process.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            3. Disclaimer of Warranties
          </h2>
          <p className="mt-2">
            The tools and content on {SITE_NAME} are provided on an &quot;as
            is&quot; and &quot;as available&quot; basis without warranties of
            any kind, express or implied. Always keep backups of your original
            files before modifying or replacing them.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            4. Limitation of Liability
          </h2>
          <p className="mt-2">
            In no event shall {SITE_NAME} or its operators be liable for any
            indirect, incidental, or consequential damages arising out of your
            use or inability to use the website.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            5. Contact
          </h2>
          <p className="mt-2">
            Questions regarding these terms may be sent to{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-blue-600 underline"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
