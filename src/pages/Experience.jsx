import Container from "../components/layout/Container.jsx";
import Card from "../components/ui/Card.jsx";
import { experience } from "../data/experience.js";

export default function Experience() {
  return (
    <section className="py-10 sm:py-14">
      <Container>
        <h1 className="text-2xl font-semibold">Experience</h1>
        <p className="mt-2 text-slate-300">
          Professional roles and key contributions.
        </p>

        <div className="mt-8 space-y-5">
          {experience.map((e) => (
            <Card key={`${e.company}-${e.period}`}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-lg font-semibold">{e.role}</div>
                  <div className="text-sm text-slate-300">
                    {e.company} • {e.location}
                  </div>
                </div>
                <div className="text-sm text-slate-400">{e.period}</div>
              </div>

              <ul className="mt-4 space-y-2 text-sm text-slate-200">
                {e.points.map((p) => (
                  <li key={p}>• {p}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
