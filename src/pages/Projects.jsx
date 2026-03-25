import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container.jsx";
import Card from "../components/ui/Card.jsx";
import Badge from "../components/ui/Badge.jsx";
import { projects } from "../data/projects.js";

export default function Projects() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(s) ||
        p.summary.toLowerCase().includes(s) ||
        p.tags.some((t) => t.toLowerCase().includes(s))
    );
  }, [q]);

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Projects</h1>
            <p className="mt-1 text-sm text-slate-300">
              Case studies and implementations.
            </p>
          </div>

          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search (React, Automation, REST...)"
            className="w-full sm:w-80 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-white/20"
          />
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filtered.map((p) => (
            <Card key={p.slug} className="hover:bg-white/10 transition">
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>

              <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{p.summary}</p>

              <div className="mt-5">
                <Link
                  className="text-sm font-semibold text-white hover:text-slate-200"
                  to={`/projects/${p.slug}`}
                >
                  View case study →
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}