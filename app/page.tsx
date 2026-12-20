import { profile, projects, skills, training } from "./data";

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
            Software engineer and front-end developer building scalable,
            user-focused web applications.
            <br />
            I turn Figma designs into reusable, responsive components,
            integrate them with APIs and CMS content, and extend BFF endpoints
            as features require.
          </p>
          <p className="actions">
            <a
              className="btn primary"
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Email me
            </a>
            <a className="btn" href={`${base}${profile.resume}`} download>
              Download resume
            </a>
          </p>

          <dl className="details" aria-label="Details">
            <div>
              <dt>Role</dt>
              <dd>{profile.role}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>{profile.stack}</dd>
            </div>
          </dl>

          <p className="about">
            My day-to-day stack is React.js, Next.js, TypeScript, HTML and CSS,
            with Storybook for components and Contentstack as the CMS. On the
            back end I add and update NestJS endpoints for BFF layers, write
            Node.js and Express.js APIs when a feature needs them, and work
            with Git, Postman and Azure DevOps.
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
          <h2>Education and training</h2>
          <p>
            B.E. in Computer Science and Engineering, Global Academy of
            Technology, Bengaluru. Graduated 2022.
          </p>
          <dl className="skills">
            {training.map((t) => (
              <div key={t.title}>
                <dt>{t.date}</dt>
                <dd>
                  {t.title}.{t.note ? ` ${t.note}` : ""}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <footer>
          <p>
            Get in touch at{" "}
            <a href={`mailto:${profile.email}`}>{profile.email}</a> or on{" "}
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            .
          </p>
        </footer>
      </main>
    </div>
  );
}