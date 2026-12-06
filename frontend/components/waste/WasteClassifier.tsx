
"use client";

import { useState } from "react";
import {
  Image,
  Camera,
  Sparkles,
  X,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import ImageUploader from "./ImageUploader";
import CameraCapture from "./CameraCapture";
import { classifyWaste } from "@/src/services/api"

type InputMode = "upload" | "camera";

interface ClassificationResult {
  class: string;
  confidence: number;
}

export default function WasteClassifier() {
  const [mode, setMode] = useState<InputMode>("upload");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [result, setResult] =
    useState<ClassificationResult | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (file: File | null) => {
    setSelectedFile(file);
    setResult(null);
    setError(null);
  };

  const handleCapture = (file: File) => {
    setSelectedFile(file);
    setResult(null);
    setError(null);
    setMode("upload");
  };

  const handleClassify = async () => {
    if (!selectedFile || isLoading) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await classifyWaste(selectedFile);

      setResult({
        class: response.class,
        confidence: response.confidence,
      });
    } catch (err) {
      console.error("Classification error:", err);

      setError(
        "Failed to classify image. Please check your connection and try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setResult(null);
    setError(null);
  };

  const isOrganic = result?.class === "Organic";

  return (
    <section className="mx-auto w-full max-w-3xl">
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
          disabled={isLoading}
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
          disabled={isLoading}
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
        <ImageUploader onFileSelect={handleFileSelect} />
      ) : (
        <CameraCapture onCapture={handleCapture} />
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
            disabled={isLoading}
            className="ml-3 rounded-lg p-2 text-slate-500 transition hover:bg-white hover:text-red-500 disabled:opacity-50"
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
        disabled={!selectedFile || isLoading}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
      >
        {isLoading ? (
          <>
            <Loader2 size={19} className="animate-spin" />
            Classifying...
          </>
        ) : (
          <>
            <Sparkles size={19} />
            Classify Waste
          </>
        )}
      </button>

      {/* Error Message */}
      {error && (
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-600">
          <AlertCircle size={20} className="mt-0.5 shrink-0" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Classification Result */}
      {result && (
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
              <CheckCircle2 size={18} className="text-green-500" />
              Classification Completed
            </div>

            <div className="mt-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  Predicted Category
                </p>

                <h3
                  className={`mt-1 text-3xl font-bold ${
                    isOrganic ? "text-green-600" : "text-blue-600"
                  }`}
                >
                  {result.class}
                </h3>
              </div>

              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                  isOrganic
                    ? "bg-green-100 text-green-600"
                    : "bg-blue-100 text-blue-600"
                }`}
              >
                <CheckCircle2 size={30} />
              </div>
            </div>
          </div>

          <div className="p-5">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-medium text-slate-600">
                Model Confidence
              </p>

              <p className="text-lg font-bold text-slate-900">
                {(result.confidence * 100).toFixed(2)}%
              </p>
            </div>

            <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isOrganic ? "bg-green-500" : "bg-blue-500"
                }`}
                style={{
                  width: `${Math.min(
                    Math.max(result.confidence * 100, 0),
                    100
                  )}%`,
                }}
              />
            </div>

            <p className="mt-3 text-xs text-slate-400">
              Prediction generated by WASTAL CNN model.
            </p>
          </div>
        </div>
      )}

      <p className="mt-4 text-center text-xs text-slate-400">
        Supported categories: Organic and Recyclable
      </p>
    </section>
  );
}
