import Container from "../components/layout/Container.jsx";
import Card from "../components/ui/Card.jsx";
import Badge from "../components/ui/Badge.jsx";
import { profile } from "../data/profile.js";
import { skills } from "../data/skills.js";

export default function About() {
  return (
    <section className="py-10 sm:py-14">
      <Container>
        <h1 className="text-2xl font-semibold">About</h1>
        <p className="mt-3 max-w-3xl text-slate-300">{profile.summary}</p>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <h2 className="text-lg font-semibold">Core Strengths</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              <li>• Complex dashboards and analytics views</li>
              <li>• Automation workflows and rule-based UI</li>
              <li>• Advanced filtering, pagination, bulk actions</li>
              <li>• REST API integration and async UI flows</li>
              <li>• Reusable component architecture</li>
            </ul>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold">Details</h2>
            <div className="mt-3 space-y-2 text-sm text-slate-300">
              <div>
                <span className="text-slate-400">Location:</span> {profile.location}
              </div>
              <div>
                <span className="text-slate-400">Email:</span> {profile.email}
              </div>
              <div>
                <span className="text-slate-400">Phone:</span> {profile.phone}
              </div>
              <a
                className="inline-block text-white hover:text-slate-200"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn →
              </a>
            </div>
          </Card>
        </div>

        <h2 className="mt-10 text-xl font-semibold">Skills</h2>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {skills.map((g) => (
            <Card key={g.group}>
              <h3 className="font-semibold">{g.group}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}