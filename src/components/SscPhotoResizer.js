"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardPaste,
  Crop,
  Download,
  ImagePlus,
  Loader2,
  Minimize2,
  Move,
  RotateCcw,
  Scissors,
  Sparkles,
  UserSquare2,
  X,
  ZoomIn,
  ZoomOut,
  FileSignature,
} from "lucide-react";
import { useToast } from "@/context/ToastContext";

const PRESETS = [
  {
    id: "ssc_photo",
    title: "SSC / UPSC Photo",
    subtitle: "3.5 × 4.5 cm • 20–50 KB • JPG",
    portalLabel: "SSC / UPSC",
    guideLabel: "3.5 × 4.5 cm",
    width: 413,
    height: 531,
    minKB: 20,
    maxKB: 50,
    safeMaxKB: 49.5,
    kind: "photo",
  },
  {
    id: "ssc_sign",
    title: "SSC Signature",
    subtitle: "4.0 × 2.0 cm • 10–20 KB • JPG",
    portalLabel: "SSC",
    guideLabel: "4.0 × 2.0 cm",
    width: 472,
    height: 236,
    minKB: 10,
    maxKB: 20,
    safeMaxKB: 19.7,
    kind: "signature",
  },
  {
    id: "ibps_sign",
    title: "IBPS / Bank Signature",
    subtitle: "140 × 60 px • 10–20 KB • JPG",
    portalLabel: "IBPS / Bank",
    guideLabel: "140 × 60 px",
    width: 140,
    height: 60,
    minKB: 10,
    maxKB: 20,
    safeMaxKB: 19.7,
    kind: "signature",
  },
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function computeDrawRect(imgW, imgH, boxW, boxH, zoom, pan) {
  if (!imgW || !imgH || !boxW || !boxH) {
    return { x: 0, y: 0, drawW: 0, drawH: 0, maxOffsetX: 0, maxOffsetY: 0 };
  }
  const baseScale = Math.max(boxW / imgW, boxH / imgH);
  const scale = baseScale * zoom;
  const drawW = imgW * scale;
  const drawH = imgH * scale;
  const maxOffsetX = Math.max(0, (drawW - boxW) / 2);
  const maxOffsetY = Math.max(0, (drawH - boxH) / 2);
  const x = (boxW - drawW) / 2 + pan.x * maxOffsetX;
  const y = (boxH - drawH) / 2 + pan.y * maxOffsetY;
  return { x, y, drawW, drawH, maxOffsetX, maxOffsetY };
}

function formatBytes(bytes) {
  if (!bytes) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

function canvasToJpegBlob(canvas, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Failed to export JPEG from canvas."));
      },
      "image/jpeg",
      quality
    );
  });
}

export default function SscPhotoResizer() {
  const { toast } = useToast();
  const [file, setFile] = useState(null);
  const [mode, setMode] = useState("ssc_photo");
  const [previewUrl, setPreviewUrl] = useState(null);
  const [naturalSize, setNaturalSize] = useState({ width: 0, height: 0 });
  const [cropBoxSize, setCropBoxSize] = useState({ width: 0, height: 0 });
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const cropBoxRef = useRef(null);
  const dragStateRef = useRef(null);

  const preset = PRESETS.find((p) => p.id === mode) || PRESETS[0];

  // Manage preview object URL cleanly
  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      setNaturalSize({ width: 0, height: 0 });
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  // Manage result object URL cleanly
  useEffect(() => {
    if (!result?.url) return;
    return () => URL.revokeObjectURL(result.url);
  }, [result?.url]);

  // Track responsive crop box dimensions for pixel-exact preview-to-export mapping
  useEffect(() => {
    const el = cropBoxRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      setCropBoxSize({ width: rect.width, height: rect.height });
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [file, mode]);

  const handleFile = useCallback(
    (selectedFile, source = "upload") => {
      if (!selectedFile) return;
      if (!selectedFile.type.startsWith("image/")) {
        const msg = "Please upload a valid image file (JPG, PNG, or WEBP).";
        setErrorMsg(msg);
        toast.error(msg);
        return;
      }
      setFile(selectedFile);
      setResult(null);
      setZoom(1);
      setPan({ x: 0, y: 0 });
      setErrorMsg("");
      if (source === "paste") {
        toast.info("Image pasted from clipboard. Drag to adjust crop.");
      }
    },
    [toast]
  );

  // Support Ctrl+V / Cmd+V clipboard paste for screenshots and copied photos
  useEffect(() => {
    const onPaste = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || e.target?.isContentEditable) {
        return;
      }
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith("image/")) {
          const blob = item.getAsFile();
          if (blob) {
            e.preventDefault();
            const ext = blob.type.split("/")[1] || "png";
            const namedFile = new File([blob], `pasted-photo.${ext}`, {
              type: blob.type,
            });
            handleFile(namedFile, "paste");
          }
          break;
        }
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [handleFile]);

  const handleModeChange = (nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setResult(null);
    setPan({ x: 0, y: 0 });
    setZoom(1);
    setErrorMsg("");
  };

  const resetCrop = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const previewRect = computeDrawRect(
    naturalSize.width,
    naturalSize.height,
    cropBoxSize.width,
    cropBoxSize.height,
    zoom,
    pan
  );

  const handlePointerDown = (e) => {
    if (!previewUrl || !naturalSize.width) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsPanning(true);
    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startPan: pan,
      maxOffsetX: previewRect.maxOffsetX,
      maxOffsetY: previewRect.maxOffsetY,
    };
  };

  const handlePointerMove = (e) => {
    const state = dragStateRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    const nextX =
      state.maxOffsetX > 0 ? clamp(state.startPan.x + dx / state.maxOffsetX, -1, 1) : 0;
    const nextY =
      state.maxOffsetY > 0 ? clamp(state.startPan.y + dy / state.maxOffsetY, -1, 1) : 0;
    setPan({ x: nextX, y: nextY });
  };

  const handlePointerUp = (e) => {
    if (dragStateRef.current?.pointerId === e.pointerId) {
      dragStateRef.current = null;
      setIsPanning(false);
    }
  };

  const handleDropzoneDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDropzoneDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDropzoneDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragging(false);
    }
  };

  const handleDropzoneDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) handleFile(dropped);
  };

  const processImage = async () => {
    if (!file) return;
    setIsProcessing(true);
    setErrorMsg("");

    let tempObjectUrl = null;
    try {
      tempObjectUrl = URL.createObjectURL(file);
      const img = new Image();
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = tempObjectUrl;
      });

      const canvas = canvasRef.current;
      canvas.width = preset.width;
      canvas.height = preset.height;
      const ctx = canvas.getContext("2d");

      // White background prevents transparent PNGs from turning black in JPEG
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, preset.width, preset.height);

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      const { x, y, drawW, drawH } = computeDrawRect(
        img.naturalWidth,
        img.naturalHeight,
        preset.width,
        preset.height,
        zoom,
        pan
      );
      ctx.drawImage(img, x, y, drawW, drawH);

      // Binary search JPEG quality to hit target [minKB, safeMaxKB]
      let minQ = 0.01;
      let maxQ = 0.99;
      let bestInRange = null;
      let closestBlob = null;
      let closestDiff = Infinity;

      for (let i = 0; i < 12; i++) {
        const quality = (minQ + maxQ) / 2;
        const blob = await canvasToJpegBlob(canvas, quality);
        const sizeKB = blob.size / 1024;

        const targetMid = (preset.minKB + preset.safeMaxKB) / 2;
        const diff = Math.abs(sizeKB - targetMid);
        if (diff < closestDiff) {
          closestDiff = diff;
          closestBlob = blob;
        }

        if (sizeKB > preset.safeMaxKB) {
          maxQ = quality;
        } else if (sizeKB < preset.minKB) {
          minQ = quality;
        } else {
          bestInRange = blob;
          // Push slightly toward middle-high quality for sharper faces/signatures
          if (sizeKB >= targetMid * 0.85) {
            break;
          }
          minQ = quality;
        }
      }

      // If still below minKB, try max quality once so small signatures stay as crisp as possible
      let finalBlob = bestInRange || closestBlob;
      if (!bestInRange && finalBlob && finalBlob.size / 1024 < preset.minKB) {
        const maxQualityBlob = await canvasToJpegBlob(canvas, 0.99);
        finalBlob = maxQualityBlob;
      }

      if (!finalBlob) {
        finalBlob = await canvasToJpegBlob(canvas, 0.8);
      }

      const finalSizeKB = finalBlob.size / 1024;
      const passesSize = finalSizeKB >= preset.minKB && finalSizeKB <= preset.maxKB;
      const passesDims = canvas.width === preset.width && canvas.height === preset.height;
      const sizeStatus =
        finalSizeKB < preset.minKB ? "below" : finalSizeKB > preset.maxKB ? "above" : "pass";

      const nextResult = {
        url: URL.createObjectURL(finalBlob),
        bytes: finalBlob.size,
        sizeKB: finalSizeKB,
        sizeLabel: formatBytes(finalBlob.size),
        width: preset.width,
        height: preset.height,
        format: "JPG",
        portalLabel: preset.portalLabel,
        minKB: preset.minKB,
        maxKB: preset.maxKB,
        passesSize,
        passesDims,
        passesAll: passesSize && passesDims,
        sizeStatus,
        kind: preset.kind,
        filename: `${preset.id}_${preset.width}x${preset.height}.jpg`,
      };

      setResult(nextResult);

      if (nextResult.passesAll) {
        toast.success(`Ready! ${nextResult.sizeLabel} passes ${preset.portalLabel} limits.`);
      } else if (sizeStatus === "below") {
        toast.warning(
          `Image is ${nextResult.sizeLabel}, below the ${preset.minKB} KB minimum.`
        );
      } else {
        toast.warning(
          `Image is ${nextResult.sizeLabel}, above the ${preset.maxKB} KB maximum.`
        );
      }
    } catch (error) {
      console.error(error);
      const msg = "Failed to process image. Please try a different JPG or PNG file.";
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      if (tempObjectUrl) URL.revokeObjectURL(tempObjectUrl);
      setIsProcessing(false);
    }
  };

  const nextSteps =
    result?.kind === "signature"
      ? [
          {
            href: "/signature-maker",
            title: "Clean Signature Maker",
            desc: "Draw or enhance ink contrast",
            icon: FileSignature,
          },
          {
            href: "/background-remover",
            title: "Remove Paper Background",
            desc: "Make background pure white",
            icon: Scissors,
          },
          {
            href: "/image-compressor",
            title: "Compress Further",
            desc: "Dial in an exact KB target",
            icon: Minimize2,
          },
        ]
      : [
          {
            href: "/passport-maker",
            title: "Add Name & Date",
            desc: "Print-ready sheet & label strip",
            icon: UserSquare2,
          },
          {
            href: "/background-remover",
            title: "White Background",
            desc: "Remove cluttered backgrounds",
            icon: Sparkles,
          },
          {
            href: "/image-compressor",
            title: "Compress Further",
            desc: "Hit a custom KB limit",
            icon: Minimize2,
          },
        ];

  return (
    <div className="bg-white dark:bg-[#111116] rounded-3xl shadow-sm dark:shadow-none border border-zinc-200 dark:border-zinc-800 p-5 sm:p-8 w-full max-w-5xl mx-auto transition-colors duration-200">
      <canvas ref={canvasRef} className="hidden" />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Left Column: Preset + Upload / Interactive Crop */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* Format Presets */}
          <div className="bg-zinc-50 dark:bg-zinc-900/60 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-zinc-900 dark:text-zinc-100 text-xs uppercase tracking-wider">
                1. Choose Exam Preset
              </h2>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                300 DPI • JPG
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label="Exam photo or signature preset"
              className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
            >
              {PRESETS.map((item) => {
                const active = mode === item.id;
                return (
                  <label
                    key={item.id}
                    className={`flex flex-col gap-1 p-3 rounded-xl border cursor-pointer transition select-none ${
                      active
                        ? "border-blue-600 bg-blue-50/70 dark:bg-blue-950/30 text-zinc-900 dark:text-white"
                        : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700"
                    }`}
                  >
                    <input
                      type="radio"
                      name="exam-preset"
                      value={item.id}
                      checked={active}
                      onChange={() => handleModeChange(item.id)}
                      className="sr-only"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm leading-tight">
                        {item.title}
                      </span>
                      <span
                        className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                          active
                            ? "border-blue-600"
                            : "border-zinc-300 dark:border-zinc-600"
                        }`}
                      >
                        {active && <span className="w-2 h-2 rounded-full bg-blue-600" />}
                      </span>
                    </div>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      {item.subtitle}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Dropzone OR Interactive Crop Editor */}
          {!file ? (
            <div
              role="button"
              tabIndex={0}
              aria-label="Upload photo or signature. Click, drag and drop, or press Ctrl+V to paste."
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              onDragEnter={handleDropzoneDragEnter}
              onDragOver={handleDropzoneDragOver}
              onDragLeave={handleDropzoneDragLeave}
              onDrop={handleDropzoneDrop}
              className={`border-2 border-dashed rounded-2xl p-8 sm:p-10 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center min-h-[290px] ${
                isDragging
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-950/30 scale-[1.01]"
                  : "border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900/50 hover:border-blue-500/70 hover:bg-blue-50/40 dark:hover:bg-blue-950/20"
              }`}
            >
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition ${
                  isDragging
                    ? "bg-blue-600 text-white"
                    : "bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400"
                }`}
              >
                <ImagePlus className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-1.5">
                {isDragging ? "Drop your image here" : "Upload Photo or Signature"}
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4 max-w-xs">
                Drag and drop JPG, PNG, or WEBP — processed 100% inside your browser.
              </p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#111116] border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-600 dark:text-zinc-300">
                <ClipboardPaste className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                Tip: Press <kbd className="font-semibold text-zinc-900 dark:text-zinc-100">Ctrl+V</kbd> to paste a screenshot
              </div>
            </div>
          ) : (
            <div
              onDragEnter={handleDropzoneDragEnter}
              onDragOver={handleDropzoneDragOver}
              onDragLeave={handleDropzoneDragLeave}
              onDrop={handleDropzoneDrop}
              className={`bg-zinc-50 dark:bg-zinc-900/60 border rounded-2xl p-4 sm:p-5 transition-all ${
                isDragging
                  ? "border-blue-500 ring-2 ring-blue-500/20"
                  : "border-zinc-200 dark:border-zinc-800"
              }`}
            >
              {/* File header bar */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2 min-w-0">
                  <Crop className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                    {file.name}
                  </span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 shrink-0">
                    ({formatBytes(file.size)})
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-white dark:bg-[#111116] border border-zinc-200 dark:border-zinc-700 hover:border-blue-500/60 transition cursor-pointer"
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    aria-label="Remove uploaded photo"
                    onClick={() => {
                      setFile(null);
                      setResult(null);
                      setZoom(1);
                      setPan({ x: 0, y: 0 });
                    }}
                    className="p-1.5 rounded-lg text-zinc-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Interactive Crop Stage */}
              <div className="flex flex-col items-center justify-center bg-zinc-900/95 dark:bg-black/70 rounded-xl p-5 sm:p-6 border border-zinc-200 dark:border-zinc-800">
                <div
                  ref={cropBoxRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  style={{
                    aspectRatio: `${preset.width} / ${preset.height}`,
                    width: preset.kind === "photo" ? "min(100%, 240px)" : "min(100%, 340px)",
                  }}
                  className={`relative overflow-hidden bg-white rounded-md ring-2 ring-blue-500/90 shadow-2xl touch-none select-none ${
                    isPanning ? "cursor-grabbing" : "cursor-grab"
                  }`}
                >
                  {previewUrl && (
                    <img
                      src={previewUrl}
                      alt="Crop preview"
                      draggable={false}
                      onLoad={(e) => {
                        setNaturalSize({
                          width: e.currentTarget.naturalWidth,
                          height: e.currentTarget.naturalHeight,
                        });
                      }}
                      style={{
                        position: "absolute",
                        left: `${previewRect.x}px`,
                        top: `${previewRect.y}px`,
                        width: previewRect.drawW ? `${previewRect.drawW}px` : "100%",
                        height: previewRect.drawH ? `${previewRect.drawH}px` : "100%",
                        maxWidth: "none",
                        maxHeight: "none",
                      }}
                      className="pointer-events-none"
                    />
                  )}

                  {/* Rule-of-thirds overlay */}
                  <div className="pointer-events-none absolute inset-0">
                    <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/35" />
                    <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/35" />
                    <div className="absolute top-1/3 left-0 right-0 h-px bg-white/35" />
                    <div className="absolute top-2/3 left-0 right-0 h-px bg-white/35" />

                    {/* Subtle face-centering guide for photos */}
                    {preset.kind === "photo" && (
                      <div className="absolute left-1/2 top-[43%] -translate-x-1/2 -translate-y-1/2 w-[54%] h-[58%] rounded-[999px] border border-dashed border-white/65" />
                    )}

                    {/* Subtle signature baseline guide */}
                    {preset.kind === "signature" && (
                      <div className="absolute left-[8%] right-[8%] bottom-[28%] border-t border-dashed border-blue-500/50" />
                    )}

                    {/* Corner brackets */}
                    <span className="absolute top-1.5 left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 border-blue-400" />
                    <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 border-blue-400" />
                    <span className="absolute bottom-1.5 left-1.5 w-3.5 h-3.5 border-b-2 border-l-2 border-blue-400" />
                    <span className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 border-blue-400" />
                  </div>

                  {/* Compact guide label */}
                  <div className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-black/60 text-white text-xs font-medium whitespace-nowrap">
                    {preset.guideLabel}
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-1.5 text-xs text-zinc-300">
                  <Move className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                  Drag image inside the frame to reposition
                </div>
              </div>

              {/* Zoom + Reset Controls */}
              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Zoom out"
                  onClick={() => setZoom((z) => clamp(Number((z - 0.1).toFixed(2)), 1, 3))}
                  className="p-2 rounded-lg bg-white dark:bg-[#111116] border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-blue-500/60 transition cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" aria-hidden="true" />
                </button>
                <div className="flex-1 flex items-center gap-2.5">
                  <input
                    type="range"
                    aria-label="Crop zoom level"
                    min={1}
                    max={3}
                    step={0.05}
                    value={zoom}
                    onChange={(e) => setZoom(parseFloat(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <span className="text-xs font-semibold tabular-nums text-zinc-700 dark:text-zinc-300 w-10 text-right">
                    {zoom.toFixed(1)}×
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Zoom in"
                  onClick={() => setZoom((z) => clamp(Number((z + 0.1).toFixed(2)), 1, 3))}
                  className="p-2 rounded-lg bg-white dark:bg-[#111116] border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-blue-500/60 transition cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Reset crop position and zoom"
                  onClick={resetCrop}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white dark:bg-[#111116] border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-blue-500/60 transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              </div>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="flex items-center gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-300 text-sm font-medium"
            >
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="button"
            onClick={processImage}
            disabled={!file || isProcessing}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-200 dark:disabled:bg-zinc-800 disabled:text-zinc-500 text-white px-6 py-3.5 rounded-xl font-bold text-base flex items-center justify-center gap-2.5 transition cursor-pointer disabled:cursor-not-allowed shadow-sm"
          >
            {isProcessing ? (
              <Loader2 className="animate-spin h-5 w-5" aria-hidden="true" />
            ) : (
              <Crop className="h-5 w-5" aria-hidden="true" />
            )}
            {isProcessing
              ? "Optimizing for Portal Limits..."
              : `Generate ${preset.portalLabel} ${preset.kind === "photo" ? "Photo" : "Signature"}`}
          </button>
        </div>

        {/* Right Column: Verification Result + Next-Step Chaining */}
        <div className="lg:col-span-5 flex flex-col bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 sm:p-6 min-h-[380px]">
          {!result ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
              <div className="w-16 h-16 rounded-2xl bg-white dark:bg-[#111116] border border-zinc-200 dark:border-zinc-800 flex items-center justify-center mb-4 text-zinc-400 dark:text-zinc-600">
                <UserSquare2 className="w-8 h-8" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 mb-1.5">
                Portal-Ready Output
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xs mb-5">
                Your cropped JPG and live pass/fail compliance check will appear here.
              </p>
              <div className="w-full max-w-xs bg-white dark:bg-[#111116] border border-zinc-200 dark:border-zinc-800 rounded-xl p-3.5 text-left space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
                <div className="font-semibold text-zinc-900 dark:text-zinc-200">
                  Target: {preset.title}
                </div>
                <div className="flex justify-between">
                  <span>Dimensions</span>
                  <span className="font-medium text-zinc-900 dark:text-zinc-200">
                    {preset.width} × {preset.height} px
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>File Size</span>
                  <span className="font-medium text-zinc-900 dark:text-zinc-200">
                    {preset.minKB}–{preset.maxKB} KB
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Format</span>
                  <span className="font-medium text-zinc-900 dark:text-zinc-200">JPG</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col h-full">
              {/* Pass / Fail Verification Banner */}
              {result.passesAll ? (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 text-emerald-800 dark:text-emerald-300 mb-5">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <div className="text-xs sm:text-sm leading-snug">
                    <div className="font-bold">
                      Passes {result.portalLabel} Limits
                    </div>
                    <div className="text-xs opacity-90 mt-0.5">
                      {result.sizeLabel} • {result.width}×{result.height} px • {result.format}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 text-amber-900 dark:text-amber-200 mb-5">
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <div className="text-xs sm:text-sm leading-snug">
                    <div className="font-bold">
                      {result.sizeStatus === "below"
                        ? `Below ${result.minKB} KB Minimum (${result.sizeLabel})`
                        : `Above ${result.maxKB} KB Limit (${result.sizeLabel})`}
                    </div>
                    <div className="text-xs opacity-90 mt-0.5">
                      {result.sizeStatus === "below"
                        ? "Tiny flat images compress very small. Try zooming in or using a higher-detail photo."
                        : "Use Compress Further below to reduce file size even more."}
                    </div>
                  </div>
                </div>
              )}

              {/* Final Image Preview */}
              <div className="flex items-center justify-center bg-white dark:bg-[#111116] border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 mb-4">
                <img
                  src={result.url}
                  alt={`Processed ${preset.title}`}
                  className="rounded border border-zinc-200 dark:border-zinc-700 object-contain max-h-[210px]"
                />
              </div>

              {/* Verification Checklist */}
              <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                <div className="bg-white dark:bg-[#111116] border border-zinc-200 dark:border-zinc-800 rounded-xl p-2.5">
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mb-0.5">
                    Size
                  </div>
                  <div
                    className={`text-sm font-bold ${
                      result.passesSize
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-amber-600 dark:text-amber-400"
                    }`}
                  >
                    {result.sizeLabel}
                  </div>
                </div>
                <div className="bg-white dark:bg-[#111116] border border-zinc-200 dark:border-zinc-800 rounded-xl p-2.5">
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mb-0.5">
                    Pixels
                  </div>
                  <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                    {result.width}×{result.height}
                  </div>
                </div>
                <div className="bg-white dark:bg-[#111116] border border-zinc-200 dark:border-zinc-800 rounded-xl p-2.5">
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mb-0.5">
                    Format
                  </div>
                  <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                    {result.format}
                  </div>
                </div>
              </div>

              {/* Download Button */}
              <a
                href={result.url}
                download={result.filename}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-base transition shadow-sm mb-5"
              >
                <Download className="w-5 h-5" aria-hidden="true" />
                Download {result.format}
              </a>

              {/* Next-Step Chaining */}
              <div className="mt-auto pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2.5">
                  Next Steps
                </div>
                <div className="flex flex-col gap-2">
                  {nextSteps.map((step) => {
                    const Icon = step.icon;
                    return (
                      <Link
                        key={step.href}
                        href={step.href}
                        className="group flex items-center justify-between gap-3 p-2.5 rounded-xl bg-white dark:bg-[#111116] border border-zinc-200 dark:border-zinc-800 hover:border-blue-500/60 transition"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center justify-center shrink-0 transition">
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                              {step.title}
                            </div>
                            <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                              {step.desc}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 shrink-0 transition" aria-hidden="true" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
