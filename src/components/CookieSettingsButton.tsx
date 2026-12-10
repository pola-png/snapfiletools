"use client";

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() =>
        window.dispatchEvent(new Event("snapfiletools:open-cookie-settings"))
      }
      className="text-left hover:text-blue-600 hover:underline"
    >
      Cookie Settings
    </button>
  );
}
