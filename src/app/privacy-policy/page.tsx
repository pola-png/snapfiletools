import type { Metadata } from "next";
import { CONTACT_EMAIL, SITE_DOMAIN, SITE_NAME } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_NAME} (${SITE_DOMAIN}). Learn how client-side image processing keeps your files 100% private on your device.`,
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Effective Date: December 6, 2026 · {SITE_DOMAIN}
      </p>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-700">
        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            1. Local, Client-Side Image Processing
          </h2>
          <p className="mt-2">
            At {SITE_NAME} ({SITE_DOMAIN}), your privacy is built directly into
            our architecture. Every image compression, format conversion,
            resize, and crop happens 100% locally inside your web browser using
            HTML5 Canvas and client-side JavaScript. Your images are{" "}
            <strong>never uploaded, transmitted, or stored</strong> on any
            external server.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            2. Information We Do Not Collect
          </h2>
          <p className="mt-2">
            We do not collect, inspect, or retain the files you select in our
            tools. We do not require account registration, passwords, or
            personal details to use any utility on {SITE_DOMAIN}.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            3. Cookies, Analytics &amp; Advertising (Google AdSense)
          </h2>
          <p className="mt-2">
            {SITE_NAME} is a free service supported by advertising. Third-party
            vendors, including Google, may use cookies to serve ads based on a
            user&apos;s prior visits to this website or other websites.
            Google&apos;s use of advertising cookies enables it and its partners
            to serve ads based on your visit to {SITE_DOMAIN} and/or other sites
            on the Internet.
          </p>
          <p className="mt-2">
            You may opt out of personalized advertising by visiting{" "}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              Google Ads Settings
            </a>{" "}
            or{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              aboutads.info
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">
            4. Contact Us
          </h2>
          <p className="mt-2">
            If you have any questions about this Privacy Policy, please contact
            us at{" "}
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
