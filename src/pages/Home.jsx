import { Link } from "react-router-dom";
import { ArrowRight, FileImage, Layers } from "lucide-react";
import Container from "../components/Container.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import TitleBlock from "../components/TitleBlock.jsx";
import { site } from "../data/site.js";
import { drawingRegister, labDrawings, miniProjects } from "../data/drawings.js";

const pad = (n) => String(n).padStart(2, "0");

export default function Home() {
  const sections = [
    {
      to: "/labs",
      index: "01",
      title: "Lab Assignments",
      text: "Weekly drafting exercises, one technique at a time.",
      count: labDrawings.length,
    },
    ...miniProjects.map((p, i) => ({
      to: p.path,
      index: pad(i + 2),
      title: p.title,
      text: p.subtitle,
      count: p.drawings.length,
    })),
  ];

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="border-b border-line">
        <Container className="grid items-start gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_380px] lg:gap-16 lg:py-24">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
              {site.course.code} · {site.course.title} · {site.term}
            </p>
            <h1 className="mt-4 text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">{site.name}</h1>
            <p className="mt-4 font-heading text-xl font-semibold text-steel sm:text-2xl">
              {site.program} · {site.university}
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">{site.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/labs"
                className="inline-flex min-h-11 items-center gap-2 bg-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-steel"
              >
                View lab assignments
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                to={miniProjects[0].path}
                className="inline-flex min-h-11 items-center gap-2 border border-navy px-5 text-sm font-semibold text-navy transition-colors hover:bg-mist"
              >
                Mini projects
              </Link>
            </div>
          </div>

          <TitleBlock
            caption="Title block"
            rows={[
              { label: "Drawn by", value: site.name, wide: true },
              { label: "Program", value: site.program },
              { label: "Institution", value: site.university },
              { label: "Course", value: `${site.course.code}` },
              { label: "Term", value: site.term },
              { label: "Sheets", value: pad(drawingRegister.length) },
              { label: "Sections", value: pad(sections.length) },
            ]}
          />
        </Container>
      </section>

      {/* ---------- Sections ---------- */}
      <section aria-labelledby="sections-title">
        <Container className="pt-16 sm:pt-20">
          <SectionHeading index="§" title="Portfolio sections" id="sections-title" />
          <ul className="grid gap-px border border-line bg-line md:grid-cols-3">
            {sections.map((s) => (
              <li key={s.to} className="bg-white">
                <Link
                  to={s.to}
                  className="group flex h-full flex-col p-6 transition-colors duration-200 hover:bg-mist sm:p-7"
                >
                  <span className="font-mono text-xs text-steel">{s.index}</span>
                  <span className="mt-3 font-heading text-xl font-bold text-navy">{s.title}</span>
                  <span className="mt-2 flex-1 text-[15px] text-slate-600">{s.text}</span>
                  <span className="mt-6 flex items-center justify-between border-t border-line pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-600">
                    <span className="inline-flex items-center gap-2">
                      <Layers size={14} aria-hidden="true" />
                      {s.count} {s.count === 1 ? "sheet" : "sheets"}
                    </span>
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="text-steel transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- Drawing register ---------- */}
      <section aria-labelledby="register-title">
        <Container className="pt-16 sm:pt-20">
          <SectionHeading index="§" title="Drawing register" id="register-title">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-600">
              {drawingRegister.filter((d) => d.image).length} / {drawingRegister.length} added
            </p>
          </SectionHeading>
          <div className="overflow-x-auto border border-line">
            <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
              <thead className="bg-mist font-mono text-[11px] uppercase tracking-[0.14em] text-slate-600">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">Sheet</th>
                  <th scope="col" className="px-4 py-3 font-medium">Title</th>
                  <th scope="col" className="px-4 py-3 font-medium">Section</th>
                  <th scope="col" className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {drawingRegister.map((d) => (
                  <tr key={d.id} className="border-t border-line transition-colors hover:bg-mist/60">
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-sm text-steel">{d.sheet}</td>
                    <td className="px-4 py-3">
                      <Link to={d.path} className="font-medium text-navy underline-offset-4 hover:text-steel hover:underline">
                        {d.title}
                      </Link>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-600">{d.section}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      {d.image ? (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-steel">
                          <FileImage size={14} aria-hidden="true" /> Added
                        </span>
                      ) : (
                        <span className="border border-dashed border-line-strong px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-600">
                          Placeholder
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>
    </>
  );
}
