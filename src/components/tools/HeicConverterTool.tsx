"use client";

import { useEffect, useState } from "react";
import { Download, RefreshCw } from "lucide-react";
import { DropZone } from "@/components/DropZone";
import { downloadBlob, formatBytes, stripExtension } from "@/lib/tools";

export function HeicConverterTool() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [outputMime, setOutputMime] = useState<"image/jpeg" | "image/png">(
    "image/jpeg"
  );
  const [quality, setQuality] = useState<number>(90);

  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const convertHeic = async (
    file: File,
    mime: "image/jpeg" | "image/png",
    q: number
  ) => {
    setIsProcessing(true);
    setError("");
    try {
      const heic2any = (await import("heic2any")).default;
      const converted = await heic2any({
        blob: file,
        toType: mime,
        quality: mime === "image/jpeg" ? q / 100 : undefined,
      });

      const outBlob = Array.isArray(converted) ? converted[0] : converted;
      const url = URL.createObjectURL(outBlob);
      setResultBlob(outBlob);
      setPreviewUrl(url);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not decode this HEIC/HEIF file. Please ensure it is a valid Apple HEIC photo."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileSelect = (file: File) => {
    setSourceFile(file);
    convertHeic(file, outputMime, quality);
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
          accept=".heic,.heif,image/heic,image/heif"
          label="Drop an iPhone HEIC or HEIF photo here"
          hint="Converts .heic / .heif to JPG or PNG locally on Windows, Mac, or Linux"
          onFileSelect={handleFileSelect}
        />
      ) : (
        <div className="space-y-6">
          <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="heic-fmt"
                className="block text-sm font-medium text-slate-800"
              >
                Output Format
              </label>
              <select
                id="heic-fmt"
                value={outputMime}
                onChange={(e) => {
                  const next = e.target.value as "image/jpeg" | "image/png";
                  setOutputMime(next);
                  convertHeic(sourceFile, next, quality);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="image/jpeg">JPG (.jpg)</option>
                <option value="image/png">PNG (.png)</option>
              </select>
            </div>

            {outputMime === "image/jpeg" && (
              <div>
                <div className="flex items-center justify-between text-sm font-medium text-slate-800">
                  <label htmlFor="heic-quality">JPG Quality</label>
                  <span className="font-mono text-blue-700">{quality}%</span>
                </div>
                <input
                  id="heic-quality"
                  type="range"
                  min={50}
                  max={100}
                  step={5}
                  value={quality}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    setQuality(next);
                    convertHeic(sourceFile, outputMime, next);
                  }}
                  className="mt-2 w-full accent-blue-600"
                />
              </div>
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
              {resultBlob && (
                <span className="font-mono text-slate-900">
                  Output: {formatBytes(resultBlob.size)}
                </span>
              )}
            </div>

            <div className="flex h-56 items-center justify-center overflow-hidden rounded-lg bg-slate-100 sm:h-72">
              {isProcessing ? (
                <span className="text-sm font-medium text-slate-500">
                  Decoding HEIC photo locally in your browser...
                </span>
              ) : (
                previewUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={previewUrl}
                    alt="Converted HEIC preview"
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
              Convert Another HEIC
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
