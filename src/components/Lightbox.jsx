import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import DrawingPlaceholder from "./DrawingPlaceholder.jsx";
import { assetUrl } from "../lib/assetUrl.js";

const iconBtn =
  "inline-flex h-11 w-11 items-center justify-center border border-white/15 text-white transition-colors hover:border-white/40 hover:bg-white/10 disabled:pointer-events-none disabled:opacity-30";

/**
 * Full-screen drawing viewer built on the native <dialog> (focus trap + Esc for free).
 * ← / → move between drawings; "Actual size" lets you pan around a large export.
 */
export default function Lightbox({ items, index, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const [actualSize, setActualSize] = useState(false);
  const drawing = items[index];
  const hasPrev = index > 0;
  const hasNext = index < items.length - 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      if (dialog.open) dialog.close();
    };
  }, []);

  useEffect(() => setActualSize(false), [index]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft" && hasPrev) onNavigate(index - 1);
      if (e.key === "ArrowRight" && hasNext) onNavigate(index + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, hasPrev, hasNext, onNavigate]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="viewer-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="viewer fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white motion-safe:animate-dialog-in"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-navy px-4 py-2 sm:px-6">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
              Sheet {drawing.sheet} · {index + 1} / {items.length}
            </p>
            <h2 id="viewer-title" className="truncate font-heading text-base font-semibold text-white sm:text-lg">
              {drawing.title}
            </h2>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {drawing.image && (
              <button
                type="button"
                className={`${iconBtn} hidden sm:inline-flex`}
                onClick={() => setActualSize((v) => !v)}
                aria-pressed={actualSize}
                aria-label={actualSize ? "Fit to screen" : "View at actual size"}
              >
                {actualSize ? <ZoomOut size={18} aria-hidden="true" /> : <ZoomIn size={18} aria-hidden="true" />}
              </button>
            )}
            <button type="button" className={iconBtn} onClick={onClose} aria-label="Close full-screen view" autoFocus>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className={`relative flex-1 ${actualSize ? "overflow-auto" : "flex items-center justify-center overflow-hidden p-3 sm:p-6"}`}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          {drawing.image ? (
            <img
              src={assetUrl(drawing.image)}
              alt={drawing.alt}
              className={actualSize ? "max-w-none bg-white" : "max-h-full max-w-full bg-white object-contain"}
            />
          ) : (
            <div className="w-full max-w-[min(100%,calc((100dvh-160px)*1.414))]">
              <DrawingPlaceholder drawing={drawing} large />
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-navy px-4 py-2 sm:px-6">
          <button type="button" className={iconBtn} onClick={() => onNavigate(index - 1)} disabled={!hasPrev} aria-label="Previous drawing">
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <p className="hidden truncate text-sm text-slate-300 sm:block">{drawing.caption}</p>
          <button type="button" className={iconBtn} onClick={() => onNavigate(index + 1)} disabled={!hasNext} aria-label="Next drawing">
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
