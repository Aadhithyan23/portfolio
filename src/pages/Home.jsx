import Container from "../components/layout/Container.jsx";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import Badge from "../components/ui/Badge.jsx";
import { Link } from "react-router-dom";
import { projects } from "../data/projects.js";
import { profile } from "../data/profile.js";

export default function Home() {
  const featured = projects.slice(0, 2);

  return (
    <div>
      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <div className="mb-4 flex flex-wrap gap-2">
                <Badge>React</Badge>
                <Badge>Dashboards</Badge>
                <Badge>Automation UI</Badge>
                <Badge>REST APIs</Badge>
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                Hi, I’m <span className="text-white">{profile.name}</span>
              </h1>

              <p className="mt-3 text-slate-300">{profile.title}</p>

              <p className="mt-4 text-slate-300">{profile.summary}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/projects">
                  <Button>View Projects</Button>
                </Link>
                <Link to="/contact">
                  <Button variant="ghost">Contact</Button>
                </Link>
              </div>
            </div>

            <Card className="p-8">
              <div className="text-sm text-slate-400">Highlights</div>
              <ul className="mt-4 space-y-3 text-slate-200">
                {profile.highlights.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
            </Card>
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="mb-6 flex items-end justify-between">
            <h2 className="text-xl font-semibold">Featured Projects</h2>
            <Link className="text-sm text-slate-300 hover:text-white" to="/projects">
              View all →
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {featured.map((p) => (
              <Card key={p.slug} className="hover:bg-white/10 transition">
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>

                <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{p.summary}</p>

                <div className="mt-5">
                  <Link to={`/projects/${p.slug}`}>
                    <Button variant="ghost">View Case Study</Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}