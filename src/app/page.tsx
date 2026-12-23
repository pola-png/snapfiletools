import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  Cpu,
  Crop,
  FileImage,
  HardDrive,
  Image as ImageIcon,
  Lock,
  Minimize2,
  RefreshCw,
  Scaling,
  ShieldCheck,
  Smartphone,
  Upload,
  Zap,
} from "lucide-react";
import { PrivacyBadge } from "@/components/PrivacyBadge";
import { GUIDES } from "@/lib/guides";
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

const FORMAT_ROWS = [
  ["JPG (JPEG)", "Lossy", "No", "Small", "Universal", "Photos, passports, email"],
  ["PNG", "Lossless", "Yes", "Large", "Universal", "Logos, UI, sharp text"],
  ["WebP", "Both", "Yes", "Smallest", "97%+ browsers", "Fast websites & Core Web Vitals"],
  ["HEIC / HEIF", "Lossy / High", "Yes", "Very small", "Apple (needs convert on Windows)", "iPhone camera originals"],
];

export default function HomePage() {
  const featuredGuides = GUIDES.slice(0, 3);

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
      <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="text-center lg:text-left">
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
          <div className="text-left">
            <PrivacyBadge />
          </div>
        </div>

        <div className="mx-auto w-full max-w-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-image-tools.svg"
            alt="SnapFileTools browser workspace showing private local image compression, cropping, and conversion"
            width={800}
            height={480}
            className="h-auto w-full rounded-2xl border border-slate-200 shadow-sm"
          />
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

      {/* How HTML5 Canvas Local Processing Works */}
      <section
        aria-labelledby="how-it-works-heading"
        className="mt-16 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="max-w-2xl">
          <h2
            id="how-it-works-heading"
            className="text-2xl font-bold tracking-tight text-slate-900"
          >
            How Browser-Based HTML5 Canvas Processing Works
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Traditional online converters upload your photos to a remote server,
            process them in a queue, and send them back. SnapFileTools skips the
            server entirely by using your browser&apos;s built-in rendering
            engine.
          </p>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
              <Upload className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">
              1. Local File Read
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              When you select or drop a file, your browser loads it directly
              from your disk into temporary memory as a local Blob URL—nothing
              is transmitted over the network.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
              <Cpu className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">
              2. In-Memory Canvas &amp; Workers
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Our client-side JavaScript draws the image onto an HTML5{" "}
              <code className="rounded bg-slate-200/70 px-1 py-0.5 text-xs">
                &lt;canvas&gt;
              </code>{" "}
              (or Web Worker thread for HEIC decoding and compression) and
              applies your exact quality, format, or dimensions.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
              <HardDrive className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">
              3. Instant Download &amp; Clear
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              The output saves directly back to your device. Closing or
              refreshing the tab clears the temporary browser memory
              automatically.
            </p>
          </div>
        </div>
      </section>

      {/* Why Privacy Matters for IDs & Documents */}
      <section className="mt-12 grid items-center gap-6 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8 md:grid-cols-2">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-800">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Privacy Matters
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Safe for Passports, IDs, Receipts &amp; Client Photos
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
            Every day, people resize passport photos for visa portals, convert
            iPhone photos of receipts, or compress scanned ID cards on random
            cloud websites—leaving copies of sensitive personal data on servers
            they don&apos;t control. Because SnapFileTools has no image-upload
            backend at all, there is zero server storage, zero log retention,
            and zero risk of your personal files leaking in a breach.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Zero server uploads
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900">
              <Zap className="h-4 w-4 text-blue-600" />
              No queues or watermarks
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900">
              <ImageIcon className="h-4 w-4 text-indigo-600" />
              No sign-up required
            </span>
          </div>
        </div>
        <div className="mx-auto w-full max-w-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/local-privacy-diagram.svg"
            alt="Diagram showing images processed inside a protected local browser with cloud uploads blocked"
            width={640}
            height={420}
            className="h-auto w-full rounded-xl border border-emerald-200 bg-white shadow-xs"
          />
        </div>
      </section>

      {/* Quick Format Comparison Table */}
      <section aria-labelledby="format-chart-heading" className="mt-16">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2
              id="format-chart-heading"
              className="text-2xl font-bold tracking-tight text-slate-900"
            >
              Quick Image Format Comparison
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Not sure which format to export? Compare compression,
              transparency, and compatibility at a glance.
            </p>
          </div>
          <Link
            href="/guides/webp-vs-jpg-vs-png"
            className="text-sm font-semibold text-blue-600 hover:underline"
          >
            Read full format guide →
          </Link>
        </div>

        <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-900">Format</th>
                <th className="px-4 py-3 font-semibold text-slate-900">Compression</th>
                <th className="px-4 py-3 font-semibold text-slate-900">Transparency</th>
                <th className="px-4 py-3 font-semibold text-slate-900">File Size</th>
                <th className="px-4 py-3 font-semibold text-slate-900">Compatibility</th>
                <th className="px-4 py-3 font-semibold text-slate-900">Best For</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {FORMAT_ROWS.map((row) => (
                <tr key={row[0]} className="hover:bg-slate-50/70">
                  {row.map((cell, idx) => (
                    <td
                      key={idx}
                      className={`px-4 py-3 ${
                        idx === 0
                          ? "font-semibold text-slate-900"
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
      </section>

      {/* Featured Guides */}
      <section aria-labelledby="guides-heading" className="mt-16">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2
              id="guides-heading"
              className="flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-900"
            >
              <BookOpen className="h-5 w-5 text-blue-600" aria-hidden="true" />
              Helpful Guides &amp; Tutorials
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              In-depth walkthroughs for passport photos, website speed, and
              everyday image troubleshooting.
            </p>
          </div>
          <Link
            href="/guides"
            className="text-sm font-semibold text-blue-600 hover:underline"
          >
            Browse all {GUIDES.length} guides →
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredGuides.map((guide) => (
            <Link
              key={guide.slug}
              href={guide.href}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-blue-300 hover:shadow-md"
            >
              <div>
                <span className="inline-block rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                  {guide.category} · {guide.readTime}
                </span>
                <h3 className="mt-3 text-base font-bold leading-snug text-slate-900 group-hover:text-blue-600">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {guide.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
                Read Guide <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
