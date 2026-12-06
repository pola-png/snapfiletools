import type { Metadata } from "next";
import { PrivacyBadge } from "@/components/PrivacyBadge";
import { ToolContentSection } from "@/components/ToolContentSection";
import { FormatConverterTool } from "@/components/tools/FormatConverterTool";

export const metadata: Metadata = {
  title: "WebP to JPG / PNG Converter — Free & Instant",
  description:
    "Convert WebP images saved from the web into standard JPG or PNG files directly in your browser. Zero uploads, instant download.",
  alternates: { canonical: "/webp-to-jpg/" },
};

export default function WebpToJpgPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          WebP to JPG / PNG Converter
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Turn web-saved .webp files into universally supported JPG or PNG
          images in one click.
        </p>
      </div>

      <FormatConverterTool mode="webp-to-any" />
      <PrivacyBadge />

      <ToolContentSection
        currentSlug="webp-to-jpg"
        howToTitle="How to Convert WebP to JPG or PNG"
        steps={[
          "Drop your .webp file into the upload box above or click Choose Image to select it from your computer or phone.",
          "Pick JPG or PNG as your output format. If converting a transparent WebP to JPG, choose a background fill color (white by default).",
          "Review the instant preview and click Download to save your converted JPG or PNG file.",
        ]}
        guideTitle="Why Websites Use WebP—and When to Convert to JPG or PNG"
        guideParagraphs={[
          "If you have ever saved an image from Google Chrome, Edge, or a modern blog only to find it saved as a .webp file, you are not alone. Google created WebP to make websites faster by shrinking image sizes compared to older formats. While every modern web browser displays WebP, many desktop photo editors, older Microsoft Office versions, and online upload forms still require standard JPG or PNG files.",
          "When converting from WebP, choose JPG if your image is a standard photograph and you want a compact file size that opens everywhere—from Windows Photos to email attachments and social platforms. Choose PNG if your WebP image has a transparent background (such as a logo, sticker, or product cutout) or contains crisp text and UI graphics that should stay lossless.",
          "SnapFileTools decodes your WebP image using your browser's native rendering engine and re-encodes it on an HTML5 canvas, so conversion is instantaneous and your files never leave your device.",
        ]}
        faqs={[
          {
            question: "Will converting WebP to PNG keep transparency?",
            answer:
              "Yes. Selecting PNG preserves the alpha transparency channel from transparent WebP images. If you select JPG, transparent areas are filled with your chosen background color (white by default).",
          },
          {
            question: "Why can't some apps open .webp files?",
            answer:
              "Older desktop software, certain printing kiosks, and legacy CMS upload forms only accept .jpg or .png extensions. Converting to JPG or PNG guarantees universal compatibility.",
          },
          {
            question: "Is there any limit on how many WebP files I can convert?",
            answer:
              "No. Because conversion runs on your own device rather than a remote server, you can convert as many images as you need for free.",
          },
        ]}
      />
    </div>
  );
}
