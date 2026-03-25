import { useParams, Link } from "react-router-dom";
import Container from "../components/layout/Container.jsx";
import Card from "../components/ui/Card.jsx";
import Badge from "../components/ui/Badge.jsx";
import { projects } from "../data/projects.js";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="py-14">
        <Container>
          <h1 className="text-2xl font-semibold">Project not found</h1>
          <Link
            className="mt-4 inline-block text-slate-300 hover:text-white"
            to="/projects"
          >
            Back to Projects →
          </Link>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <Link className="text-sm text-slate-300 hover:text-white" to="/projects">
          ← Back to Projects
        </Link>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        <h1 className="mt-4 text-3xl font-bold">{project.title}</h1>
        <p className="mt-2 text-slate-300">{project.summary}</p>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <h2 className="text-lg font-semibold">Problem</h2>
            <p className="mt-2 text-sm text-slate-300">{project.problem}</p>

            <h2 className="mt-6 text-lg font-semibold">Solution</h2>
            <p className="mt-2 text-sm text-slate-300">{project.solution}</p>

            <h2 className="mt-6 text-lg font-semibold">Highlights</h2>
            <ul className="mt-2 space-y-2 text-sm text-slate-200">
              {project.highlights.map((h) => (
                <li key={h}>• {h}</li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold">Tech Stack</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <Badge key={s}>{s}</Badge>
              ))}
            </div>

            <div className="mt-6 space-y-2 text-sm">
              {project.links?.github ? (
                <a
                  className="block text-slate-300 hover:text-white"
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub →
                </a>
              ) : (
                <div className="text-slate-500">GitHub: add link</div>
              )}
              {project.links?.demo ? (
                <a
                  className="block text-slate-300 hover:text-white"
                  href={project.links.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo →
                </a>
              ) : (
                <div className="text-slate-500">Demo: add link</div>
              )}
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}