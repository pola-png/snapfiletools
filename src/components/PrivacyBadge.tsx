import { ShieldCheck } from "lucide-react";

export function PrivacyBadge() {
  return (
    <div
      role="status"
      className="mt-6 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/90 px-4 py-3 text-sm text-emerald-950 shadow-xs"
    >
      <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
      <p className="font-medium leading-snug">
        <span className="font-semibold">100% Private:</span> Images are processed
        locally in your browser and never uploaded to any server.
      </p>
    </div>
  );
}
