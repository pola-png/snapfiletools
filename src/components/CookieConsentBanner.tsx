"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { Cookie } from "lucide-react";

const STORAGE_KEY = "snapfiletools_cookie_consent";
const CONSENT_EVENT = "snapfiletools:consent-change";
type ConsentValue = "accepted" | "essential";

declare global {
  interface Window {
    dataLayer?: unknown[];
    adsbygoogle?: { requestNonPersonalizedAds?: number }[];
  }
}

function applyConsent(choice: ConsentValue) {
  const granted = choice === "accepted" ? "granted" : "denied";
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push([
    "consent",
    "update",
    {
      ad_storage: granted,
      ad_user_data: granted,
      ad_personalization: granted,
      analytics_storage: granted,
    },
  ]);

  if (choice === "essential") {
    (
      window as unknown as {
        adsbygoogle?: { requestNonPersonalizedAds?: number };
      }
    ).adsbygoogle =
      (
        window as unknown as {
          adsbygoogle?: { requestNonPersonalizedAds?: number };
        }
      ).adsbygoogle || {};
    (
      window as unknown as { adsbygoogle: { requestNonPersonalizedAds?: number } }
    ).adsbygoogle.requestNonPersonalizedAds = 1;
  }
}

let forceOpen = false;

function subscribe(callback: () => void) {
  const onOpenSettings = () => {
    forceOpen = true;
    callback();
  };
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("snapfiletools:open-cookie-settings", onOpenSettings);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener(
      "snapfiletools:open-cookie-settings",
      onOpenSettings
    );
  };
}

function getSnapshot(): boolean {
  if (forceOpen) return true;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved !== "accepted" && saved !== "essential";
  } catch {
    return true;
  }
}

function getServerSnapshot(): boolean {
  return false;
}

export function CookieConsentBanner() {
  const visible = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as ConsentValue | null;
      if (saved === "accepted" || saved === "essential") {
        applyConsent(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleChoice = (choice: ConsentValue) => {
    forceOpen = false;
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    applyConsent(choice);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-4 shadow-lg backdrop-blur-sm sm:p-5"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Cookie className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="text-xs leading-relaxed text-slate-600 sm:text-sm">
            <p className="font-semibold text-slate-900">
              We value your privacy
            </p>
            <p className="mt-0.5">
              We use cookies for Google AdSense advertising. Your images are
              always processed 100% locally in your browser and never uploaded.{" "}
              <Link
                href="/privacy-policy"
                className="font-medium text-blue-600 underline hover:text-blue-700"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:shrink-0">
          <button
            type="button"
            onClick={() => handleChoice("essential")}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 sm:w-auto"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => handleChoice("accepted")}
            className="w-full rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700 sm:w-auto"
          >
            Accept All
          </button>
        </div>
      </div>
    </aside>
  );
}
