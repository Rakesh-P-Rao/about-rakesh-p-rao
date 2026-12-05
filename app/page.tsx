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
            I build front ends with React, Next.js and TypeScript.
            <br />
            I implement the functionality, connect it to APIs, and turn Figma
            designs into documented, responsive components.
          </p>
          <p className="actions">
            <a className="btn primary" href={`mailto:${profile.email}`}>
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
            I am a software engineer and front-end developer who builds
            fast, accessible and responsive web interfaces with React.js, Next.js, TypeScript,
            HTML and CSS. I turn Figma designs into reusable Storybook
            components and connect them to data through BFF layers and a
            headless CMS like Contentstack.
          </p>
          <p className="about">
            I also work on the back end with Node.js, Express.js and NestJS,
            and I am comfortable with micro frontend architecture, Git,
            Postman and Azure DevOps.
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