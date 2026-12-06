import type { Metadata } from "next";
import { PrivacyBadge } from "@/components/PrivacyBadge";
import { ToolContentSection } from "@/components/ToolContentSection";
import { ImageCompressorTool } from "@/components/tools/ImageCompressorTool";

export const metadata: Metadata = {
  title: "Free Online Image Compressor (JPG, PNG, WebP)",
  description:
    "Compress JPG, PNG, and WebP images up to 80% smaller with a live quality slider. 100% private client-side compression—no server uploads.",
  alternates: { canonical: "/image-compressor/" },
};

export default function ImageCompressorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Image Compressor
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Shrink JPG, PNG, and WebP file sizes in seconds using a live quality
          slider—all inside your browser.
        </p>
      </div>

      <ImageCompressorTool />
      <PrivacyBadge />

      <ToolContentSection
        currentSlug="image-compressor"
        howToTitle="How to Compress an Image in 3 Simple Steps"
        steps={[
          "Drag and drop a JPG, PNG, or WebP file into the upload box above, or click Choose Image to pick a file from your device.",
          "Adjust the Quality slider (75%–85% is ideal for most photos) and optionally cap the maximum width or switch output format.",
          "Check the before-and-after file size preview, then click Download Compressed Image to save the optimized file.",
        ]}
        guideTitle="Understanding Image Compression: JPG vs. PNG vs. WebP"
        guideParagraphs={[
          "Large unoptimized images are the number one reason websites load slowly and emails bounce. By compressing your images before uploading them to a blog, online store, or job portal, you can cut file sizes by 50% to 85% with virtually no visible loss in sharpness.",
          "Choosing the right format makes a big difference. JPG (JPEG) uses lossy compression designed specifically for photographs and complex gradients, making it the best choice for portraits, product shots, and travel photos. PNG uses lossless compression, which preserves sharp text, UI screenshots, and transparent backgrounds, though at larger file sizes. WebP is a modern web format supported by all major browsers that delivers both lossy and lossless compression at roughly 25%–35% smaller file sizes than equivalent JPG or PNG files.",
          "Because SnapFileTools runs compression directly in your browser using HTML5 Canvas and Web Workers, your photos never travel over the internet to a third-party server. That makes it fast even on slow connections and completely safe for sensitive documents or personal photos.",
        ]}
        faqs={[
          {
            question: "What quality setting should I use for web images?",
            answer:
              "For most photographs, a quality setting between 75% and 85% reduces file size dramatically while keeping details crisp. For thumbnails or background textures, 60%–70% often works well.",
          },
          {
            question: "Does compressing an image reduce its resolution?",
            answer:
              "Not unless you choose a Max Dimension cap. By default, Keep Original Size preserves your exact pixel width and height while only optimizing file encoding.",
          },
          {
            question: "Are my compressed images stored anywhere?",
            answer:
              "No. All compression happens locally in your browser memory. When you close or refresh the tab, the temporary preview is cleared automatically.",
          },
        ]}
      />
    </div>
  );
}
