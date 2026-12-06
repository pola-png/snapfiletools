export const SITE_NAME = "SnapFileTools";
export const SITE_DOMAIN = "snapfiletools.online";
export const SITE_URL = "https://snapfiletools.online";
export const CONTACT_EMAIL = "onelovecomedies172@gmail.com";

export interface ToolInfo {
  slug: string;
  href: string;
  name: string;
  shortName: string;
  description: string;
  badge: string;
  iconName:
    | "minimize"
    | "refresh"
    | "image"
    | "file-image"
    | "scaling"
    | "crop"
    | "smartphone";
}

export const TOOLS: ToolInfo[] = [
  {
    slug: "image-compressor",
    href: "/image-compressor",
    name: "Image Compressor",
    shortName: "Compress",
    description:
      "Reduce JPG, PNG, and WebP file sizes with a live quality slider while keeping crisp visual clarity.",
    badge: "JPG · PNG · WebP",
    iconName: "minimize",
  },
  {
    slug: "webp-to-jpg",
    href: "/webp-to-jpg",
    name: "WebP to JPG / PNG",
    shortName: "WebP Converter",
    description:
      "Convert WebP images saved from the web into universally compatible JPG or PNG files instantly.",
    badge: "WebP → JPG / PNG",
    iconName: "refresh",
  },
  {
    slug: "jpg-to-png",
    href: "/jpg-to-png",
    name: "JPG to PNG Converter",
    shortName: "JPG to PNG",
    description:
      "Turn standard JPG photos into lossless PNG images ready for editing, graphics, and overlays.",
    badge: "JPG → PNG",
    iconName: "image",
  },
  {
    slug: "png-to-jpg",
    href: "/png-to-jpg",
    name: "PNG to JPG Converter",
    shortName: "PNG to JPG",
    description:
      "Convert heavy PNG screenshots and graphics into lightweight JPGs with custom background fill.",
    badge: "PNG → JPG",
    iconName: "file-image",
  },
  {
    slug: "image-resizer",
    href: "/image-resizer",
    name: "Image Resizer",
    shortName: "Resize",
    description:
      "Resize by exact pixels, percentage, or one-click presets for Instagram, YouTube, and passport photos.",
    badge: "Pixels · Presets",
    iconName: "scaling",
  },
  {
    slug: "image-cropper",
    href: "/image-cropper",
    name: "Image Cropper",
    shortName: "Crop",
    description:
      "Crop photos cleanly with interactive 1:1, 16:9, 4:5, 4:3, 9:16, or freeform aspect-ratio frames.",
    badge: "1:1 · 16:9 · 4:5",
    iconName: "crop",
  },
  {
    slug: "heic-to-jpg",
    href: "/heic-to-jpg",
    name: "HEIC to JPG Converter",
    shortName: "HEIC to JPG",
    description:
      "Convert iPhone HEIC and HEIF photos to standard JPG or PNG directly on Windows, Mac, or Linux.",
    badge: "HEIC → JPG / PNG",
    iconName: "smartphone",
  },
];

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1
  );
  const value = bytes / Math.pow(1024, index);
  return `${value.toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function stripExtension(filename: string): string {
  const lastDot = filename.lastIndexOf(".");
  return lastDot > 0 ? filename.slice(0, lastDot) : filename;
}
