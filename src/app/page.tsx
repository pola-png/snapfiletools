import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Crop,
  FileImage,
  Image as ImageIcon,
  Minimize2,
  RefreshCw,
  Scaling,
  ShieldCheck,
  Smartphone,
  Zap,
} from "lucide-react";
import { PrivacyBadge } from "@/components/PrivacyBadge";
import { SITE_DOMAIN, SITE_NAME, SITE_URL, TOOLS, ToolInfo } from "@/lib/tools";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Free Private Online Image Tools (${SITE_DOMAIN})`,
  description:
    "Free browser-based image compressor, WebP/HEIC/JPG/PNG converters, image resizer, and aspect-ratio cropper. 100% private with zero server uploads.",
  alternates: { canonical: "/" },
};

function ToolIcon({ name }: { name: ToolInfo["iconName"] }) {
  const cls = "h-5 w-5 text-blue-600";
  switch (name) {
    case "minimize":
      return <Minimize2 className={cls} />;
    case "refresh":
      return <RefreshCw className={cls} />;
    case "image":
      return <ImageIcon className={cls} />;
    case "file-image":
      return <FileImage className={cls} />;
    case "scaling":
      return <Scaling className={cls} />;
    case "crop":
      return <Crop className={cls} />;
    case "smartphone":
      return <Smartphone className={cls} />;
  }
}

export default function HomePage() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description:
      "Free browser-based image compressor, WebP/HEIC/JPG/PNG converters, image resizer, and aspect-ratio cropper.",
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      {/* Hero */}
      <section className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          100% Client-Side · Instant &amp; Free
        </span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Fast, Private Image Tools Right in Your Browser
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          Compress, convert, resize, and crop JPG, PNG, WebP, and iPhone HEIC
          images in seconds. Every tool on{" "}
          <span className="font-semibold text-slate-800">{SITE_DOMAIN}</span>{" "}
          runs locally on your device—your files never touch a server.
        </p>
        <div className="mx-auto max-w-2xl text-left">
          <PrivacyBadge />
        </div>
      </section>

      {/* Tool Grid */}
      <section aria-labelledby="tools-heading" className="mt-14">
        <div className="flex items-baseline justify-between">
          <h2
            id="tools-heading"
            className="text-2xl font-bold tracking-tight text-slate-900"
          >
            Choose an Image Tool
          </h2>
          <span className="text-sm text-slate-500">
            {TOOLS.length} dedicated utilities
          </span>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool) => (
            <Link
              key={tool.slug}
              href={tool.href}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                    <ToolIcon name={tool.iconName} />
                  </span>
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                    {tool.badge}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-blue-600">
                  {tool.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {tool.description}
                </p>
              </div>
              <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                <span>Open Tool</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Client-Side */}
      <section className="mt-16 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <ShieldCheck className="h-6 w-6 text-emerald-600" />
            <h3 className="mt-3 text-base font-bold text-slate-900">
              Zero File Uploads
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              All image processing uses HTML5 Canvas and browser-native
              JavaScript. Personal photos, IDs, and documents never leave your
              device.
            </p>
          </div>
          <div>
            <Zap className="h-6 w-6 text-blue-600" />
            <h3 className="mt-3 text-base font-bold text-slate-900">
              Instant Results
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Skip upload queues and slow server round-trips. Conversions and
              compressions happen at your CPU&apos;s full speed.
            </p>
          </div>
          <div>
            <ImageIcon className="h-6 w-6 text-indigo-600" />
            <h3 className="mt-3 text-base font-bold text-slate-900">
              Built for Everyday Formats
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Dedicated tools for JPG, PNG, WebP, and Apple HEIC so you can
              optimize for websites, Windows PCs, social feeds, and forms.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
