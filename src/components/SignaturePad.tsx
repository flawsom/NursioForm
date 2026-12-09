"use client";

import React, { useEffect, useImperativeHandle, useRef, useState, forwardRef } from "react";

export interface SignaturePadHandle {
  clear: () => void;
  isEmpty: () => boolean;
  toDataURL: () => string;
  fromDataURL: (url: string) => void;
}

interface Props {
  label: string;
  required?: boolean;
  onCopyFrom?: () => void;
  copyLabel?: string;
}

export const SignaturePad = forwardRef<SignaturePadHandle, Props>(function SignaturePad(
  { label, required, onCopyFrom, copyLabel },
  ref
) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const hasInkRef = useRef(false);
  const [printSnapshot, setPrintSnapshot] = useState<string>("");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.max(window.devicePixelRatio || 1, 1);
    canvas.width = Math.max(rect.width, 240) * dpr;
    canvas.height = Math.max(rect.height, 96) * dpr;
    ctx.scale(dpr, dpr);
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#0f172a";
  }, []);

  function syncSnapshot() {
    const canvas = canvasRef.current;
    if (canvas && hasInkRef.current) {
      setPrintSnapshot(canvas.toDataURL("image/png"));
    } else {
      setPrintSnapshot("");
    }
  }

  useImperativeHandle(ref, () => ({
    clear() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
      hasInkRef.current = false;
      setPrintSnapshot("");
    },
    isEmpty() {
      return !hasInkRef.current;
    },
    toDataURL() {
      const canvas = canvasRef.current;
      if (!canvas || !hasInkRef.current) return "";
      return canvas.toDataURL("image/png");
    },
    fromDataURL(url: string) {
      const canvas = canvasRef.current;
      if (!canvas || !url) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const rect = canvas.getBoundingClientRect();
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, rect.width, rect.height);
        hasInkRef.current = true;
        setPrintSnapshot(url);
      };
      img.src = url;
    },
  }));

  function getPos(e: React.MouseEvent | React.TouchEvent) {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const point = "touches" in e ? e.touches[0] : e;
    return { x: point.clientX - rect.left, y: point.clientY - rect.top };
  }

  function start(e: React.MouseEvent | React.TouchEvent) {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;
    drawingRef.current = true;
    hasInkRef.current = true;
    const p = getPos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  }

  function move(e: React.MouseEvent | React.TouchEvent) {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;
    const p = getPos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }

  function end() {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    syncSnapshot();
  }

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-emerald-900">
          {label} {required ? "*" : ""}
        </span>
        <div className="no-print flex items-center gap-2">
          {onCopyFrom && (
            <button
              type="button"
              onClick={onCopyFrom}
              className="text-[11px] font-semibold text-emerald-700 hover:underline"
            >
              {copyLabel || "Copy from S8"}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              const canvas = canvasRef.current;
              const ctx = canvas?.getContext("2d");
              if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
              hasInkRef.current = false;
              setPrintSnapshot("");
            }}
            className="text-[11px] font-semibold text-rose-600 hover:underline"
          >
            Clear
          </button>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        onMouseDown={start}
        onMouseMove={move}
        onMouseUp={end}
        onMouseLeave={end}
        onTouchStart={start}
        onTouchMove={move}
        onTouchEnd={end}
        className="print:hidden w-full h-28 rounded-lg border border-slate-300 bg-white touch-none cursor-crosshair"
      />
      <div className="hidden print:flex items-center justify-center w-full h-24 rounded-lg border border-slate-300 bg-white">
        {printSnapshot ? (
          <img src={printSnapshot} alt={label} className="max-h-20 object-contain" />
        ) : (
          <span className="text-[10px] text-slate-400">Not signed</span>
        )}
      </div>
    </div>
  );
});
