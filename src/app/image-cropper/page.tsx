import type { Metadata } from "next";
import { PrivacyBadge } from "@/components/PrivacyBadge";
import { ToolContentSection } from "@/components/ToolContentSection";
import { ImageCropperTool } from "@/components/tools/ImageCropperTool";

export const metadata: Metadata = {
  title: "Free Online Image Cropper (1:1, 16:9, 4:5, Freeform)",
  description:
    "Crop JPG, PNG, and WebP images with interactive 1:1, 16:9, 4:5, 4:3, and 9:16 aspect-ratio presets directly in your browser.",
  alternates: { canonical: "/image-cropper/" },
};

export default function ImageCropperPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Image Cropper
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Frame and crop photos cleanly using 1:1, 16:9, 4:5, or custom
          aspect-ratio boxes—processed locally on your device.
        </p>
      </div>

      <ImageCropperTool />
      <PrivacyBadge />

      <ToolContentSection
        currentSlug="image-cropper"
        howToTitle="How to Crop an Image in 3 Steps"
        steps={[
          "Drop a JPG, PNG, or WebP photo into the upload box above or click Choose Image.",
          "Select an aspect ratio (such as 1:1, 16:9, 4:5, or Free), then drag the crop box to position it and pull the bottom-right handle to resize.",
          "Click Preview Crop to inspect the exact cropped result, then click Download to save your image.",
        ]}
        guideTitle="Popular Aspect Ratios Explained (1:1, 16:9, 4:5)"
        guideParagraphs={[
          "Cropping removes unwanted edges, improves composition, and adapts a photo to fit a specific screen or social feed without stretching. Using a locked aspect ratio guarantees your cropped image matches the exact proportions required by your destination.",
          "A 1:1 square crop is the classic choice for profile avatars, product thumbnails, and square grid posts. A 16:9 widescreen crop matches HD monitors, presentation slides, blog hero banners, and YouTube thumbnails. A 4:5 vertical crop is ideal for Instagram and LinkedIn portrait posts because it takes up more vertical screen space on mobile phones without getting clipped. For Stories, Reels, and Shorts, choose 9:16.",
          "SnapFileTools renders your crop using full-resolution pixel coordinates from the original image, so you get crisp output without losing quality to screen-resolution downscaling.",
        ]}
        faqs={[
          {
            question: "Does cropping reduce the quality of the kept area?",
            answer:
              "No. The cropper extracts the exact pixel region from your original full-resolution image onto a fresh canvas.",
          },
          {
            question: "Can I crop an image to an exact custom shape?",
            answer:
              "Yes. Click the Free button in the aspect-ratio bar to drag the bottom-right handle to any width and height independently.",
          },
          {
            question: "What formats can I export my cropped photo as?",
            answer:
              "You can export your cropped image as JPG, PNG, or WebP using the format selector in the toolbar.",
          },
        ]}
      />
    </div>
  );
}
