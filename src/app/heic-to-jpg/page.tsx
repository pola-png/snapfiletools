import type { Metadata } from "next";
import { PrivacyBadge } from "@/components/PrivacyBadge";
import { ToolContentSection } from "@/components/ToolContentSection";
import { HeicConverterTool } from "@/components/tools/HeicConverterTool";

export const metadata: Metadata = {
  title: "HEIC to JPG Converter — Open iPhone Photos on Windows",
  description:
    "Convert Apple iPhone HEIC and HEIF photos to standard JPG or PNG directly in your browser. 100% private—photos never leave your device.",
  alternates: { canonical: "/heic-to-jpg/" },
};

export default function HeicToJpgPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          HEIC to JPG Converter
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Convert iPhone .heic and .heif photos to universal JPG or PNG files on
          Windows, Mac, or Linux—with zero server uploads.
        </p>
      </div>

      <HeicConverterTool />
      <PrivacyBadge />

      <ToolContentSection
        currentSlug="heic-to-jpg"
        howToTitle="How to Convert HEIC to JPG in 3 Steps"
        steps={[
          "Drag and drop your iPhone .heic or .heif photo into the upload box above, or click Choose Image.",
          "Choose JPG (recommended for photos) or PNG, and adjust the JPG Quality slider if desired.",
          "Wait a moment while your browser decodes the HEIC file locally, then click Download JPG.",
        ]}
        guideTitle="What Is HEIC and Why Do Windows PCs Have Trouble Opening It?"
        guideParagraphs={[
          "Since iOS 11, Apple iPhones and iPads save camera photos in HEIC (High Efficiency Image Container) format by default. HEIC uses modern HEVC compression to store high-resolution photos in roughly half the storage space of a traditional JPG.",
          "However, when you transfer .heic photos to a Windows PC, Android device, or upload them to websites, job portals, or government forms, you will often run into unsupported file errors or missing previews unless extra codecs are installed. Converting HEIC to JPG solves that immediately while keeping your photo crisp and shareable everywhere.",
          "Unlike cloud converters that force you to upload personal iPhone photos to a remote server, SnapFileTools decodes HEIC files entirely inside your own browser tab. Your private family photos, IDs, and documents never leave your computer.",
        ]}
        faqs={[
          {
            question: "Why does HEIC conversion take a couple of seconds?",
            answer:
              "Because your browser is decoding Apple's HEVC image compression locally on your CPU rather than sending the file to a remote server. Larger 12MP or 48MP iPhone photos typically take 1–4 seconds.",
          },
          {
            question: "Should I convert HEIC to JPG or PNG?",
            answer:
              "JPG is best for iPhone camera photos because it keeps file sizes reasonable and works on every device and upload form. Choose PNG only if you need lossless editing.",
          },
          {
            question: "Are my iPhone photos uploaded to any server?",
            answer:
              "No. All HEIC decoding and JPG/PNG encoding happen 100% locally in your browser memory.",
          },
        ]}
      />
    </div>
  );
}
