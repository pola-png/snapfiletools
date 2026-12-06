"use client";

import { useEffect, useRef, useState } from "react";
import { Crop, Download, RefreshCw } from "lucide-react";
import { DropZone } from "@/components/DropZone";
import { canvasToBlob, loadImageFromFile } from "@/lib/canvas";
import { downloadBlob, formatBytes, stripExtension } from "@/lib/tools";

interface AspectOption {
  label: string;
  ratio: number | null; // width / height, null = free
}

const ASPECT_OPTIONS: AspectOption[] = [
  { label: "Free", ratio: null },
  { label: "1:1 (Square)", ratio: 1 },
  { label: "16:9 (Widescreen)", ratio: 16 / 9 },
  { label: "4:5 (Instagram)", ratio: 4 / 5 },
  { label: "4:3 (Classic)", ratio: 4 / 3 },
  { label: "9:16 (Story)", ratio: 9 / 16 },
];

interface CropRect {
  x: number; // 0..1 normalized
  y: number; // 0..1 normalized
  w: number; // 0..1 normalized
  h: number; // 0..1 normalized
}

export function ImageCropperTool() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState<string>("");
  const [natSize, setNatSize] = useState<{ w: number; h: number }>({
    w: 0,
    h: 0,
  });
  const [aspectRatio, setAspectRatio] = useState<number | null>(1);
  const [crop, setCrop] = useState<CropRect>({ x: 0.1, y: 0.1, w: 0.8, h: 0.8 });
  const [outputMime, setOutputMime] = useState<
    "image/jpeg" | "image/png" | "image/webp"
  >("image/jpeg");

  const [croppedBlob, setCroppedBlob] = useState<Blob | null>(null);
  const [croppedPreview, setCroppedPreview] = useState<string>("");
  const [error, setError] = useState<string>("");

  const containerRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    type: "move" | "se";
    startX: number;
    startY: number;
    startCrop: CropRect;
  } | null>(null);

  useEffect(() => {
    return () => {
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    };
  }, [sourceUrl]);

  useEffect(() => {
    return () => {
      if (croppedPreview) URL.revokeObjectURL(croppedPreview);
    };
  }, [croppedPreview]);

  const fitCropToAspect = (
    ratio: number | null,
    imgW: number,
    imgH: number
  ): CropRect => {
    if (!ratio || imgW === 0 || imgH === 0) {
      return { x: 0.1, y: 0.1, w: 0.8, h: 0.8 };
    }
    const imgRatio = imgW / imgH;
    let w = 0.8;
    let h = (w * imgRatio) / ratio;
    if (h > 0.8) {
      h = 0.8;
      w = (h * ratio) / imgRatio;
    }
    return {
      x: (1 - w) / 2,
      y: (1 - h) / 2,
      w,
      h,
    };
  };

  const handleFileSelect = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid JPG, PNG, or WebP image.");
      return;
    }
    setError("");
    try {
      const { image, objectUrl } = await loadImageFromFile(file);
      const w = image.naturalWidth;
      const h = image.naturalHeight;
      setSourceFile(file);
      setSourceUrl(objectUrl);
      setNatSize({ w, h });
      setCroppedBlob(null);
      setCroppedPreview("");
      setCrop(fitCropToAspect(aspectRatio, w, h));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load image.");
    }
  };

  const handlePointerDown = (
    e: React.PointerEvent,
    type: "move" | "se"
  ) => {
    e.preventDefault();
    e.stopPropagation();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    dragStateRef.current = {
      type,
      startX: e.clientX,
      startY: e.clientY,
      startCrop: { ...crop },
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const drag = dragStateRef.current;
    const el = containerRef.current;
    if (!drag || !el) return;

    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - drag.startX) / rect.width;
    const dy = (e.clientY - drag.startY) / rect.height;

    if (drag.type === "move") {
      const x = Math.min(
        Math.max(0, drag.startCrop.x + dx),
        1 - drag.startCrop.w
      );
      const y = Math.min(
        Math.max(0, drag.startCrop.y + dy),
        1 - drag.startCrop.h
      );
      setCrop({ ...drag.startCrop, x, y });
    } else {
      let w = Math.min(
        Math.max(0.08, drag.startCrop.w + dx),
        1 - drag.startCrop.x
      );
      let h = Math.min(
        Math.max(0.08, drag.startCrop.h + dy),
        1 - drag.startCrop.y
      );

      if (aspectRatio && natSize.w > 0 && natSize.h > 0) {
        const imgRatio = natSize.w / natSize.h;
        h = (w * imgRatio) / aspectRatio;
        if (drag.startCrop.y + h > 1) {
          h = 1 - drag.startCrop.y;
          w = (h * aspectRatio) / imgRatio;
        }
      }
      setCrop({ ...drag.startCrop, w, h });
    }
  };

  const handlePointerUp = () => {
    dragStateRef.current = null;
  };

  const handleApplyCrop = async () => {
    if (!sourceFile) return;
    setError("");
    try {
      const { image, objectUrl } = await loadImageFromFile(sourceFile);
      try {
        const sx = Math.round(crop.x * image.naturalWidth);
        const sy = Math.round(crop.y * image.naturalHeight);
        const sw = Math.max(1, Math.round(crop.w * image.naturalWidth));
        const sh = Math.max(1, Math.round(crop.h * image.naturalHeight));

        const canvas = document.createElement("canvas");
        canvas.width = sw;
        canvas.height = sh;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas context unavailable.");

        if (outputMime === "image/jpeg") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, sw, sh);
        }
        ctx.drawImage(image, sx, sy, sw, sh, 0, 0, sw, sh);

        const blob = await canvasToBlob(canvas, outputMime, 0.92);
        const url = URL.createObjectURL(blob);
        setCroppedBlob(blob);
        setCroppedPreview(url);
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to crop image.");
    }
  };

  const handleDownload = () => {
    if (!croppedBlob || !sourceFile) return;
    const ext =
      outputMime === "image/png"
        ? "png"
        : outputMime === "image/webp"
        ? "webp"
        : "jpg";
    downloadBlob(croppedBlob, `${stripExtension(sourceFile.name)}-cropped.${ext}`);
  };

  const cropPxW = Math.round(crop.w * natSize.w);
  const cropPxH = Math.round(crop.h * natSize.h);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {!sourceFile ? (
        <DropZone
          accept="image/jpeg,image/png,image/webp"
          label="Drop an image here to crop"
          hint="Interactive 1:1, 16:9, 4:5, and freeform cropping"
          onFileSelect={handleFileSelect}
        />
      ) : (
        <div className="space-y-5">
          {/* Aspect Ratio Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="flex flex-wrap gap-1.5">
              {ASPECT_OPTIONS.map((opt) => {
                const active = aspectRatio === opt.ratio;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => {
                      setAspectRatio(opt.ratio);
                      setCrop(fitCropToAspect(opt.ratio, natSize.w, natSize.h));
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "bg-blue-600 text-white"
                        : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-slate-600">
                {cropPxW} × {cropPxH} px
              </span>
              <select
                aria-label="Output format"
                value={outputMime}
                onChange={(e) =>
                  setOutputMime(
                    e.target.value as "image/jpeg" | "image/png" | "image/webp"
                  )
                }
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium"
              >
                <option value="image/jpeg">JPG</option>
                <option value="image/png">PNG</option>
                <option value="image/webp">WebP</option>
              </select>
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {/* Interactive Crop Canvas */}
          <div className="flex justify-center rounded-xl border border-slate-200 bg-slate-900/95 p-4">
            <div
              ref={containerRef}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative inline-block select-none touch-none overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={sourceUrl}
                alt="Crop workspace"
                draggable={false}
                className="max-h-[55vh] sm:max-h-[420px] max-w-full block opacity-55"
              />

              {/* Highlighted Crop Box */}
              <div
                onPointerDown={(e) => handlePointerDown(e, "move")}
                style={{
                  left: `${crop.x * 100}%`,
                  top: `${crop.y * 100}%`,
                  width: `${crop.w * 100}%`,
                  height: `${crop.h * 100}%`,
                }}
                className="absolute cursor-move border-2 border-white shadow-[0_0_0_9999px_rgba(15,23,42,0.45)]"
              >
                {/* Resize Handle (bottom-right) */}
                <div
                  onPointerDown={(e) => handlePointerDown(e, "se")}
                  aria-label="Resize crop box"
                  className="absolute -bottom-3 -right-3 flex h-7 w-7 cursor-nwse-resize items-center justify-center rounded-full border-2 border-blue-600 bg-white shadow sm:-bottom-2.5 sm:-right-2.5 sm:h-5 sm:w-5"
                >
                  <span className="h-2 w-2 rounded-full bg-blue-600 sm:h-1.5 sm:w-1.5" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => {
                setSourceFile(null);
                setCroppedBlob(null);
                setError("");
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 sm:w-auto"
            >
              <RefreshCw className="h-4 w-4" />
              Choose Another Image
            </button>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={handleApplyCrop}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 sm:w-auto"
              >
                <Crop className="h-4 w-4" />
                Preview Crop
              </button>

              {croppedBlob && (
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700 sm:w-auto"
                >
                  <Download className="h-4 w-4" />
                  Download ({formatBytes(croppedBlob.size)})
                </button>
              )}
            </div>
          </div>

          {croppedPreview && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Cropped Result Preview
              </p>
              <div className="flex max-h-64 items-center justify-center overflow-hidden rounded-lg bg-white p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={croppedPreview}
                  alt="Cropped output preview"
                  className="max-h-60 max-w-full object-contain"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
