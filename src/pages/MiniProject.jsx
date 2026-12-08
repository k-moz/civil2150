import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Container from "../components/Container.jsx";
import PageHeader from "../components/PageHeader.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import DrawingGallery from "../components/DrawingGallery.jsx";
import { miniProjects } from "../data/drawings.js";
import { site } from "../data/site.js";

export default function MiniProject({ project }) {
  const i = miniProjects.findIndex((p) => p.id === project.id);
  const prev = miniProjects[i - 1];
  const next = miniProjects[i + 1];

  // A project may come from another course; otherwise use the site-wide CIVL 2150 details.
  const institution = project.institution ?? site.university;
  const course = project.course ?? site.course;
  const term = project.term ?? site.term;

  return (
    <>
      <PageHeader
        eyebrow={`Section ${String(i + 2).padStart(2, "0")} · ${course.code}`}
        title={project.title}
        description={project.subtitle}
        metaLayout="grid"
        meta={[
          { label: "Institution", value: institution },
          { label: "Course", value: `${course.code} – ${course.title}` },
          { label: "Project type", value: project.projectType },
          { label: "Term", value: term },
          { label: "Software", value: project.software },
          { label: "Sheets", value: project.drawings.length },
        ]}
      />

      <Container className="py-12 sm:py-16">
        <section aria-labelledby="overview-title" className="mb-14 grid gap-6 lg:grid-cols-[200px_1fr]">
          <h2 id="overview-title" className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-steel">
            Project overview
          </h2>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-600">{project.overview}</p>
        </section>

        <section aria-labelledby="sheets-title">
          <SectionHeading title="Drawings" id="sheets-title" />
          <DrawingGallery drawings={project.drawings} headingLevel={3} />
        </section>

        <nav aria-label="Projects" className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2">
          {prev ? (
            <PagerLink to={prev.path} label="Previous" title={prev.title} dir="prev" />
          ) : (
            <PagerLink to="/labs" label="Previous" title="Lab Assignments" dir="prev" />
          )}
          {next ? (
            <PagerLink to={next.path} label="Next" title={next.title} dir="next" />
          ) : (
            <PagerLink to="/" label="Back to" title="Home" dir="next" />
          )}
        </nav>
      </Container>
    </>
  );
}

function PagerLink({ to, label, title, dir }) {
  const Icon = dir === "prev" ? ArrowLeft : ArrowRight;
  return (
    <Link
      to={to}
      className={`group flex items-center gap-4 bg-white p-6 transition-colors hover:bg-mist ${
        dir === "next" ? "flex-row-reverse text-right" : ""
      }`}
    >
      <Icon size={18} aria-hidden="true" className="shrink-0 text-steel" />
      <span>
        <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-600">{label}</span>
        <span className="mt-1 block font-heading text-lg font-bold text-navy">{title}</span>
      </span>
    </Link>
  );
}
