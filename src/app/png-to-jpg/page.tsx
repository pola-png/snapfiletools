import type { Metadata } from "next";
import { PrivacyBadge } from "@/components/PrivacyBadge";
import { ToolContentSection } from "@/components/ToolContentSection";
import { FormatConverterTool } from "@/components/tools/FormatConverterTool";

export const metadata: Metadata = {
  title: "PNG to JPG Converter — Free Online Tool",
  description:
    "Convert heavy PNG images and screenshots to lightweight JPG files with adjustable quality and background fill. 100% private in-browser tool.",
  alternates: { canonical: "/png-to-jpg/" },
};

export default function PngToJpgPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          PNG to JPG Converter
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Turn large PNG screenshots and graphics into compact, fast-loading
          JPG files with custom background fill.
        </p>
      </div>

      <FormatConverterTool mode="png-to-jpg" />
      <PrivacyBadge />

      <ToolContentSection
        currentSlug="png-to-jpg"
        howToTitle="How to Convert PNG to JPG in 3 Steps"
        steps={[
          "Drop your .png file into the upload box above or click Choose Image to pick a file.",
          "Adjust the JPG Quality slider (90% is a great balance) and pick a Transparency Fill color if your PNG has a transparent background.",
          "Check the output size and preview, then click Download JPG to save your file.",
        ]}
        guideTitle="Why Convert PNG to JPG?"
        guideParagraphs={[
          "Screenshots on macOS, Windows, and mobile devices are often saved as PNG files by default. While PNG is great for crisp graphics, photographic screenshots or large artwork saved as PNG can easily reach 5 MB to 15 MB—far too heavy for fast web pages, email attachments, or online forms with strict file-size limits.",
          "Converting a PNG to JPG typically reduces file size by 60% to 85% while keeping the image clean and sharp for everyday viewing. Because the JPG format does not support transparent backgrounds, any transparent pixels in your PNG must be flattened onto a solid background. SnapFileTools lets you pick any fill color (defaulting to clean white #FFFFFF) before you download.",
          "Everything happens locally in your browser, so sensitive screenshots, receipts, and documents never touch an external server.",
        ]}
        faqs={[
          {
            question: "What happens to transparent areas when converting PNG to JPG?",
            answer:
              "JPG does not support transparency, so transparent pixels are filled with the color you choose in the Transparency Fill picker (white by default).",
          },
          {
            question: "How much smaller will my JPG be compared to PNG?",
            answer:
              "For screenshots containing photos or rich colors, converting PNG to JPG at 85%–90% quality often shrinks the file size by 70% or more.",
          },
          {
            question: "Is my PNG uploaded to a cloud server?",
            answer:
              "Never. All decoding and JPG encoding run locally inside your browser using the HTML5 Canvas API.",
          },
        ]}
      />
    </div>
  );
}
