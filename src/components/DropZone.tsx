"use client";

import { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";

interface DropZoneProps {
  accept: string;
  label: string;
  hint: string;
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

export function DropZone({
  accept,
  label,
  hint,
  onFileSelect,
  disabled = false,
}: DropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0 || disabled) return;
    onFileSelect(files[0]);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        if (!disabled) setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFiles(e.dataTransfer.files);
      }}
      onClick={() => !disabled && inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && !disabled) {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      aria-label={label}
      className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-8 text-center transition-all sm:px-6 sm:py-10 ${
        isDragging
          ? "border-blue-600 bg-blue-50/70"
          : "border-slate-300 bg-slate-50/70 hover:border-blue-500 hover:bg-blue-50/30"
      } ${disabled ? "cursor-not-allowed opacity-60" : ""}`}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        disabled={disabled}
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = "";
        }}
      />
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
        <UploadCloud className="h-6 w-6" aria-hidden="true" />
      </div>
      <p className="text-base font-semibold text-slate-900">{label}</p>
      <p className="mt-1 text-sm text-slate-500">{hint}</p>
      <span className="mt-4 inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-xs">
        Choose Image
      </span>
    </div>
  );
}
