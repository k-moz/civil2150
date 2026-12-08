import Container from "../components/Container.jsx";
import PageHeader from "../components/PageHeader.jsx";
import DrawingGallery from "../components/DrawingGallery.jsx";
import { labDrawings } from "../data/drawings.js";
import { site } from "../data/site.js";

export default function Labs() {
  return (
    <>
      <PageHeader
        eyebrow={`Section 01 · ${site.course.code}`}
        title="Lab Assignments"
        description="Drawings from the weekly CIVL 2150 labs. Select “Full screen” on any sheet to inspect its linework and dimensions."
        meta={[
          { label: "Sheets", value: labDrawings.length },
          { label: "Term", value: site.term },
        ]}
      />
      <Container className="py-12 sm:py-16">
        <DrawingGallery drawings={labDrawings} headingLevel={2} />
      </Container>
    </>
  );
}
