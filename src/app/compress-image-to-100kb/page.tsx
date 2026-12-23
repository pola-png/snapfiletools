import type { Metadata } from "next";
import { PrivacyBadge } from "@/components/PrivacyBadge";
import { ToolContentSection } from "@/components/ToolContentSection";
import { ImageCompressorTool } from "@/components/tools/ImageCompressorTool";

export const metadata: Metadata = {
  title: "Compress JPEG to 100KB Online Free (No Upload)",
  description:
    "Compress scanned documents, JPG, and PNG images under 100KB online for free without uploading. Built for online applications, school portals, and visa forms.",
  alternates: { canonical: "/compress-image-to-100kb/" },
};

export default function CompressTo100KbPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Compress JPEG to 100KB Online Free
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Compress scanned document images, certificates, and application photos
          under 100KB locally in your browser—zero uploads required.
        </p>
      </div>

      <ImageCompressorTool defaultTargetKb={100} />
      <PrivacyBadge />

      <ToolContentSection
        currentSlug="image-compressor"
        howToTitle="How to Compress a Scanned Document or JPG to 100KB"
        steps={[
          "Drop your scanned document, certificate photo, or JPG/PNG file above. Target Max Size is pre-set to Under 100 KB.",
          "Inspect the compressed preview closely to ensure all printed text, stamps, and numbers remain easy to read.",
          "Adjust Quality or Max Dimension if needed, then click Download Compressed Image to save it immediately.",
        ]}
        guideTitle="Keeping Text Readable Under 100KB"
        guideParagraphs={[
          "A 100KB cap is common for scanned birth certificates, transcripts, receipts, and ID card photos submitted on university, scholarship, and job portals. Because documents contain small text, the goal is minimizing file weight without smudging letters.",
          "Start by cropping out dark table backgrounds or extra borders around the page using our Image Cropper. Bright, evenly lit document photos compress much better than shadowed shots. Setting Max Dimension to 1280 px in JPG format gives plenty of resolution for readable text while fitting cleanly under 100KB.",
          "SnapFileTools performs all compression directly in your browser so private financial records, IDs, and academic transcripts never touch a third-party cloud server.",
        ]}
        faqs={[
          {
            question: "Can I compress a scanned document image to 100KB and keep text clear?",
            answer:
              "Yes. Cropping extra background around the document and exporting as JPG at 1280 px max dimension keeps printed text sharp under 100KB.",
          },
          {
            question: "Does this tool limit how many files I can compress per day?",
            answer:
              "No. Because compression runs on your own device CPU rather than a remote server, there are no daily caps or paywalls.",
          },
          {
            question: "Can I change the target from 100KB to 50KB or 200KB?",
            answer:
              "Yes. Use the Target Max Size dropdown inside the tool to switch between 20 KB, 50 KB, 100 KB, 200 KB, or manual quality mode anytime.",
          },
        ]}
      />
    </div>
  );
}
