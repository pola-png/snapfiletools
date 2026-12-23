export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  links?: {
    label: string;
    url: string;
  }[];
}

export interface GuideArticle {
  slug: string;
  href: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  publishedDate: string;
  relatedToolSlugs: string[];
  intro: string[];
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
}

export const GUIDES: GuideArticle[] = [
  {
    slug: "reduce-passport-photo-under-50kb",
    href: "/guides/reduce-passport-photo-under-50kb",
    title:
      "How to Reduce Passport Photo File Size Under 50KB Without Losing Quality",
    description:
      "Step-by-step guide to shrinking passport, visa, and job portal photos under 50KB or 20KB while keeping facial details sharp and dimensions compliant.",
    category: "Compression",
    readTime: "6 min read",
    publishedDate: "2026-12-23",
    relatedToolSlugs: ["image-resizer", "image-compressor", "image-cropper"],
    intro: [
      "Government visa portals, passport renewals, university admissions, and exam applications frequently reject photos for one frustrating reason: the file exceeds 50KB (or sometimes 20KB or 100KB). Meanwhile, a modern smartphone camera easily produces a 3MB to 6MB photo—over 60 times larger than what the form accepts.",
      "The trick to getting a passport photo under 50KB without turning your face into a blurry mess is doing two steps in the right order: resize the pixel dimensions first, then adjust JPG compression quality. Doing only compression on a 4000×3000 pixel photo will always degrade sharpness.",
    ],
    sections: [
      {
        heading: "Why Dimension Resizing Beats Heavy Compression",
        paragraphs: [
          "File size is driven by both pixel count (width × height) and compression level. A 4000×3000 photo contains 12 million pixels, whereas an official US 2×2 inch digital passport photo at 300 DPI only needs 600×600 pixels (360,000 pixels)—over 97% fewer pixels to store.",
          "When you shrink pixel dimensions down to the portal's required width and height first, the compressor has far less data to discard, so you can keep JPG quality at a clean 75%–85% while easily staying below 50KB.",
        ],
        table: {
          headers: ["Portal / Standard", "Recommended Pixels", "Typical Target Size"],
          rows: [
            ["US Passport / DS-160", "600 × 600 px (1:1)", "20 KB – 50 KB (under 240 KB max)"],
            ["EU / UK Passport", "413 × 531 px (35×45 mm)", "25 KB – 50 KB"],
            ["Exam & Job Forms (India/Global)", "200 × 230 px or 300 × 400 px", "15 KB – 50 KB"],
            ["LinkedIn / Profile Headshot", "400 × 400 px – 800 × 800 px", "40 KB – 120 KB"],
          ],
        },
      },
      {
        heading: "Step-by-Step: Hit Under 50KB Cleanly",
        paragraphs: [
          "Follow this exact sequence in SnapFileTools—every step runs locally in your browser so your ID photo never touches a remote server:",
        ],
        bullets: [
          "1. Crop to the required ratio first using the Image Cropper (1:1 for US 2×2 in, or Free/4:5 for rectangular portals) so your head and shoulders are properly framed.",
          "2. Resize to the exact pixel dimensions required by your form using the Image Resizer. Avoid exceeding 600×600 px when targeting under 50KB.",
          "3. Open the Image Compressor, choose JPG as the output format, and start the Quality slider at 80%. Check the live output size—if it is still above 50KB, nudge Quality down to 70% or 65%.",
          "4. Verify before uploading: zoom in to 100% on the preview to ensure eyes, skin texture, and background edges look clean with no blocky artifacts.",
        ],
      },
      {
        heading: "Common Mistakes That Cause Portal Rejections",
        paragraphs: [
          "Many applicants shrink their photo correctly but still face rejection for format or metadata quirks. Portals almost always require baseline .jpg / .jpeg—never .heic, .webp, or .png.",
          "PNG files are lossless and frequently end up 3× to 6× larger than JPG for portraits, making 50KB nearly impossible without tiny dimensions. Always export your final ID photo as JPG.",
        ],
      },
      {
        heading: "Keep Your ID Photo Private",
        paragraphs: [
          "Passport photos, driver's licenses, and national IDs are sensitive personal documents. Using a cloud-based compressor means sending copies of your face and document metadata to a third-party server. With browser-based HTML5 Canvas processing, SnapFileTools completes cropping, resizing, and compression entirely inside your device's memory.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will lowering a passport photo to 40KB make it blurry?",
        answer:
          "Not if you resize the dimensions first. A 600×600 px or 413×531 px portrait saved as JPG at 75%–80% quality usually lands between 28KB and 48KB while looking crisp on screen and in official portal thumbnails.",
      },
      {
        question: "Can I compress a PNG passport photo under 50KB?",
        answer:
          "It is much harder because PNG is lossless. Convert it to JPG in our Image Compressor by choosing JPG as the output format—you will typically shrink the file size by 70% or more immediately.",
      },
    ],
  },
  {
    slug: "webp-vs-jpg-vs-png",
    href: "/guides/webp-vs-jpg-vs-png",
    title: "WebP vs. JPG vs. PNG: Which Format Loads Fastest on Websites?",
    description:
      "A practical comparison of WebP, JPG, and PNG covering file size, compression quality, transparency, browser support, and Core Web Vitals.",
    category: "Formats",
    readTime: "7 min read",
    publishedDate: "2026-12-23",
    relatedToolSlugs: [
      "webp-to-jpg",
      "image-compressor",
      "jpg-to-png",
      "png-to-jpg",
    ],
    intro: [
      "Images typically account for 40% to 70% of a web page's total download size. Picking the wrong format doesn't just waste bandwidth—it directly hurts Largest Contentful Paint (LCP), mobile bounce rates, and Google search rankings.",
      "WebP, JPG (JPEG), and PNG each excel at different jobs. Understanding how they compress pixels lets you serve the fastest possible site without sacrificing visual clarity.",
    ],
    sections: [
      {
        heading: "Side-by-Side Comparison: WebP vs. JPG vs. PNG",
        paragraphs: [
          "The table below summarizes how the three most common web image formats compare across compression, features, and everyday compatibility.",
        ],
        table: {
          headers: ["Feature", "WebP", "JPG (JPEG)", "PNG"],
          rows: [
            ["Compression Type", "Lossy & Lossless", "Lossy", "Lossless"],
            ["Typical File Size", "Smallest (25–35% < JPG)", "Small for photos", "Largest (heavy on photos)"],
            ["Transparency (Alpha)", "Yes", "No", "Yes"],
            ["Best For", "Modern websites & LCP", "Photos, email, portals", "Logos, UI, sharp text"],
            ["Browser Support", "97%+ (all modern)", "100% everywhere", "100% everywhere"],
            ["Legacy App Support", "Limited in older apps", "Universal", "Universal"],
          ],
        },
      },
      {
        heading: "Which Format Loads Fastest?",
        paragraphs: [
          "In real-world web delivery, WebP almost always wins on raw speed. Google's WebP benchmarks show lossy WebP files are 25% to 34% smaller than comparable JPG images at equivalent visual quality, and lossless WebP images average 26% smaller than PNGs.",
          "For a blog hero banner or ecommerce product gallery, switching from unoptimized PNGs or high-quality JPGs to WebP at 80% quality can shave hundreds of kilobytes off every single page view—improving load times noticeably on 3G and 4G mobile networks.",
        ],
      },
      {
        heading: "When You Should Still Use JPG or PNG",
        paragraphs: [
          "WebP is ideal for serving images inside web browsers, but it is not always the right choice when you are sharing files with people or uploading to external software:",
        ],
        bullets: [
          "Choose JPG for email attachments, printing kiosks, resume/passport portals, and older CMS systems that reject .webp files.",
          "Choose PNG when you need guaranteed pixel-perfect lossless storage for design source files, crisp UI screenshots with tiny text, or logos with transparent backgrounds.",
          "Use our WebP to JPG / PNG Converter whenever you download an image from a website and a desktop app refuses to open the .webp file.",
        ],
      },
      {
        heading: "Practical Optimization Workflow for Website Owners",
        paragraphs: [
          "Before uploading any image to your site, resize it to the maximum width it will actually display (for example, 1200px for blog featured images instead of 4000px from your phone). Then run it through the Image Compressor targeting WebP at 75%–85% quality. This single habit solves most Core Web Vitals image warnings.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Google prefer WebP over JPG for SEO?",
        answer:
          "Google doesn't give a direct ranking boost just for using the .webp extension, but it does reward faster page loads (Core Web Vitals). Because WebP files are smaller and load faster, they indirectly support stronger SEO.",
      },
      {
        question: "Why does PNG look sharper than JPG for text screenshots?",
        answer:
          "JPG compresses blocks of pixels together, which creates fuzzy 'halos' around high-contrast edges like black text on a white background. PNG stores every pixel exactly as drawn, keeping text razor sharp.",
      },
    ],
  },
  {
    slug: "open-iphone-heic-on-windows-11",
    href: "/guides/open-iphone-heic-on-windows-11",
    title:
      "How to Open iPhone HEIC Photos on Windows 11 Without Installing Software",
    description:
      "Easily view and convert Apple iPhone .heic and .heif photos to JPG on Windows 10/11 for free—no Microsoft Store extensions or cloud uploads needed.",
    category: "iPhone & HEIC",
    readTime: "5 min read",
    publishedDate: "2026-12-23",
    relatedToolSlugs: ["heic-to-jpg", "image-compressor"],
    intro: [
      "Ever transferred photos from an iPhone to a Windows 11 PC only to find blank thumbnails and a prompt asking you to pay for a Microsoft Store codec? That happens because Apple saves camera photos in HEIC (High Efficiency Image Container) format by default to save iPhone storage space.",
      "You don't need to buy a codec, install sketchy desktop converters, or upload personal photos to a random server. You can convert HEIC to universal JPG right inside your web browser.",
    ],
    sections: [
      {
        heading: "What Is a HEIC File?",
        paragraphs: [
          "Introduced in iOS 11, HEIC wraps Apple's HEVC (H.265) compression inside an image container. Compared to JPG, HEIC preserves more dynamic range and color depth at roughly half the file size—great for your iPhone's storage, but inconvenient whenever files leave the Apple ecosystem.",
        ],
      },
      {
        heading: "Convert HEIC to JPG in Your Browser (Zero Installs)",
        paragraphs: [
          "Using SnapFileTools' HEIC to JPG Converter keeps the entire decoding process inside your browser tab:",
        ],
        bullets: [
          "1. Open the HEIC to JPG Converter on snapfiletools.online in Chrome, Edge, or Firefox.",
          "2. Drag and drop your .heic or .heif photo from File Explorer into the upload box.",
          "3. Leave Output Format set to JPG (90% quality gives an ideal mix of clarity and compact size) and wait 1–4 seconds for local decoding.",
          "4. Click Download JPG—the file opens immediately in Windows Photos, Paint, PowerPoint, and any website upload form.",
        ],
      },
      {
        heading: "How to Stop Future iPhone Photos From Exporting as HEIC",
        paragraphs: [
          "If you regularly transfer photos to a Windows PC, you can tell your iPhone to automatically convert them during USB transfer—without filling up your iPhone storage:",
        ],
        bullets: [
          "Open Settings → Photos on your iPhone.",
          "Scroll to the bottom under 'Transfer to Mac or PC'.",
          "Select 'Automatic' instead of 'Keep Originals'.",
          "Alternatively, to save all new camera shots as JPG directly, go to Settings → Camera → Formats → Most Compatible (note: this uses more iPhone storage).",
        ],
      },
    ],
    faqs: [
      {
        question: "Why is it safe to convert family HEIC photos here?",
        answer:
          "Unlike cloud converters, our HEIC tool decodes the photo locally using your computer's CPU inside the browser tab. The file never uploads over the internet.",
      },
      {
        question: "Does converting HEIC to JPG keep the same resolution?",
        answer:
          "Yes. The converted JPG preserves the original pixel dimensions of your iPhone photograph.",
      },
    ],
  },
  {
    slug: "social-media-image-sizes-guide",
    href: "/guides/social-media-image-sizes-guide",
    title:
      "Complete Social Media Image Size Cheat Sheet (Instagram, YouTube, LinkedIn & X)",
    description:
      "Exact pixel dimensions and aspect ratios for Instagram posts, Reels, YouTube thumbnails, LinkedIn banners, and X/Twitter images so platforms never crop awkwardly.",
    category: "Resizing",
    readTime: "6 min read",
    publishedDate: "2026-12-23",
    relatedToolSlugs: ["image-resizer", "image-cropper", "image-compressor"],
    intro: [
      "Every social platform compresses and crops uploads to match its feed layout. Uploading the wrong aspect ratio cuts off heads, logos, or headlines—and uploading oversized images triggers aggressive platform re-compression that makes graphics look soft.",
      "Bookmark this quick reference chart to crop and resize your graphics to the exact sweet-spot dimensions before posting.",
    ],
    sections: [
      {
        heading: "Recommended Dimensions by Platform",
        paragraphs: [
          "These dimensions match current mobile and desktop display layouts across the major networks.",
        ],
        table: {
          headers: ["Platform & Placement", "Recommended Size (px)", "Aspect Ratio"],
          rows: [
            ["Instagram Square Post", "1080 × 1080", "1:1"],
            ["Instagram Portrait Post (Best reach)", "1080 × 1350", "4:5"],
            ["Instagram Story / Reel Cover", "1080 × 1920", "9:16"],
            ["YouTube Custom Thumbnail", "1280 × 720", "16:9"],
            ["YouTube Channel Banner", "2560 × 1440", "16:9"],
            ["LinkedIn Feed Image", "1200 × 627", "1.91:1"],
            ["X / Twitter In-Stream Photo", "1600 × 900", "16:9"],
          ],
        },
      },
      {
        heading: "Pro Tips for Razor-Sharp Social Uploads",
        paragraphs: [
          "Getting dimensions right is only half the battle—how you export the file also determines whether text stays crisp:",
        ],
        bullets: [
          "Use 4:5 (1080×1350) for Instagram feed photos whenever possible: it takes up noticeably more vertical screen space on phones than a 1:1 square.",
          "For YouTube thumbnails with bold text, export as PNG or high-quality JPG (90%) under YouTube's 2MB thumbnail limit.",
          "Always crop to the target aspect ratio first in the Image Cropper before resizing in the Image Resizer so faces and products are never stretched.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does Instagram blur my sharp photos?",
        answer:
          "If your photo is wider than 1080px, Instagram shrinks it with aggressive compression. Resizing to exactly 1080px wide beforehand gives you much better control over sharpness.",
      },
      {
        question: "What file format is best for social media graphics with text?",
        answer:
          "PNG keeps text edges sharper than low-quality JPG, though a 90% quality JPG works well when you need to stay under strict limits like YouTube's 2MB thumbnail cap.",
      },
    ],
  },
  {
    slug: "why-screenshots-are-huge-png",
    href: "/guides/why-screenshots-are-huge-png",
    title:
      "Why Phone & Desktop Screenshots Are Huge PNGs (And How to Shrink Them)",
    description:
      "Discover why a single Retina or 4K screenshot can balloon to 5MB–15MB as a PNG, and how to shrink it by up to 85% without losing readability.",
    category: "Compression",
    readTime: "5 min read",
    publishedDate: "2026-12-23",
    relatedToolSlugs: ["png-to-jpg", "image-compressor", "image-resizer"],
    intro: [
      "It's surprisingly common to take a quick screenshot on a MacBook, 4K Windows monitor, or flagship phone and discover the file is 6MB, 10MB, or even 15MB—too big for email attachments, bug trackers, or chat apps.",
      "Why does a simple screen capture weigh more than a high-resolution DSLR photograph? The answer comes down to pixel density and PNG's lossless design.",
    ],
    sections: [
      {
        heading: "Retina Displays + Lossless PNG = Massive Files",
        paragraphs: [
          "Modern Retina and HiDPI displays render at 2× or 3× pixel density. A screenshot of a 14-inch laptop screen can easily capture 3024×1964 pixels—nearly 6 million pixels. If that screen includes photographs, video thumbnails, gradients, or wallpaper blur, lossless PNG struggles to find repeating color patterns to compress.",
          "Unlike JPG, PNG refuses to discard subtle color variations between neighboring pixels, so every gradient in a photo-heavy screenshot gets stored in full uncompressed detail.",
        ],
      },
      {
        heading: "How to Shrink Large Screenshots by 70%–85%",
        paragraphs: [
          "Choose the method that matches what your screenshot shows:",
        ],
        bullets: [
          "Photo-heavy screenshots (social feeds, websites with images, video frames): Convert PNG to JPG at 85%–90% quality. A 6MB PNG typically drops below 600KB while looking virtually identical.",
          "Text-only or UI screenshots (code, receipts, spreadsheets): Resize down by 50% (if captured on a 2× Retina display) and run through the Image Compressor as PNG or WebP to keep letters razor sharp.",
          "Long scrolling screenshots: Convert to WebP or JPG at 80% quality for fast sharing in Slack, Discord, or email.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will converting a screenshot from PNG to JPG make text unreadable?",
        answer:
          "At 85%–90% JPG quality, text remains very easy to read for everyday sharing, emails, and support tickets. Only drop below 70% if you are trying to hit a tiny file-size limit.",
      },
      {
        question: "What happens if my screenshot has rounded transparent corners?",
        answer:
          "JPG does not support transparency, so our PNG to JPG Converter fills transparent corners with white (or any custom background color you select).",
      },
    ],
  },
  {
    slug: "fix-unsupported-image-format-errors",
    href: "/guides/fix-unsupported-image-format-errors",
    title:
      "How to Fix 'Unsupported Image Format' Errors on Job, School & Visa Portals",
    description:
      "Quickly solve upload rejections caused by .heic, .webp, .avif, or misnamed files on strict online forms and document portals.",
    category: "Troubleshooting",
    readTime: "5 min read",
    publishedDate: "2026-12-23",
    relatedToolSlugs: ["heic-to-jpg", "webp-to-jpg", "png-to-jpg"],
    intro: [
      "Few things are more annoying than filling out a long job application, school admission form, or government portal only to hit Submit and see: 'Invalid file format. Please upload JPG or PNG only.'",
      "Usually, your photo isn't corrupted—it is just saved in a newer format that older upload forms don't recognize yet.",
    ],
    sections: [
      {
        heading: "The 3 Most Common Culprits Behind Upload Errors",
        paragraphs: [
          "Check the extension at the end of your filename before trying again:",
        ],
        table: {
          headers: ["File Extension", "Where It Came From", "Quick Fix"],
          rows: [
            [".heic / .heif", "iPhone or iPad camera", "Convert with HEIC to JPG Converter"],
            [".webp", "Saved from Chrome, Edge, or a website", "Convert with WebP to JPG / PNG"],
            [".png (too large)", "Screenshot or graphic export", "Convert with PNG to JPG Converter"],
          ],
        },
      },
      {
        heading: "Why Renaming the File Extension Doesn't Work",
        paragraphs: [
          "Changing photo.heic to photo.jpg in File Explorer only changes the label—not the actual image encoding inside the file. Modern upload validators inspect the file header bytes and immediately reject fake extensions.",
          "Always run the file through a real browser converter so the image is properly decoded and re-encoded into genuine JPG or PNG binary data.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which format is safest when a form says 'JPG or PNG'?",
        answer:
          "For photos, scans of IDs, and signatures on paper, JPG is safest because it stays small and passes strict file-size caps. Use PNG for clean digital logos or transparent signatures.",
      },
      {
        question: "Why does a portal say 'file is not a valid JPEG'?",
        answer:
          "Usually the file was originally a .webp or .heic image that got renamed to .jpg manually. Re-exporting it with our converter fixes the internal file header cleanly.",
      },
    ],
  },
  {
    slug: "lossy-vs-lossless-compression",
    href: "/guides/lossy-vs-lossless-compression",
    title: "Lossy vs. Lossless Image Compression: When Each Actually Matters",
    description:
      "Learn the real difference between lossy and lossless compression, how generation loss happens, and how to pick the right mode for every project.",
    category: "Compression",
    readTime: "6 min read",
    publishedDate: "2026-12-23",
    relatedToolSlugs: ["image-compressor", "jpg-to-png", "png-to-jpg"],
    intro: [
      "Every time you compress or convert an image, software has to make a fundamental choice: throw away subtle visual information to save maximum space (lossy), or keep every single pixel mathematically identical (lossless).",
      "Understanding that tradeoff stops you from accidentally ruining archival graphics or publishing bloated 10MB photos on your website.",
    ],
    sections: [
      {
        heading: "How Lossy Compression Works",
        paragraphs: [
          "Lossy formats like JPG and lossy WebP take advantage of human vision: our eyes notice brightness changes far more easily than tiny shifts in color saturation. By smoothing out nearly invisible color noise, lossy compression routinely cuts photo sizes by 60% to 85%.",
          "The catch is generation loss: every time you open a JPG, edit it, and re-save it as a JPG, another round of compression discards slightly more detail. Always keep an untouched original copy before repeatedly editing.",
        ],
      },
      {
        heading: "How Lossless Compression Works",
        paragraphs: [
          "Lossless formats like PNG and lossless WebP act more like a ZIP file for pixels. They reorganize repeated patterns mathematically so when the image opens, every pixel matches the original bit for bit.",
          "Use lossless compression for logos, brand assets, illustrations with flat colors, technical diagrams, and master images you plan to edit multiple times.",
        ],
      },
      {
        heading: "Quick Rule of Thumb",
        paragraphs: [
          "If the image came from a camera lens (real-world scene with millions of smooth gradients), use lossy JPG or WebP at 75%–85% quality. If the image was drawn on a computer (sharp edges, text, transparency), use lossless PNG or WebP.",
        ],
      },
    ],
    faqs: [
      {
        question: "If I convert a compressed JPG to PNG, do I get the lost quality back?",
        answer:
          "No. Converting JPG to PNG prevents any future generation loss during editing, but it cannot recover details that were already discarded when the JPG was originally saved.",
      },
      {
        question: "What quality slider number is visually 'near lossless'?",
        answer:
          "On most photos, 85%–92% quality looks indistinguishable from the uncompressed original to the naked eye while saving substantial storage space.",
      },
    ],
  },
  {
    slug: "crop-resize-passport-photo-us-eu-uk",
    href: "/guides/crop-resize-passport-photo-us-eu-uk",
    title: "US 2×2 in vs. EU/UK 35×45 mm Passport Photos: Exact Pixel & DPI Guide",
    description:
      "Get the exact dimensions, aspect ratios, and framing rules for US square passport photos and EU/UK rectangular biometric photos.",
    category: "Resizing",
    readTime: "5 min read",
    publishedDate: "2026-12-23",
    relatedToolSlugs: ["image-cropper", "image-resizer", "image-compressor"],
    intro: [
      "Passport photo requirements aren't universal worldwide. A US passport photo is a square (2×2 inches), while UK, EU, Schengen, Australian, and many other countries require a vertical rectangle (35×45 mm).",
      "Submitting the wrong aspect ratio is one of the fastest ways to delay an application. Here are the exact digital pixel dimensions at standard 300 DPI.",
    ],
    sections: [
      {
        heading: "Pixel Dimensions at 300 DPI",
        paragraphs: [
          "Print labs and government portals convert physical inches or millimeters into pixels using 300 DPI (dots per inch):",
        ],
        table: {
          headers: ["Region", "Physical Size", "Aspect Ratio", "Pixels at 300 DPI"],
          rows: [
            ["United States (Passport / Visa)", "2 × 2 inches", "1:1 (Square)", "600 × 600 px"],
            ["United Kingdom / EU / Schengen", "35 × 45 mm", "7:9 (Portrait)", "413 × 531 px"],
            ["Canada (Passport)", "50 × 70 mm", "5:7 (Portrait)", "591 × 827 px"],
            ["India (Online Visa)", "2 × 2 inches", "1:1 (Square)", "600 × 600 px"],
          ],
        },
      },
      {
        heading: "How to Prepare Your Photo Locally",
        paragraphs: [
          "Start with a well-lit photo taken straight-on against a plain off-white or light gray wall, with no harsh shadows or glasses glare. Then:",
        ],
        bullets: [
          "Use the Image Cropper to center your face and keep headroom evenly balanced above your hair.",
          "Open the Image Resizer and click the US Passport (600×600) or EU/UK Passport (413×531) preset.",
          "Export as JPG and, if your portal caps file size under 50KB or 240KB, adjust the slider in our Image Compressor.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does the EU passport photo look taller than the US version?",
        answer:
          "EU and UK biometric photos use a 35×45 mm vertical rectangle (aspect ratio ~0.78), whereas US passport photos are an exact 2×2 inch square (aspect ratio 1.0).",
      },
      {
        question: "Should I wear glasses or use filters?",
        answer:
          "Most official authorities ban glasses, beauty filters, and heavy retouching. Only crop, resize, and gently compress file size without altering facial features.",
      },
    ],
  },
  {
    slug: "why-browser-image-processing-is-safer",
    href: "/guides/why-browser-image-processing-is-safer",
    title:
      "Why Browser-Based Image Processing Is Safer Than Cloud Converters",
    description:
      "How HTML5 Canvas and client-side JavaScript process photos directly in your browser memory—so personal IDs, receipts, and family photos never touch a server.",
    category: "Privacy",
    readTime: "5 min read",
    publishedDate: "2026-12-23",
    relatedToolSlugs: [
      "image-compressor",
      "heic-to-jpg",
      "webp-to-jpg",
      "image-resizer",
    ],
    intro: [
      "When you use a traditional free online converter, clicking 'Upload' literally sends a copy of your file across the internet to someone else's computer. Even when a site promises to delete files after an hour, you have no way to verify what gets logged, cached, or backed up.",
      "Modern web browsers eliminated the need for remote servers for everyday image tasks. That is why SnapFileTools runs 100% client-side.",
    ],
    sections: [
      {
        heading: "Cloud Converter vs. Local Browser Tool",
        paragraphs: [
          "Compare what happens to your file under both architectures:",
        ],
        table: {
          headers: ["Step", "Traditional Cloud Site", "SnapFileTools (Browser)"],
          rows: [
            ["Where file travels", "Uploaded to remote server", "Stays in your device RAM"],
            ["Risk of server breach", "Possible if stored/logged", "Zero — nothing uploaded"],
            ["Processing speed", "Limited by upload bandwidth", "Instant local CPU speed"],
            ["Works for sensitive IDs", "Not recommended", "Safe & private by design"],
          ],
        },
      },
      {
        heading: "How HTML5 Canvas & Web Workers Make This Possible",
        paragraphs: [
          "When you drop an image into SnapFileTools, your browser reads it directly from disk using a local Blob URL. Our JavaScript code decodes the pixels onto an in-memory HTML5 <canvas> element (or a dedicated Web Worker thread for heavier compression and HEIC decoding), applies your chosen quality, dimensions, or crop coordinates, and generates a brand-new downloadable file directly inside your browser.",
          "You can even verify this yourself: open your browser's Developer Tools (Network tab), disconnect from Wi-Fi after loading any tool page, and convert an image. It still works immediately with zero network requests.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does SnapFileTools keep a copy of my converted image?",
        answer:
          "No. We don't even have a backend server that accepts image uploads. Closing or refreshing the browser tab immediately clears the temporary local preview from memory.",
      },
      {
        question: "Why is client-side conversion faster on large photos?",
        answer:
          "Uploading a 15MB PNG over mobile data can take 10–30 seconds before a server even starts converting it. Processing locally skips the upload and download round-trip entirely.",
      },
    ],
  },
  {
    slug: "best-free-online-image-compressors",
    href: "/guides/best-free-online-image-compressors",
    title:
      "5 Best Free Online Image Compressors Compared (Privacy, Limits & Features)",
    description:
      "An objective comparison of TinyPNG, Squoosh, Compressor.io, Optimizilla, and SnapFileTools—covering server vs. browser privacy, free limits, and best use cases.",
    category: "Comparisons",
    readTime: "7 min read",
    publishedDate: "2026-12-23",
    relatedToolSlugs: ["image-compressor", "png-to-jpg", "webp-to-jpg"],
    intro: [
      "Choosing a free online image compressor depends on more than just how small the output file gets. Some tools excel at automated bulk compression and developer APIs, while others prioritize zero-upload privacy for sensitive documents, receipts, and personal photos.",
      "Below is an honest, side-by-side comparison of five widely used image compression tools—highlighting where each well-known service genuinely excels and where a local browser-based tool like SnapFileTools fits best.",
    ],
    sections: [
      {
        heading: "At-a-Glance Feature Comparison",
        paragraphs: [
          "Compare processing privacy, free-tier upload limits, and ideal workflows across all five compressors:",
        ],
        table: {
          headers: ["Tool", "Processing", "Free Tier Notes", "Best For"],
          rows: [
            ["TinyPNG", "Server upload", "Up to 20 images (5MB each)", "Smart PNG/JPG ratio & API"],
            ["Squoosh", "Local browser (WASM)", "Single image at a time", "Advanced codec & slider control"],
            ["Compressor.io", "Server upload", "Lossy & lossless modes", "Before/after visual comparison"],
            ["Optimizilla", "Server upload", "Up to 20 images per batch", "Per-image quality sliders"],
            ["SnapFileTools", "Local browser (Canvas)", "No uploads, no sign-up", "Private everyday compression"],
          ],
        },
      },
      {
        heading: "1. TinyPNG — Best for Smart Lossy Ratios & Developer APIs",
        paragraphs: [
          "TinyPNG is widely regarded as the industry benchmark for smart lossy PNG and JPEG compression. Its server-side pipeline consistently produces small, clean files and offers WordPress plugins and automated API access for web developers.",
          "The tradeoff on the free web tier is a cap of 20 images at a time (5MB maximum per file) and the fact that files must be uploaded to TinyPNG's servers.",
        ],
        links: [{ label: "Visit TinyPNG (official site)", url: "https://tinypng.com/" }],
      },
      {
        heading: "2. Squoosh — Best for Granular Codec Control",
        paragraphs: [
          "Built by the Google Chrome team, Squoosh runs 100% locally in the browser using WebAssembly. Like SnapFileTools, it keeps your images private on your device and gives you a split-screen before/after slider with deep codec options (MozJPEG, WebP, AVIF, OxiPNG).",
          "Its main limitation for casual users is that it handles one image at a time and exposes technical controls that can feel overwhelming if you just want a fast compression preset.",
        ],
        links: [{ label: "Visit Squoosh (official site)", url: "https://squoosh.app/" }],
      },
      {
        heading: "3. Compressor.io — Best for Simple Lossy vs. Lossless Switching",
        paragraphs: [
          "Compressor.io offers a clean interface with both lossless and lossy compression modes and a convenient visual before/after slider. It works well for quick one-off web graphics, though files are processed on remote servers.",
        ],
        links: [{ label: "Visit Compressor.io (official site)", url: "https://compressor.io/" }],
      },
      {
        heading: "4. Optimizilla — Best for Batch Sliders",
        paragraphs: [
          "Optimizilla (ImageCompressor.com) stands out for letting you queue up to 20 images and fine-tune the compression quality slider individually for each file before downloading the batch as a ZIP archive.",
        ],
        links: [{ label: "Visit Optimizilla (official site)", url: "https://imagecompressor.com/" }],
      },
      {
        heading: "5. SnapFileTools — Best for Everyday Browser Privacy",
        paragraphs: [
          "SnapFileTools Image Compressor runs 100% locally in your browser using HTML5 Canvas and Web Workers—meaning zero server uploads, no daily upload caps, and no account required. It pairs a simple quality slider with max-dimension caps and instant JPG/PNG/WebP format switching.",
          "It is intentionally focused on quick, private single-image workflows rather than bulk ZIP queues or developer APIs.",
        ],
      },
      {
        heading: "Which Image Compressor Should You Pick?",
        paragraphs: [
          "There is no single tool for every job—match the tool to your priority:",
        ],
        bullets: [
          "Choose TinyPNG if you need automated API compression or WordPress integration.",
          "Choose Squoosh if you want deep WebAssembly codec tuning and split-screen inspection.",
          "Choose Optimizilla if you want to adjust individual sliders for up to 20 server-processed images at once.",
          "Choose SnapFileTools when you want instant, 100% private compression for passports, IDs, receipts, or personal photos with zero uploads.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which free image compressor is safest for IDs or sensitive documents?",
        answer:
          "Browser-based tools like SnapFileTools and Google's Squoosh are the safest choices because your images stay inside your device memory and are never uploaded to a remote server.",
      },
      {
        question: "Do free server-based compressors have file size limits?",
        answer:
          "Yes. Most server-based tools enforce free-tier caps—for example, TinyPNG's web tool limits free uploads to 20 images up to 5MB each—because remote processing costs server bandwidth.",
      },
    ],
  },
  {
    slug: "best-free-image-resizers-and-croppers",
    href: "/guides/best-free-image-resizers-and-croppers",
    title:
      "Best Free Online Image Resizers & Croppers for Social Media & Forms",
    description:
      "Compare Bulk Resize Photos, iLoveIMG, Simple Image Resizer, PicResize, and SnapFileTools to find the fastest, safest tool for resizing and cropping.",
    category: "Comparisons",
    readTime: "6 min read",
    publishedDate: "2026-12-23",
    relatedToolSlugs: ["image-resizer", "image-cropper", "image-compressor"],
    intro: [
      "Whether you are preparing an Instagram 4:5 post, a 1280×720 YouTube thumbnail, or a 600×600 passport photo for an online portal, resizing and cropping should take seconds—not require installing heavy desktop software.",
      "Here is how five popular free online image resizers and croppers compare in speed, privacy, and everyday convenience.",
    ],
    sections: [
      {
        heading: "Side-by-Side Comparison",
        paragraphs: [
          "Compare how each tool handles privacy, batch work, and preset convenience:",
        ],
        table: {
          headers: ["Tool", "Processing", "Standout Strength", "Best Use Case"],
          rows: [
            ["Bulk Resize Photos", "Local browser", "Resizes hundreds of files fast", "Large photo batches"],
            ["iLoveIMG", "Server upload", "Large all-in-one editing suite", "Multi-step cloud workflows"],
            ["Simple Image Resizer", "Server upload", "Minimal form-friendly UI", "Quick basic pixel resizes"],
            ["PicResize", "Server upload", "Classic crop, resize & effects", "Simple one-off edits"],
            ["SnapFileTools", "Local browser", "Social & passport presets + zero uploads", "Private IDs, thumbnails & crops"],
          ],
        },
      },
      {
        heading: "1. Bulk Resize Photos — Best for Massive Client-Side Batches",
        paragraphs: [
          "Bulk Resize Photos is a long-time favorite for photographers and store owners who need to resize hundreds of photos quickly. Like SnapFileTools, it processes files locally in your browser without sending them to a server.",
        ],
        links: [
          {
            label: "Visit Bulk Resize Photos (official site)",
            url: "https://bulkresizephotos.com/",
          },
        ],
      },
      {
        heading: "2. iLoveIMG — Best All-in-One Multi-Tool Suite",
        paragraphs: [
          "iLoveIMG is one of the highest-traffic image utility suites on the web, offering resizing, cropping, meme generation, watermarking, and conversion under one roof. It is very convenient for general multi-tool tasks, though files are uploaded to their servers and free plans include batch/size limits.",
        ],
        links: [{ label: "Visit iLoveIMG (official site)", url: "https://www.iloveimg.com/" }],
      },
      {
        heading: "3. Simple Image Resizer — Straightforward Classic Utility",
        paragraphs: [
          "Simple Image Resizer focuses purely on resizing photos by percentage or dimensions for online forms and social profiles with minimal visual clutter.",
        ],
        links: [
          {
            label: "Visit Simple Image Resizer (official site)",
            url: "https://www.simpleimageresizer.com/",
          },
        ],
      },
      {
        heading: "4. PicResize — Veteran Browser Crop & Resize Tool",
        paragraphs: [
          "PicResize is one of the oldest free web tools for cropping, resizing, rotating, and applying quick visual effects to images directly in a browser tab.",
        ],
        links: [{ label: "Visit PicResize (official site)", url: "https://picresize.com/" }],
      },
      {
        heading: "5. SnapFileTools — Built for Fast Presets & Sensitive Photos",
        paragraphs: [
          "SnapFileTools pairs a touch-friendly Image Cropper (Free, 1:1, 16:9, 4:5, 4:3, 9:16) with an Image Resizer featuring one-click presets for Instagram Square (1080×1080), Instagram Portrait (1080×1350), YouTube Thumbnails (1280×720), US Passports (600×600), and EU/UK Passports (413×531)—all 100% private in your browser.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I crop or resize first for a passport photo?",
        answer:
          "Crop first to match the required aspect ratio (1:1 for US 2×2 in, or portrait 35×45 mm for EU/UK), then resize to the exact pixel dimensions so your face is never stretched.",
      },
      {
        question: "Which tool is best if I have 200 event photos to resize?",
        answer:
          "Bulk Resize Photos is specifically designed for high-speed browser batch resizing. For single social posts, thumbnails, or private passport photos, SnapFileTools offers one-click presets with instant preview.",
      },
    ],
  },
  {
    slug: "best-free-heic-webp-converters",
    href: "/guides/best-free-heic-webp-converters",
    title: "Best Free HEIC & WebP to JPG Converters Compared (Cloud vs. Browser)",
    description:
      "Objective comparison of CloudConvert, Convertio, FreeConvert, Ezgif, and SnapFileTools for converting iPhone HEIC and WebP images to JPG or PNG.",
    category: "Comparisons",
    readTime: "7 min read",
    publishedDate: "2026-12-23",
    relatedToolSlugs: ["heic-to-jpg", "webp-to-jpg", "png-to-jpg", "jpg-to-png"],
    intro: [
      "Opening an iPhone .heic photo on Windows 11 or submitting a web-saved .webp file to a strict upload form usually requires a quick format conversion. Some converters focus on supporting hundreds of rare file types in the cloud, while browser-native tools trade format breadth for instant zero-upload privacy.",
      "Compare the five most useful free options below to pick the right converter for your exact file.",
    ],
    sections: [
      {
        heading: "Cloud vs. Browser Converter Comparison",
        paragraphs: [
          "Notice the clear split between versatile cloud engines and private browser-based utilities:",
        ],
        table: {
          headers: ["Tool", "Processing", "Notable Strengths", "Typical Free Tradeoff"],
          rows: [
            ["CloudConvert", "Server upload", "200+ formats (RAW, SVG, video)", "Daily conversion minutes cap"],
            ["Convertio", "Server upload", "Google Drive & Dropbox imports", "100MB max file size on free plan"],
            ["FreeConvert", "Server upload", "Up to 1GB files & codec options", "Upload/download wait time"],
            ["Ezgif", "Server upload", "Fast, lightweight GIF & WebP tools", "Server upload, basic UI"],
            ["SnapFileTools", "Local browser", "Zero uploads for HEIC, WebP, JPG, PNG", "Common image formats only"],
          ],
        },
      },
      {
        heading: "1. CloudConvert — Gold Standard for Rare Formats",
        paragraphs: [
          "If you need to convert RAW camera files, SVGs, PDFs, audio, or video in addition to images, CloudConvert is hard to beat. It supports over 200 formats with reliable conversion accuracy, though all files are processed on remote cloud servers under a daily free quota.",
        ],
        links: [{ label: "Visit CloudConvert (official site)", url: "https://cloudconvert.com/" }],
      },
      {
        heading: "2. Convertio — Great for Cloud Drive Imports",
        paragraphs: [
          "Convertio is hugely popular for HEIC-to-JPG and WebP conversions, especially if your files already live in Google Drive or Dropbox. Its free plan limits individual uploads to 100MB.",
        ],
        links: [{ label: "Visit Convertio (official site)", url: "https://convertio.co/" }],
      },
      {
        heading: "3. FreeConvert — Strong for Very Large Files",
        paragraphs: [
          "FreeConvert handles large files (up to 1GB on the free tier) and exposes advanced compression and codec settings for power users who need fine control over output parameters.",
        ],
        links: [{ label: "Visit FreeConvert (official site)", url: "https://www.freeconvert.com/" }],
      },
      {
        heading: "4. Ezgif — Cult-Favorite Minimalist WebP & GIF Utility",
        paragraphs: [
          "Ezgif keeps things fast and utilitarian with zero clutter. It is especially beloved for animated GIF editing, splitting frames, and quick WebP conversions.",
        ],
        links: [{ label: "Visit Ezgif (official site)", url: "https://ezgif.com/" }],
      },
      {
        heading: "5. SnapFileTools — Zero-Upload Privacy for Everyday Formats",
        paragraphs: [
          "For everyday image formats—iPhone HEIC/HEIF, WebP, JPG, and PNG—SnapFileTools processes everything directly in your browser using HTML5 Canvas and client-side decoding. There are no daily quotas, no account prompts, and no remote server storing copies of your personal photos.",
        ],
      },
      {
        heading: "Clear Rule for Choosing",
        paragraphs: [
          "Pick the right tool based on what you're converting:",
        ],
        bullets: [
          "Choose CloudConvert or Convertio if you need rare formats (RAW, SVG, video) or Google Drive/Dropbox imports.",
          "Choose FreeConvert if you are converting unusually large files with custom codec options.",
          "Choose Ezgif if you work heavily with animated GIFs.",
          "Choose SnapFileTools when converting everyday HEIC, WebP, PNG, or JPG photos privately in your browser with zero uploads.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why choose a browser converter over CloudConvert for iPhone photos?",
        answer:
          "CloudConvert is fantastic for rare formats like RAW or video, but for personal iPhone HEIC photos, a browser converter like SnapFileTools avoids uploading your private camera roll to a remote server.",
      },
      {
        question: "Does SnapFileTools limit how many WebP or HEIC files I can convert per day?",
        answer:
          "No. Because your own device handles the decoding and encoding, there are no daily conversion minute caps or paywalls.",
      },
    ],
  },
  {
    slug: "compress-passport-photo-jamb-nin-waec-nigeria",
    href: "/guides/compress-passport-photo-jamb-nin-waec-nigeria",
    title:
      "How to Compress Passport Photos for JAMB, NIN, WAEC & Nigerian Visa Portals (20KB–50KB)",
    description:
      "Practical guide to reducing photo and document KB size on Android phones or PC without installing apps—ideal for JAMB, WAEC, NIN slip, civil service, and visa uploads.",
    category: "Portals & Exams",
    readTime: "6 min read",
    publishedDate: "2026-12-23",
    relatedToolSlugs: ["image-compressor", "image-resizer", "image-cropper"],
    intro: [
      "Online portals across Nigeria and Africa—including JAMB registration, WAEC, NIN slip verification, civil service job applications, and visa forms—often reject phone photos because they exceed 20KB, 50KB, or 100KB. On a slower mobile data connection, uploading large 3MB–5MB photos to a cloud compressor wastes both data and time.",
      "Because SnapFileTools runs 100% inside your phone or PC browser, you can reduce photo KB size on Android without installing an app, save mobile data, and keep your ID photos completely private.",
    ],
    sections: [
      {
        heading: "Common Portal File-Size Requirements",
        paragraphs: [
          "Always verify the exact instructions on your application page before uploading, as requirements can change slightly between sessions:",
        ],
        table: {
          headers: ["Portal / Application", "Typical Format", "Typical Max Size"],
          rows: [
            ["JAMB / WAEC Registration", "JPG / JPEG", "15 KB – 50 KB"],
            ["NIN Slip & Identity Upload", "JPG / JPEG", "50 KB – 100 KB"],
            ["Civil Service / Job Application", "JPG (Photo & Signature)", "20 KB – 50 KB"],
            ["Nigerian / International Visa Portal", "JPG (Passport Photo)", "50 KB – 200 KB"],
          ],
        },
      },
      {
        heading: "How to Reduce Photo KB Size on Android Without an App",
        paragraphs: [
          "You don't need to install any heavy photo editor from the Play Store:",
        ],
        bullets: [
          "1. Open Chrome on your Android phone and go to snapfiletools.online/compress-image-to-50kb (or 20kb / 100kb depending on your form).",
          "2. Tap Choose Image and select the passport photo or scanned document from your Gallery.",
          "3. Wait 1 second—everything processes locally on your phone with zero upload data used.",
          "4. Confirm the output KB size badge sits below the portal limit and tap Download Compressed Image.",
        ],
      },
      {
        heading: "Tips for Scanned Documents & Signatures",
        paragraphs: [
          "For signatures targeting 20KB, sign with a dark blue or black pen on plain white paper, take the photo in bright daylight, and crop out empty edges in our Image Cropper before compressing. For certificates and NIN slips targeting 100KB, keep Max Dimension at 1280 px in JPG format so printed numbers stay sharp.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does compressing photos here waste mobile data on slow connections?",
        answer:
          "No. Unlike cloud websites that force you to upload a 4MB photo and download the result, SnapFileTools processes the file directly on your device—once the page loads, compression uses zero upload data.",
      },
      {
        question: "Is it safe to compress NIN slips and passport photos online?",
        answer:
          "Yes on SnapFileTools, because your documents never leave your phone or computer. We have no upload server storing copies of your ID.",
      },
    ],
  },
  {
    slug: "convert-png-to-jpg-without-black-background",
    href: "/guides/convert-png-to-jpg-without-black-background",
    title:
      "How to Convert PNG to JPG Without a Black Background (Clean White Fill)",
    description:
      "Why transparent PNG logos, signatures, and stickers turn black when saved as JPG—and how to convert them cleanly onto white or any custom color in your browser.",
    category: "Troubleshooting",
    readTime: "4 min read",
    publishedDate: "2026-12-23",
    relatedToolSlugs: ["png-to-jpg", "webp-to-jpg", "image-compressor"],
    intro: [
      "If you have ever converted a transparent PNG logo, signature, or cutout to JPG and ended up with an ugly solid black background, you ran into a classic format limitation: JPG does not support transparency (the alpha channel).",
      "When basic converters strip transparency without painting a background color first, empty pixels default to pure black (#000000). The fix takes two seconds inside our PNG to JPG Converter.",
    ],
    sections: [
      {
        heading: "Why Transparent Pixels Turn Black",
        paragraphs: [
          "In digital color memory, a completely transparent pixel is stored as RGBA(0, 0, 0, 0)—zero red, zero green, zero blue, and zero opacity. When a naive converter drops the opacity (alpha) channel to create a JPG, what remains is RGB(0, 0, 0): solid black.",
        ],
      },
      {
        heading: "How to Get a Clean White (or Custom) Background",
        paragraphs: [
          "Our PNG to JPG Converter and WebP to JPG / PNG Converter both paint a solid canvas background behind your image before exporting to JPG:",
        ],
        bullets: [
          "1. Open the PNG to JPG Converter on snapfiletools.online.",
          "2. Drop your transparent .png file into the upload box.",
          "3. Use the Transparency Fill color picker—it defaults to clean white (#FFFFFF), or choose any brand color to match your website.",
          "4. Adjust JPG Quality (85%–90% is crisp and compact) and click Download JPG.",
        ],
      },
    ],
    faqs: [
      {
        question: "What if I actually want to KEEP the transparent background?",
        answer:
          "Keep the file as PNG (or WebP). JPG cannot store transparency under any circumstances—only PNG and WebP preserve transparent backgrounds.",
      },
      {
        question: "Does the same black-background issue happen with transparent WebP files?",
        answer:
          "Yes. Use our WebP to JPG / PNG Converter and either select PNG to preserve transparency or pick a clean Transparency Fill color when exporting to JPG.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
