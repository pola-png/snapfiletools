import type { Metadata } from "next";
import { PrivacyBadge } from "@/components/PrivacyBadge";
import { ToolContentSection } from "@/components/ToolContentSection";
import { ImageCompressorTool } from "@/components/tools/ImageCompressorTool";

export const metadata: Metadata = {
  title: "Compress Image to 20KB Online Free (No Upload)",
  description:
    "Reduce photo and signature image size to 20KB online for free without uploading to any server. Ideal for exam forms, JAMB, civil service, and portal uploads.",
  alternates: { canonical: "/compress-image-to-20kb/" },
};

export default function CompressTo20KbPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Compress Image to 20KB Online Free
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Reduce photo or signature image size under 20KB directly in your
          browser—zero server uploads, instant preview, and safe for IDs.
        </p>
      </div>

      <ImageCompressorTool defaultTargetKb={20} />
      <PrivacyBadge />

      <ToolContentSection
        currentSlug="image-compressor"
        howToTitle="How to Reduce Photo Size to 20KB Without Losing Quality"
        steps={[
          "Drop your JPG, PNG, or WebP photo or signature image into the upload box above. Target Max Size is already pre-set to Under 20 KB.",
          "Our browser compressor automatically targets 20KB in JPG format with a 600px max dimension so text and facial details stay legible.",
          "Verify the preview and exact output KB size, then click Download Compressed Image to save it locally.",
        ]}
        guideTitle="When Do Online Forms Require a 20KB Signature or Photo?"
        guideParagraphs={[
          "Many civil service portals, university admissions, scholarship forms, and national exam registrations enforce strict 20KB maximum limits—especially for scanned signatures, thumbprints, and small passport thumbnails. Standard phone photos are often 2MB to 5MB, over 100 times larger than that cap.",
          "Hitting 20KB cleanly requires balancing pixel dimensions and JPG encoding. If your image is still slightly above 20KB, lower the Quality slider slightly or crop out extra blank white space around your signature using our Image Cropper first. Exporting as JPG rather than PNG is essential, because lossless PNG files rarely fit under 20KB.",
          "Because SnapFileTools processes images locally in your browser using HTML5 Canvas and Web Workers, your signature, ID card, or passport photo is never uploaded to any remote server—making it safe even on low-data mobile connections.",
        ]}
        faqs={[
          {
            question: "Can I compress a signature image to 20KB online safely?",
            answer:
              "Yes. Your scanned signature stays strictly in your browser memory and is never uploaded to a server. Crop away extra white margin first for the sharpest result under 20KB.",
          },
          {
            question: "What if my compressed image is still larger than 20KB?",
            answer:
              "Select JPG as the Output Format, keep Max Dimension at 600 px (or lower after cropping), and lower the Quality slider until the output badge shows under 20 KB.",
          },
          {
            question: "Does this 20KB compressor work on Android phones?",
            answer:
              "Yes. It runs directly in Chrome, Safari, or Edge on Android and iPhone without installing any app or using mobile data for file uploads.",
          },
        ]}
      />
    </div>
  );
}
