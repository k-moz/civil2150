import { Maximize2 } from "lucide-react";
import DrawingPlaceholder from "./DrawingPlaceholder.jsx";
import { assetUrl } from "../lib/assetUrl.js";

/**
 * One drawing, presented like a sheet: header strip, full-width image, title and caption.
 * The "Full screen" button is the keyboard path; clicking the image does the same for mouse users.
 */
export default function DrawingSheet({ drawing, onOpen, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;
  const titleId = `${drawing.id}-title`;

  return (
    <figure aria-labelledby={titleId} className="group border border-line bg-white transition-colors duration-200 hover:border-line-strong">
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-2.5 sm:px-5">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em]">
          <span className="text-steel">Sheet {drawing.sheet}</span>
          <span aria-hidden="true" className="h-3 w-px bg-line" />
          <span className="text-slate-600">{drawing.label}</span>
          {!drawing.image && (
            <span className="border border-dashed border-line-strong px-1.5 py-0.5 text-[10px] text-slate-600">Placeholder</span>
          )}
        </p>
        <button
          type="button"
          onClick={onOpen}
          className="inline-flex min-h-9 shrink-0 items-center gap-2 border border-line px-3 font-mono text-[11px] uppercase tracking-[0.14em] text-navy transition-colors hover:border-steel hover:text-steel"
        >
          <Maximize2 size={14} aria-hidden="true" />
          <span>Full screen</span>
          <span className="sr-only">: {drawing.title}</span>
        </button>
      </div>

      <div onClick={onOpen} className={`cursor-zoom-in ${drawing.image ? "bg-[#212830]" : "bg-white"}`}>
        {drawing.image ? (
          <img
            src={assetUrl(drawing.image)}
            alt={drawing.alt}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
        ) : (
          <DrawingPlaceholder drawing={drawing} />
        )}
      </div>

      <figcaption className="border-t border-line px-4 py-5 sm:px-6 sm:py-6">
        <Heading id={titleId} className="text-xl font-bold sm:text-[22px]">
          {drawing.title}
        </Heading>
        <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-slate-600">{drawing.caption}</p>
      </figcaption>
    </figure>
  );
}
