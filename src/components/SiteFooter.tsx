import Link from "next/link";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { CONTACT_EMAIL, SITE_DOMAIN, SITE_NAME, TOOLS } from "@/lib/tools";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50 text-slate-600">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="text-base font-bold text-slate-900">
              {SITE_NAME}
            </Link>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Fast, free, browser-based image utilities at{" "}
              <span className="font-medium text-slate-800">{SITE_DOMAIN}</span>.
              Every conversion, compression, resize, and crop runs locally on
              your device—zero server uploads.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Image Tools
            </h2>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
              {TOOLS.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={tool.href}
                    className="hover:text-blue-600 hover:underline"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/compress-image-to-20kb"
                  className="hover:text-blue-600 hover:underline"
                >
                  Compress to 20KB
                </Link>
              </li>
              <li>
                <Link
                  href="/compress-image-to-50kb"
                  className="hover:text-blue-600 hover:underline"
                >
                  Compress to 50KB
                </Link>
              </li>
              <li>
                <Link
                  href="/compress-image-to-100kb"
                  className="hover:text-blue-600 hover:underline"
                >
                  Compress to 100KB
                </Link>
              </li>
              <li>
                <Link
                  href="/compress-image-to-200kb"
                  className="hover:text-blue-600 hover:underline"
                >
                  Compress to 200KB
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Company & Legal
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/guides" className="hover:text-blue-600 hover:underline">
                  Guides &amp; Tutorials
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-600 hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-blue-600 hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="hover:text-blue-600 hover:underline"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-600 hover:underline">
                  Contact ({CONTACT_EMAIL})
                </Link>
              </li>
              <li>
                <CookieSettingsButton />
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {year} {SITE_NAME} ({SITE_DOMAIN}). All rights reserved.
          </p>
          <p>100% Client-Side Processing · No File Uploads</p>
        </div>
      </div>
    </footer>
  );
}
