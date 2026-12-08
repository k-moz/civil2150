import { ImageOff } from "lucide-react";

/** Clearly labelled stand-in shown until a real drawing image is provided. */
export default function DrawingPlaceholder({ drawing, large = false }) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${drawing.label} drawing not yet provided`}
      className={`drafting-grid relative grid w-full place-items-center p-6 ${
        large ? "aspect-[1.414/1] max-h-full max-w-full" : "aspect-[1.414/1]"
      }`}
    >
      <div aria-hidden="true" className="absolute inset-4 border border-dashed border-line-strong sm:inset-6" />
      <div aria-hidden="true" className="relative max-w-sm text-center">
        <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-line bg-white text-steel">
          <ImageOff size={22} strokeWidth={1.75} />
        </span>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel">Placeholder</p>
        <p className="mt-1 font-heading text-lg font-semibold text-navy">Drawing not yet provided</p>
        <p className="mt-2 font-mono text-xs text-slate-600">public/drawings/{drawing.id}.png</p>
      </div>
    </div>
  );
}
