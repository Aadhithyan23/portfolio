import { Link } from "react-router-dom";
import Container from "../components/layout/Container.jsx";

export default function NotFound() {
  return (
    <section className="py-14">
      <Container>
        <h1 className="text-2xl font-semibold">404</h1>
        <p className="mt-2 text-slate-300">Page not found.</p>
        <Link className="mt-4 inline-block text-slate-300 hover:text-white" to="/">
          Go Home →
        </Link>
      </Container>
    </section>
  );
}