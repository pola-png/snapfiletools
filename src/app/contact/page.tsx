import type { Metadata } from "next";
import { Mail, MessageSquare } from "lucide-react";
import { CONTACT_EMAIL, SITE_DOMAIN, SITE_NAME } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${SITE_NAME} (${SITE_DOMAIN}) for support, feedback, or inquiries at ${CONTACT_EMAIL}.`,
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Contact Us
      </h1>
      <p className="mt-2 text-base text-slate-600">
        Have feedback, a feature request, or a question about {SITE_NAME} (
        {SITE_DOMAIN})? We&apos;d love to hear from you.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Mail className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            Email Support
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Send us an email directly for support, partnership inquiries, or
            privacy questions.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-4 inline-block font-semibold text-blue-600 hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <MessageSquare className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            Tool Requests
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Need a specific image format converter or preset dimension? Email us
            with your suggestion and we&apos;ll consider adding it to{" "}
            {SITE_DOMAIN}.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=SnapFileTools%20Feature%20Request`}
            className="mt-4 inline-block font-semibold text-blue-600 hover:underline"
          >
            Send Feature Request →
          </a>
        </div>
      </div>
    </div>
  );
}
