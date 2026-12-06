
"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, CameraOff, RefreshCw } from "lucide-react";

interface CameraCaptureProps {
  onCapture: (file: File) => void;
}

export default function CameraCapture({
  onCapture,
}: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [isActive, setIsActive] = useState(false);
  const [error, setError] = useState("");

  const startCamera = async () => {
    try {
      setError("");

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment",
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      setIsActive(true);
    } catch (err) {
      console.error("Camera error:", err);
      setError(
        "Unable to access camera. Please check your camera permission."
      );
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());

    streamRef.current = null;

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setIsActive(false);
  };

  const captureImage = () => {
    const video = videoRef.current;

    if (!video || !video.videoWidth || !video.videoHeight) {
      return;
    }

    const canvas = document.createElement("canvas");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");

    if (!context) return;

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;

        const file = new File(
          [blob],
          `wastal-capture-${Date.now()}.jpg`,
          { type: "image/jpeg" }
        );

        onCapture(file);
        stopCamera();
      },
      "image/jpeg",
      0.9
    );
  };

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="text-lg font-bold text-slate-900">
          Live Camera
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          Capture waste images directly from your camera.
        </p>
      </div>

      <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-slate-950">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`h-full w-full object-contain ${
            isActive ? "block" : "hidden"
          }`}
        />

        {!isActive && (
          <div className="text-center text-slate-400">
            <CameraOff size={40} className="mx-auto mb-3" />

            <p className="text-sm">
              Camera is currently inactive
            </p>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-4 text-sm text-red-500">{error}</p>
      )}

      <div className="mt-5 flex gap-3">
        {!isActive ? (
          <button
            type="button"
            onClick={startCamera}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <Camera size={18} />
            Start Camera
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={captureImage}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <Camera size={18} />
              Capture Image
            </button>

            <button
              type="button"
              onClick={stopCamera}
              className="flex items-center justify-center rounded-xl border border-slate-200 px-4 text-slate-600 transition hover:bg-slate-50"
              aria-label="Stop camera"
            >
              <RefreshCw size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
