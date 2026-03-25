import Container from "../components/layout/Container.jsx";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import { profile } from "../data/profile.js";

export default function Contact() {
  return (
    <section className="py-10 sm:py-14">
      <Container>
        <h1 className="text-2xl font-semibold">Contact</h1>
        <p className="mt-2 text-slate-300">
          Reach out directly or send a message.
        </p>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <Card>
            <div className="space-y-2 text-sm text-slate-300">
              <div>
                <span className="text-slate-400">Email:</span> {profile.email}
              </div>
              <div>
                <span className="text-slate-400">Phone:</span> {profile.phone}
              </div>
              <div>
                <span className="text-slate-400">Location:</span>{" "}
                {profile.location}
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

          <Card>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Wire this to EmailJS / Formspree later.");
              }}
              className="space-y-4"
            >
              <input
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-white/20"
                placeholder="Your name"
                required
              />
              <input
                type="email"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-white/20"
                placeholder="Email"
                required
              />
              <textarea
                rows="5"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-white/20"
                placeholder="Message"
                required
              />
              <Button type="submit">Send</Button>
            </form>
          </Card>
        </div>
      </Container>
    </section>
  );
}
