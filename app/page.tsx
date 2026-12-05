import { profile, projects, skills } from "./data";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nav = [
  { href: "#overview", label: "Overview" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
];

export default function Home() {
  return (
    <div className="shell">
      <aside className="side">
        <p className="side-name">{profile.name}</p>
        <nav aria-label="Sections">
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <main>
        <section id="overview" className="hero">
          <h1>{profile.name}</h1>
          <p className="lede">
            I build e-commerce front ends with React, Next.js and TypeScript,
            and turn Figma designs into documented, responsive components.
          </p>
          <p className="actions">
            <a className="btn primary" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <a className="btn" href={`${base}${profile.resume}`}>
              Download resume
            </a>
          </p>

          <dl className="details" aria-label="Details">
            <div>
              <dt>Role</dt>
              <dd>{profile.role}</dd>
            </div>
            <div>
              <dt>Company</dt>
              <dd>{profile.company}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Since</dt>
              <dd>{profile.since}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>{profile.stack}</dd>
            </div>
          </dl>

          <p className="about">
            Since February 2024 I have worked on storefront features for
            e-commerce clients, mostly in React.js with Node.js and Express.js
            behind them. I care about components that are easy to reuse and
            easy to read, and I am now working with Next.js and micro frontend
            architecture.
          </p>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <ol className="timeline">
            {projects.map((p) => (
              <li key={p.title}>
                <p className="when">{p.date}</p>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <ul className="tags">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="education">
          <h2>Education and certification</h2>
          <p>
            B.E. in Computer Science and Engineering, Global Academy of
            Technology, Bengaluru. Graduated 2022.
          </p>
          <p>Salesforce B2C Commerce Cloud Developer certification.</p>
        </section>

        <footer>
          <p>
            Get in touch at{" "}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>.
          </p>
        </footer>
      </main>
    </div>
  );
}
