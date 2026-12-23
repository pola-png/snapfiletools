import type { Metadata } from "next";
import { PrivacyBadge } from "@/components/PrivacyBadge";
import { ToolContentSection } from "@/components/ToolContentSection";
import { ImageCompressorTool } from "@/components/tools/ImageCompressorTool";

export const metadata: Metadata = {
  title: "Make JPG Smaller Than 200KB Online Free (No Upload)",
  description:
    "Compress JPG, PNG, and WebP images under 200KB without losing visual quality. 100% private browser tool for visa photos, resumes, and fast websites.",
  alternates: { canonical: "/compress-image-to-200kb/" },
};

export default function CompressTo200KbPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Make JPG Smaller Than 200KB Online Free
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Optimize photos for visa portals (like the US DS-160 240KB limit),
          email attachments, and fast-loading web pages—processed locally with
          zero uploads.
        </p>
      </div>

      <ImageCompressorTool defaultTargetKb={200} />
      <PrivacyBadge />

      <ToolContentSection
        currentSlug="image-compressor"
        howToTitle="How to Shrink a Photo Under 200KB Without Losing Quality"
        steps={[
          "Drop any JPG, PNG, or WebP file into the box above—Target Max Size is already set to Under 200 KB.",
          "Compare the original and compressed previews side by side; 200KB leaves plenty of headroom for crisp detail and smooth gradients.",
          "Click Download Compressed Image to save the optimized file instantly to your device.",
        ]}
        guideTitle="Why 200KB Is the Sweet Spot for Web & Visa Photos"
        guideParagraphs={[
          "A 200KB target hits the ideal balance between high clarity and fast loading. For international portals such as US DS-160 visa applications (which cap photos at 240KB), targeting 200KB gives you a comfortable safety buffer without visibly degrading facial features.",
          "For bloggers, ecommerce stores, and portfolio owners, keeping article images under 200KB dramatically speeds up mobile page loads and improves Google Core Web Vitals (especially Largest Contentful Paint).",
          "Because SnapFileTools processes images locally in your browser using HTML5 Canvas and Web Workers, you can optimize sensitive client photos, travel documents, and web graphics instantly without waiting for cloud uploads.",
        ]}
        faqs={[
          {
            question: "Is under 200KB acceptable for a US visa (DS-160) photo?",
            answer:
              "Yes. US DS-160 uploads require files under 240KB in JPG format (typically 600×600 to 1200×1200 px). Targeting 200KB ensures your photo passes comfortably with high visual clarity.",
          },
          {
            question: "Can I keep original pixel dimensions while targeting 200KB?",
            answer:
              "Yes. Change Max Dimension to Keep Original Size inside the controls and the compressor will optimize encoding quality alone to approach 200KB.",
          },
          {
            question: "Are my files uploaded to a server?",
            answer:
              "Never. Every step happens locally in your browser memory—no uploads, no account required, and zero watermarks.",
          },
        ]}
      />
    </div>
  );
}
