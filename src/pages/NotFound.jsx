import { Link } from "react-router-dom";
import Container from "../components/Container.jsx";

export default function NotFound() {
  return (
    <Container className="py-24">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-steel">Error 404</p>
      <h1 className="mt-3 text-4xl font-bold">Sheet not found</h1>
      <p className="mt-4 text-lg text-slate-600">This page doesn’t exist.</p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-11 items-center bg-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-steel"
      >
        Back to home
      </Link>
    </Container>
  );
}
