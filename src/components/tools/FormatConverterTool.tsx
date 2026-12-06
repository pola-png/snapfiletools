"use client";

import { useEffect, useState } from "react";
import { Download, RefreshCw } from "lucide-react";
import { DropZone } from "@/components/DropZone";
import { convertImageFile } from "@/lib/canvas";
import { downloadBlob, formatBytes, stripExtension } from "@/lib/tools";

type ConverterMode = "webp-to-any" | "jpg-to-png" | "png-to-jpg";

interface FormatConverterToolProps {
  mode: ConverterMode;
}

const MODE_CONFIG: Record<
  ConverterMode,
  {
    accept: string;
    label: string;
    hint: string;
    defaultOutput: "image/jpeg" | "image/png";
    allowFormatSwitch: boolean;
  }
> = {
  "webp-to-any": {
    accept: "image/webp,.webp",
    label: "Drop a WebP image here",
    hint: "Converts .webp to standard JPG or PNG in your browser",
    defaultOutput: "image/jpeg",
    allowFormatSwitch: true,
  },
  "jpg-to-png": {
    accept: "image/jpeg,.jpg,.jpeg",
    label: "Drop a JPG / JPEG image here",
    hint: "Converts JPG photos into lossless PNG files",
    defaultOutput: "image/png",
    allowFormatSwitch: false,
  },
  "png-to-jpg": {
    accept: "image/png,.png",
    label: "Drop a PNG image here",
    hint: "Converts PNG images into lightweight JPG files",
    defaultOutput: "image/jpeg",
    allowFormatSwitch: false,
  },
};

export function FormatConverterTool({ mode }: FormatConverterToolProps) {
  const cfg = MODE_CONFIG[mode];
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [outputMime, setOutputMime] = useState<"image/jpeg" | "image/png">(
    cfg.defaultOutput
  );
  const [quality, setQuality] = useState<number>(90);
  const [bgColor, setBgColor] = useState<string>("#ffffff");

  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [dimensions, setDimensions] = useState<{ w: number; h: number } | null>(
    null
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const runConversion = async (
    file: File,
    mime: "image/jpeg" | "image/png",
    q: number,
    bg: string
  ) => {
    setIsProcessing(true);
    setError("");
    try {
      const res = await convertImageFile(file, mime, {
        quality: mime === "image/jpeg" ? q / 100 : undefined,
        backgroundColor: bg,
      });
      setResultBlob(res.blob);
      setPreviewUrl(res.previewUrl);
      setDimensions({ w: res.width, h: res.height });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to convert this image."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileSelect = (file: File) => {
    setSourceFile(file);
    runConversion(file, outputMime, quality, bgColor);
  };

  const handleDownload = () => {
    if (!resultBlob || !sourceFile) return;
    const ext = outputMime === "image/png" ? "png" : "jpg";
    downloadBlob(resultBlob, `${stripExtension(sourceFile.name)}.${ext}`);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {!sourceFile ? (
        <DropZone
          accept={cfg.accept}
          label={cfg.label}
          hint={cfg.hint}
          onFileSelect={handleFileSelect}
        />
      ) : (
        <div className="space-y-6">
          <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3">
            {cfg.allowFormatSwitch && (
              <div>
                <label
                  htmlFor="conv-format"
                  className="block text-sm font-medium text-slate-800"
                >
                  Output Format
                </label>
                <select
                  id="conv-format"
                  value={outputMime}
                  onChange={(e) => {
                    const next = e.target.value as "image/jpeg" | "image/png";
                    setOutputMime(next);
                    runConversion(sourceFile, next, quality, bgColor);
                  }}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                >
                  <option value="image/jpeg">JPG (.jpg)</option>
                  <option value="image/png">PNG (.png)</option>
                </select>
              </div>
            )}

            {outputMime === "image/jpeg" && (
              <>
                <div>
                  <div className="flex items-center justify-between text-sm font-medium text-slate-800">
                    <label htmlFor="conv-quality">JPG Quality</label>
                    <span className="font-mono text-blue-700">{quality}%</span>
                  </div>
                  <input
                    id="conv-quality"
                    type="range"
                    min={50}
                    max={100}
                    step={5}
                    value={quality}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      setQuality(next);
                      runConversion(sourceFile, outputMime, next, bgColor);
                    }}
                    className="mt-2 w-full accent-blue-600"
                  />
                </div>

                <div>
                  <label
                    htmlFor="conv-bg"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Transparency Fill
                  </label>
                  <div className="mt-1.5 flex items-center gap-2">
                    <input
                      id="conv-bg"
                      type="color"
                      value={bgColor}
                      onChange={(e) => {
                        const next = e.target.value;
                        setBgColor(next);
                        runConversion(sourceFile, outputMime, quality, next);
                      }}
                      className="h-9 w-12 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
                    />
                    <span className="font-mono text-xs text-slate-600">
                      {bgColor.toUpperCase()}
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="rounded-xl border border-slate-200 p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span className="font-medium text-slate-800">
                {sourceFile.name} ({formatBytes(sourceFile.size)})
              </span>
              <span className="font-mono">
                {dimensions ? `${dimensions.w} × ${dimensions.h} px` : ""}
                {resultBlob ? ` · Output: ${formatBytes(resultBlob.size)}` : ""}
              </span>
            </div>

            <div className="flex h-56 items-center justify-center overflow-hidden rounded-lg bg-slate-100 sm:h-72">
              {isProcessing ? (
                <span className="text-sm font-medium text-slate-500">
                  Converting in browser...
                </span>
              ) : (
                previewUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={previewUrl}
                    alt="Converted image preview"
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
              Convert Another File
            </button>

            <button
              type="button"
              disabled={!resultBlob || isProcessing}
              onClick={handleDownload}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700 disabled:opacity-50 sm:w-auto"
            >
              <Download className="h-4 w-4" />
              Download {outputMime === "image/png" ? "PNG" : "JPG"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
