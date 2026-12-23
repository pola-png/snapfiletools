import type { Metadata } from "next";
import { PrivacyBadge } from "@/components/PrivacyBadge";
import { ToolContentSection } from "@/components/ToolContentSection";
import { ImageCompressorTool } from "@/components/tools/ImageCompressorTool";

export const metadata: Metadata = {
  title: "Compress Image to 50KB Online Free (No Upload)",
  description:
    "Compress passport photos, JPG, and PNG images to 50KB online for free with zero server uploads. Pre-set target size for visa, NIN, JAMB, and job portals.",
  alternates: { canonical: "/compress-image-to-50kb/" },
};

export default function CompressTo50KbPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Compress Image to 50KB Online Free
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Shrink passport photos and online application images under 50KB right
          in your browser—100% private with no server uploads.
        </p>
      </div>

      <ImageCompressorTool defaultTargetKb={50} />
      <PrivacyBadge />

      <ToolContentSection
        currentSlug="image-compressor"
        howToTitle="How to Compress a Photo to 50KB in 3 Steps"
        steps={[
          "Select or drag your photo into the box above. The compressor is pre-set to Under 50 KB in JPG format with a passport-friendly 600px cap.",
          "Check the live compressed preview and file size badge to confirm it sits below 50 KB while keeping your face clear and sharp.",
          "Click Download Compressed Image to save your ready-to-upload file directly to your phone or computer.",
        ]}
        guideTitle="Why 50KB Is the Most Common Passport & Portal Limit"
        guideParagraphs={[
          "Passport portals, JAMB and WAEC registrations, NIN slip uploads, visa forms, and government job applications commonly require photos smaller than 50KB. That limit keeps official servers fast even when thousands of applicants upload simultaneously.",
          "The best way to reduce image size to 50KB without looking blurry is pairing proper dimensions with JPG compression. A 600×600 pixel square (US 2×2 inch passport standard) or 413×531 pixel portrait (EU/UK 35×45 mm) fits comfortably inside 25KB to 48KB at clean visual quality.",
          "Unlike cloud compressors that ask you to upload personal IDs to remote servers, SnapFileTools compresses everything locally inside your browser—ideal for sensitive passport and identity photos.",
        ]}
        faqs={[
          {
            question: "Is it safe to compress passport and ID photos to 50KB here?",
            answer:
              "Yes. Your photo never leaves your phone or computer. Processing runs 100% locally via HTML5 Canvas and Web Workers with zero uploads.",
          },
          {
            question: "Will compressing to 50KB ruin facial clarity?",
            answer:
              "Not when dimensions are resized properly. At 600×600 px or 413×531 px, JPG compression keeps eyes, skin, and edges crisp well under 50KB.",
          },
          {
            question: "Should I upload JPG or PNG for a 50KB limit?",
            answer:
              "Always use JPG for photos and passport portraits. PNG is lossless and usually 3× to 6× larger than JPG, making 50KB very difficult to hit.",
          },
        ]}
      />
    </div>
  );
}
