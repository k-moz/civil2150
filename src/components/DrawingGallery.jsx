import { useState } from "react";
import DrawingSheet from "./DrawingSheet.jsx";
import Lightbox from "./Lightbox.jsx";

/** A vertical stack of full-width drawing sheets sharing one full-screen viewer. */
export default function DrawingGallery({ drawings, headingLevel = 2 }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <>
      <div className="space-y-10 sm:space-y-14">
        {drawings.map((drawing, i) => (
          <DrawingSheet key={drawing.id} drawing={drawing} headingLevel={headingLevel} onOpen={() => setOpenIndex(i)} />
        ))}
      </div>
      {openIndex !== null && (
        <Lightbox items={drawings} index={openIndex} onNavigate={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}
    </>
  );
}
