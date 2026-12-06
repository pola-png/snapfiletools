"use client";

import { useEffect, useState } from "react";
import { Download, Lock, RefreshCw, Unlock } from "lucide-react";
import { DropZone } from "@/components/DropZone";
import { convertImageFile, loadImageFromFile } from "@/lib/canvas";
import { downloadBlob, formatBytes, stripExtension } from "@/lib/tools";

interface ResizePreset {
  label: string;
  width: number;
  height: number;
}

const PRESETS: ResizePreset[] = [
  { label: "Instagram Square (1080×1080)", width: 1080, height: 1080 },
  { label: "Instagram Portrait (1080×1350)", width: 1080, height: 1350 },
  { label: "YouTube Thumbnail (1280×720)", width: 1280, height: 720 },
  { label: "US Passport 2×2 in (600×600)", width: 600, height: 600 },
  { label: "EU/UK Passport (413×531)", width: 413, height: 531 },
];

export function ImageResizerTool() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [origDims, setOrigDims] = useState<{ w: number; h: number }>({
    w: 0,
    h: 0,
  });
  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [lockAspect, setLockAspect] = useState<boolean>(true);
  const [percentage, setPercentage] = useState<number>(100);
  const [outputMime, setOutputMime] = useState<
    "image/jpeg" | "image/png" | "image/webp"
  >("image/jpeg");

  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const applyResize = async (
    file: File,
    w: number,
    h: number,
    mime: "image/jpeg" | "image/png" | "image/webp"
  ) => {
    if (w < 1 || h < 1) return;
    setIsProcessing(true);
    setError("");
    try {
      const res = await convertImageFile(file, mime, {
        width: Math.round(w),
        height: Math.round(h),
        quality: 0.92,
      });
      setResultBlob(res.blob);
      setPreviewUrl(res.previewUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Resize failed.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileSelect = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }
    setError("");
    try {
      const { image, objectUrl } = await loadImageFromFile(file);
      const w = image.naturalWidth;
      const h = image.naturalHeight;
      URL.revokeObjectURL(objectUrl);

      const defaultMime =
        file.type === "image/png"
          ? "image/png"
          : file.type === "image/webp"
          ? "image/webp"
          : "image/jpeg";

      setSourceFile(file);
      setOrigDims({ w, h });
      setWidth(w);
      setHeight(h);
      setPercentage(100);
      setOutputMime(defaultMime);
      applyResize(file, w, h, defaultMime);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load image.");
    }
  };

  const handleWidthChange = (nextW: number) => {
    setWidth(nextW);
    if (lockAspect && origDims.w > 0 && nextW > 0) {
      const nextH = Math.max(1, Math.round((nextW * origDims.h) / origDims.w));
      setHeight(nextH);
    }
  };

  const handleHeightChange = (nextH: number) => {
    setHeight(nextH);
    if (lockAspect && origDims.h > 0 && nextH > 0) {
      const nextW = Math.max(1, Math.round((nextH * origDims.w) / origDims.h));
      setWidth(nextW);
    }
  };

  const handlePercentChange = (pct: number) => {
    setPercentage(pct);
    if (!sourceFile || origDims.w === 0) return;
    const nextW = Math.max(1, Math.round((origDims.w * pct) / 100));
    const nextH = Math.max(1, Math.round((origDims.h * pct) / 100));
    setWidth(nextW);
    setHeight(nextH);
    applyResize(sourceFile, nextW, nextH, outputMime);
  };

  const handlePreset = (preset: ResizePreset) => {
    if (!sourceFile) return;
    setLockAspect(false);
    setWidth(preset.width);
    setHeight(preset.height);
    applyResize(sourceFile, preset.width, preset.height, outputMime);
  };

  const handleDownload = () => {
    if (!resultBlob || !sourceFile) return;
    const ext =
      outputMime === "image/png"
        ? "png"
        : outputMime === "image/webp"
        ? "webp"
        : "jpg";
    downloadBlob(
      resultBlob,
      `${stripExtension(sourceFile.name)}-${width}x${height}.${ext}`
    );
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {!sourceFile ? (
        <DropZone
          accept="image/jpeg,image/png,image/webp"
          label="Drop an image here to resize"
          hint="Resize by exact pixels, percentage, or social/passport presets"
          onFileSelect={handleFileSelect}
        />
      ) : (
        <div className="space-y-6">
          {/* Presets */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Quick Presets
            </p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handlePreset(preset)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-4">
            <div>
              <label
                htmlFor="resize-width"
                className="block text-xs font-medium text-slate-700"
              >
                Width (px)
              </label>
              <input
                id="resize-width"
                type="number"
                min={1}
                max={10000}
                value={width || ""}
                onChange={(e) => handleWidthChange(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono"
              />
            </div>

            <div>
              <label
                htmlFor="resize-height"
                className="block text-xs font-medium text-slate-700"
              >
                Height (px)
              </label>
              <div className="mt-1 flex items-center gap-2">
                <input
                  id="resize-height"
                  type="number"
                  min={1}
                  max={10000}
                  value={height || ""}
                  onChange={(e) => handleHeightChange(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono"
                />
                <button
                  type="button"
                  onClick={() => setLockAspect((p) => !p)}
                  title={lockAspect ? "Aspect ratio locked" : "Aspect ratio unlocked"}
                  className={`rounded-lg border p-2 ${
                    lockAspect
                      ? "border-blue-300 bg-blue-50 text-blue-700"
                      : "border-slate-300 bg-white text-slate-500"
                  }`}
                >
                  {lockAspect ? (
                    <Lock className="h-4 w-4" />
                  ) : (
                    <Unlock className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                <label htmlFor="resize-pct">Scale %</label>
                <span className="font-mono text-blue-700">{percentage}%</span>
              </div>
              <input
                id="resize-pct"
                type="range"
                min={10}
                max={200}
                step={5}
                value={percentage}
                onChange={(e) => handlePercentChange(Number(e.target.value))}
                className="mt-3 w-full accent-blue-600"
              />
            </div>

            <div className="flex flex-col justify-between gap-2">
              <div>
                <label
                  htmlFor="resize-fmt"
                  className="block text-xs font-medium text-slate-700"
                >
                  Format
                </label>
                <select
                  id="resize-fmt"
                  value={outputMime}
                  onChange={(e) => {
                    const next = e.target.value as
                      | "image/jpeg"
                      | "image/png"
                      | "image/webp";
                    setOutputMime(next);
                    applyResize(sourceFile, width, height, next);
                  }}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
                >
                  <option value="image/jpeg">JPG</option>
                  <option value="image/png">PNG</option>
                  <option value="image/webp">WebP</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => applyResize(sourceFile, width, height, outputMime)}
              className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800 sm:w-auto"
            >
              Apply Dimensions ({width} × {height})
            </button>
          </div>

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="rounded-xl border border-slate-200 p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span>
                Original: {origDims.w} × {origDims.h} px
              </span>
              <span className="font-mono font-medium text-slate-900">
                Resized: {width} × {height} px
                {resultBlob ? ` · ${formatBytes(resultBlob.size)}` : ""}
              </span>
            </div>
            <div className="flex h-56 items-center justify-center overflow-hidden rounded-lg bg-slate-100 sm:h-72">
              {isProcessing ? (
                <span className="text-sm text-slate-500">Resizing...</span>
              ) : (
                previewUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={previewUrl}
                    alt="Resized image preview"
                    className="max-h-full max-w-full object-contain"
                  />
                )
              )}
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => {
                setSourceFile(null);
                setResultBlob(null);
                setError("");
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 sm:w-auto"
            >
              <RefreshCw className="h-4 w-4" />
              Resize Another Image
            </button>

            <button
              type="button"
              disabled={!resultBlob || isProcessing}
              onClick={handleDownload}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700 disabled:opacity-50 sm:w-auto"
            >
              <Download className="h-4 w-4" />
              Download Resized Image
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
