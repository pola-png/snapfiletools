"use client";

import { useEffect, useState } from "react";
import imageCompression from "browser-image-compression";
import { Download, RefreshCw, Sliders } from "lucide-react";
import { DropZone } from "@/components/DropZone";
import { downloadBlob, formatBytes, stripExtension } from "@/lib/tools";

type OutputFormat = "original" | "image/jpeg" | "image/webp" | "image/png";

interface ImageCompressorToolProps {
  defaultTargetKb?: number;
}

export function ImageCompressorTool({
  defaultTargetKb = 0,
}: ImageCompressorToolProps = {}) {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourcePreview, setSourcePreview] = useState<string>("");
  const [quality, setQuality] = useState<number>(defaultTargetKb > 0 ? 75 : 80);
  const [maxDimension, setMaxDimension] = useState<number>(
    defaultTargetKb > 0 && defaultTargetKb <= 50
      ? 600
      : defaultTargetKb > 0
      ? 1280
      : 0
  );
  const [targetKb, setTargetKb] = useState<number>(defaultTargetKb);
  const [outputFormat, setOutputFormat] = useState<OutputFormat>(
    defaultTargetKb > 0 ? "image/jpeg" : "original"
  );

  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);
  const [compressedPreview, setCompressedPreview] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    return () => {
      if (sourcePreview) URL.revokeObjectURL(sourcePreview);
    };
  }, [sourcePreview]);

  useEffect(() => {
    return () => {
      if (compressedPreview) URL.revokeObjectURL(compressedPreview);
    };
  }, [compressedPreview]);

  const runCompression = async (
    file: File,
    q: number,
    maxDim: number,
    fmt: OutputFormat,
    kbLimit: number
  ) => {
    setIsProcessing(true);
    setError("");
    try {
      const targetType =
        fmt === "original" ? file.type || "image/jpeg" : fmt;

      const compressed = await imageCompression(file, {
        initialQuality: q / 100,
        maxSizeMB: kbLimit > 0 ? kbLimit / 1024 : undefined,
        maxWidthOrHeight: maxDim > 0 ? maxDim : undefined,
        useWebWorker: true,
        fileType: targetType,
        alwaysKeepResolution: maxDim === 0 && kbLimit === 0,
      });

      const url = URL.createObjectURL(compressed);
      setCompressedBlob(compressed);
      setCompressedPreview(url);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to compress image. Please try another file."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid JPG, PNG, or WebP image file.");
      return;
    }
    const url = URL.createObjectURL(file);
    setSourceFile(file);
    setSourcePreview(url);
    runCompression(file, quality, maxDimension, outputFormat, targetKb);
  };

  const handleDownload = () => {
    if (!compressedBlob || !sourceFile) return;
    const mime = compressedBlob.type || "image/jpeg";
    const ext =
      mime === "image/png" ? "png" : mime === "image/webp" ? "webp" : "jpg";
    downloadBlob(
      compressedBlob,
      `${stripExtension(sourceFile.name)}-compressed.${ext}`
    );
  };

  const savingsPct =
    sourceFile && compressedBlob
      ? Math.round(((sourceFile.size - compressedBlob.size) / sourceFile.size) * 100)
      : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {!sourceFile ? (
        <DropZone
          accept="image/jpeg,image/png,image/webp"
          label="Drop a JPG, PNG, or WebP image here"
          hint="Supports up to 50 MB · Instant local compression"
          onFileSelect={handleFileSelect}
        />
      ) : (
        <div className="space-y-6">
          {/* Controls */}
          <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label
                htmlFor="target-kb-select"
                className="block text-sm font-medium text-slate-800"
              >
                Target Max Size
              </label>
              <select
                id="target-kb-select"
                value={targetKb}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setTargetKb(next);
                  runCompression(sourceFile, quality, maxDimension, outputFormat, next);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                <option value={0}>Manual Quality Only</option>
                <option value={20}>Under 20 KB</option>
                <option value={50}>Under 50 KB</option>
                <option value={100}>Under 100 KB</option>
                <option value={200}>Under 200 KB</option>
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm font-medium text-slate-800">
                <label htmlFor="quality-slider" className="flex items-center gap-1.5">
                  <Sliders className="h-4 w-4 text-blue-600" />
                  Quality
                </label>
                <span className="font-mono text-blue-700">{quality}%</span>
              </div>
              <input
                id="quality-slider"
                type="range"
                min={10}
                max={95}
                step={5}
                value={quality}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setQuality(next);
                  runCompression(sourceFile, next, maxDimension, outputFormat, targetKb);
                }}
                className="mt-2 w-full accent-blue-600"
              />
            </div>

            <div>
              <label
                htmlFor="max-dim-select"
                className="block text-sm font-medium text-slate-800"
              >
                Max Dimension
              </label>
              <select
                id="max-dim-select"
                value={maxDimension}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setMaxDimension(next);
                  runCompression(sourceFile, quality, next, outputFormat, targetKb);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                <option value={0}>Keep Original Size</option>
                <option value={1920}>Max 1920 px (Full HD)</option>
                <option value={1280}>Max 1280 px (Web)</option>
                <option value={800}>Max 800 px (Email)</option>
                <option value={600}>Max 600 px (Passport / ID)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="format-select"
                className="block text-sm font-medium text-slate-800"
              >
                Output Format
              </label>
              <select
                id="format-select"
                value={outputFormat}
                onChange={(e) => {
                  const next = e.target.value as OutputFormat;
                  setOutputFormat(next);
                  runCompression(sourceFile, quality, maxDimension, next, targetKb);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                <option value="original">Keep Original Format</option>
                <option value="image/jpeg">JPG (Smallest for photos)</option>
                <option value="image/webp">WebP (Modern web)</option>
                <option value="image/png">PNG (Lossless)</option>
              </select>
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {/* Before / After Preview */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-3">
              <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-600">
                <span>Original</span>
                <span className="font-mono">{formatBytes(sourceFile.size)}</span>
              </div>
              <div className="flex h-64 items-center justify-center overflow-hidden rounded-lg bg-slate-100">
                {sourcePreview && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={sourcePreview}
                    alt="Original upload preview"
                    className="max-h-full max-w-full object-contain"
                  />
                )}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-3">
              <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-600">
                <span>Compressed</span>
                <div className="flex items-center gap-2">
                  {compressedBlob && (
                    <>
                      <span className="font-mono text-slate-900">
                        {formatBytes(compressedBlob.size)}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          savingsPct > 0
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {savingsPct > 0 ? `-${savingsPct}%` : "0%"}
                      </span>
                    </>
                  )}
                </div>
              </div>
              <div className="flex h-64 items-center justify-center overflow-hidden rounded-lg bg-slate-100">
                {isProcessing ? (
                  <span className="text-sm font-medium text-slate-500">
                    Compressing locally...
                  </span>
                ) : (
                  compressedPreview && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={compressedPreview}
                      alt="Compressed output preview"
                      className="max-h-full max-w-full object-contain"
                    />
                  )
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => {
                setSourceFile(null);
                setCompressedBlob(null);
                setError("");
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 sm:w-auto"
            >
              <RefreshCw className="h-4 w-4" />
              Compress Another Image
            </button>

            <button
              type="button"
              disabled={!compressedBlob || isProcessing}
              onClick={handleDownload}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700 disabled:opacity-50 sm:w-auto"
            >
              <Download className="h-4 w-4" />
              Download Compressed Image
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
