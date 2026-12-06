
"use client";

import { useState } from "react";
import { Image, Camera, Sparkles, X } from "lucide-react";

import ImageUploader from "./ImageUploader";
import CameraCapture from "./CameraCapture";

type InputMode = "upload" | "camera";

export default function WasteClassifier() {
  const [mode, setMode] = useState<InputMode>("upload");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileSelect = (file: File | null) => {
    setSelectedFile(file);
  };

  const handleCapture = (file: File) => {
    setSelectedFile(file);
    setMode("upload");
  };

  const handleClassify = () => {
    if (!selectedFile) return;

    console.log("Image ready for classification:", selectedFile);

    // API integration will be implemented next.
  };

  const handleReset = () => {
    setSelectedFile(null);
  };

  return (
    <section className="w-full max-w-3xl mx-auto">
      <div className="mb-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
          <Sparkles size={28} />
        </div>

        <h2 className="mt-5 text-3xl font-bold text-slate-900">
          Waste Classification
        </h2>

        <p className="mt-3 text-slate-500">
          Upload an image or capture waste directly using your camera.
        </p>
      </div>

      {/* Input Mode */}
      <div className="mb-6 grid grid-cols-2 gap-3 rounded-xl bg-slate-100 p-1.5">
        <button
          type="button"
          onClick={() => setMode("upload")}
          className={`flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition ${
            mode === "upload"
              ? "bg-white text-blue-600 shadow-sm"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Image size={18} />
          Upload Image
        </button>

        <button
          type="button"
          onClick={() => setMode("camera")}
          className={`flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition ${
            mode === "camera"
              ? "bg-white text-blue-600 shadow-sm"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Camera size={18} />
          Live Camera
        </button>
      </div>

      {/* Input Component */}
      {mode === "upload" ? (
        <ImageUploader
          onFileSelect={handleFileSelect}
        />
      ) : (
        <CameraCapture
          onCapture={handleCapture}
        />
      )}

      {/* Selected File Information */}
      {selectedFile && (
        <div className="mt-5 flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50 p-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-blue-600">
              Image selected
            </p>

            <p className="mt-1 truncate text-sm font-semibold text-slate-800">
              {selectedFile.name}
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="ml-3 rounded-lg p-2 text-slate-500 transition hover:bg-white hover:text-red-500"
            aria-label="Remove selected image"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Classification Button */}
      <button
        type="button"
        onClick={handleClassify}
        disabled={!selectedFile}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
      >
        <Sparkles size={19} />
        Classify Waste
      </button>

      <p className="mt-4 text-center text-xs text-slate-400">
        Supported categories: Organic and Recyclable
      </p>
    </section>
  );
}
