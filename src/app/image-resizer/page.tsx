import type { Metadata } from "next";
import { PrivacyBadge } from "@/components/PrivacyBadge";
import { ToolContentSection } from "@/components/ToolContentSection";
import { ImageResizerTool } from "@/components/tools/ImageResizerTool";

export const metadata: Metadata = {
  title: "Image Resizer — Pixels, Percentage & Social Presets",
  description:
    "Resize images by exact pixels, percentage, or presets for Instagram, YouTube thumbnails, and passport photos. 100% private client-side resizer.",
  alternates: { canonical: "/image-resizer/" },
};

export default function ImageResizerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Image Resizer
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Resize any photo by exact pixel dimensions, percentage scale, or
          one-click presets for Instagram, YouTube, and passport photos.
        </p>
      </div>

      <ImageResizerTool />
      <PrivacyBadge />

      <ToolContentSection
        currentSlug="image-resizer"
        howToTitle="How to Resize an Image in 3 Steps"
        steps={[
          "Upload a JPG, PNG, or WebP image by dragging it into the box above or clicking Choose Image.",
          "Click a Quick Preset (such as Instagram Square or YouTube Thumbnail), drag the Scale % slider, or enter exact Width and Height pixels.",
          "Click Apply Dimensions if you typed custom numbers, verify the live preview, and click Download Resized Image.",
        ]}
        guideTitle="Choosing the Right Dimensions for Web, Social & Print"
        guideParagraphs={[
          "Uploading an oversized 4000×3000 camera photo directly to a website or social profile wastes bandwidth and can cause platforms to re-compress your image poorly. Resizing your image to the exact target dimensions beforehand keeps details crisp and ensures fast loading.",
          "Here are the most common target sizes included in our Quick Presets: Instagram Square posts look sharpest at 1080×1080 px, while Instagram Portrait posts (4:5 ratio) use 1080×1350 px for maximum feed visibility. YouTube recommends 1280×720 px (16:9 HD) for custom video thumbnails. For official documents, US 2×2 inch passport photos are commonly 600×600 px (300 DPI), and EU/UK 35×45 mm passport photos are 413×531 px.",
          "Keep the Aspect Ratio Lock enabled whenever you want to scale proportionally without stretching or squishing your subject. If you need a specific preset dimension that differs from your photo's original shape, consider cropping it first with our Image Cropper.",
        ]}
        faqs={[
          {
            question: "How do I resize an image without distorting it?",
            answer:
              "Leave the Aspect Ratio Lock button enabled (blue lock icon). When you change either Width or Height, the other dimension updates automatically to keep the original proportions.",
          },
          {
            question: "What is the best size for a YouTube thumbnail?",
            answer:
              "YouTube recommends 1280×720 pixels (16:9 aspect ratio). Click the YouTube Thumbnail preset to set those exact dimensions in one click.",
          },
          {
            question: "Are passport photos safe to resize here?",
            answer:
              "Yes. Your photo is resized locally in your browser and never sent to any server, making it safe for personal ID and passport photos.",
          },
        ]}
      />
    </div>
  );
}
