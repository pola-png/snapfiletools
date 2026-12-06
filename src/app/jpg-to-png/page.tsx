import type { Metadata } from "next";
import { PrivacyBadge } from "@/components/PrivacyBadge";
import { ToolContentSection } from "@/components/ToolContentSection";
import { FormatConverterTool } from "@/components/tools/FormatConverterTool";

export const metadata: Metadata = {
  title: "JPG to PNG Converter — Free Lossless Browser Tool",
  description:
    "Convert JPG and JPEG photos to lossless PNG images instantly in your browser. 100% private with zero server uploads.",
  alternates: { canonical: "/jpg-to-png/" },
};

export default function JpgToPngPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          JPG to PNG Converter
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Convert JPG and JPEG images to lossless PNG format instantly—no
          uploads, no watermarks.
        </p>
      </div>

      <FormatConverterTool mode="jpg-to-png" />
      <PrivacyBadge />

      <ToolContentSection
        currentSlug="jpg-to-png"
        howToTitle="How to Convert JPG to PNG in 3 Steps"
        steps={[
          "Drag and drop any .jpg or .jpeg image into the upload area above, or click Choose Image.",
          "Your browser automatically decodes the JPG and encodes it as a lossless PNG with an instant preview.",
          "Click Download PNG to save the new file directly to your device.",
        ]}
        guideTitle="When Should You Convert JPG to PNG?"
        guideParagraphs={[
          "JPG and PNG serve different purposes in digital workflows. JPG uses lossy compression to keep camera photos small, which means every time you re-save a JPG in an editor, a tiny bit of additional compression artifacting can appear. PNG uses lossless compression, meaning it stores every pixel exactly as rendered without introducing new compression artifacts.",
          "Converting a JPG to PNG is especially useful when you plan to edit an image repeatedly, add text overlays or annotations, import it into design software, or submit it to a platform that specifically requires PNG format. Keep in mind that because PNG is lossless, the output PNG file will usually be larger than the original JPG—this is normal and ensures zero extra quality loss.",
          "Note that standard JPG files do not contain transparency data, so converting a JPG to PNG produces an opaque PNG ready for further editing or background removal in your favorite design tool.",
        ]}
        faqs={[
          {
            question: "Does converting JPG to PNG improve image quality?",
            answer:
              "Converting to PNG prevents any future compression loss when you edit and re-save the image, though it cannot restore details that were already discarded when the original JPG was created.",
          },
          {
            question: "Why is the PNG file larger than my original JPG?",
            answer:
              "JPG compresses photos aggressively by discarding subtle color variations, whereas PNG stores pixel data losslessly. Larger file sizes are expected when converting photographic JPGs to PNG.",
          },
          {
            question: "Does this tool work offline once loaded?",
            answer:
              "Yes. Once the page has loaded in your browser, the HTML5 Canvas conversion runs entirely on your device without needing to send files over the network.",
          },
        ]}
      />
    </div>
  );
}
