
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ImagePlus, Upload, X } from "lucide-react";

interface ImageUploaderProps {
  onFileSelect: (file: File | null) => void;
}

export default function ImageUploader({
  onFileSelect,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      return;
    }

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    const imageUrl = URL.createObjectURL(file);

    setSelectedFile(file);
    setPreview(imageUrl);
    onFileSelect(file);
  };

  const handleRemove = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setSelectedFile(null);
    setPreview(null);
    onFileSelect(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="text-lg font-bold text-slate-900">
          Upload Waste Image
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          Select an image to classify your waste.
        </p>
      </div>

      {preview ? (
        <div className="relative">
          <div className="relative h-64 w-full overflow-hidden rounded-xl bg-slate-100">
            <Image
              src={preview}
              alt="Selected waste image"
              fill
              unoptimized
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={handleRemove}
            className="absolute right-3 top-3 rounded-lg bg-white p-2 text-slate-600 shadow-md hover:bg-red-50 hover:text-red-600"
          >
            <X size={18} />
          </button>

          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-700">
                {selectedFile?.name}
              </p>

              <p className="text-xs text-slate-400">
                {selectedFile
                  ? `${(selectedFile.size / 1024 / 1024).toFixed(2)} MB`
                  : ""}
              </p>
            </div>

            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="shrink-0 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Change
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);

            const file = event.dataTransfer.files[0];

            if (file) handleFile(file);
          }}
          onClick={() => inputRef.current?.click()}
          className={`flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition ${
            isDragging
              ? "border-blue-500 bg-blue-50"
              : "border-slate-200 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/50"
          }`}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
            <ImagePlus size={28} />
          </div>

          <p className="mt-5 font-semibold text-slate-800">
            Drag and drop your image here
          </p>

          <p className="mt-2 text-sm text-slate-400">
            or click to browse files
          </p>

          <div className="mt-5 flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white">
            <Upload size={16} />
            Browse Image
          </div>

          <p className="mt-4 text-xs text-slate-400">
            Supported formats: JPG, PNG, WEBP
          </p>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];

          if (file) handleFile(file);
        }}
      />
    </div>
  );
}
