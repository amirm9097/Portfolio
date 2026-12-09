import Link from "next/link";
import Logo from "./Logo";
import ProjectImage from "./ProjectImage";
import {
  PROJECT_ORDER,
  projects
} from "@/lib/content";
import { PERSON } from "@/lib/site";

function SectionHeading({ eyebrow, title, intro }) {
  return (
    <header className="sectionHeading">
      <p>{eyebrow}</p>
      <h2>{title}</h2>
      {intro ? <span>{intro}</span> : null}
    </header>
  );
}

export default function HomeSections({ locale, data }) {
  return (
    <>
      <section id="projects" className="siteSection projectsSection">
        <div className="container">
          <SectionHeading
            eyebrow={data.projects.eyebrow}
            title={data.projects.title}
            intro={data.projects.intro}
          />

          <div className="projectList">
            {PROJECT_ORDER.map((slug, index) => {
              const project = projects[slug];
              const copy = project[locale];

              return (
                <article className="projectCard" key={slug}>
                  <Link
                    className="projectVisualLink"
                    href={`/${locale}/work/${slug}`}
                  >
                    <ProjectImage
                      src={project.cover}
                      alt={copy.imageAlt}
                      number={project.number}
                      priority={index === 0}
                    />
                  </Link>

                  <div className="projectContent">
                    <div className="projectMeta">
                      <span>{project.number}</span>
                      <i className={`status status-${project.status}`}>
                        {data.projects.statuses[project.status]}
                      </i>
                    </div>

                    <p>{copy.category}</p>
                    <h3>{copy.name}</h3>
                    <strong>{copy.subtitle}</strong>
                    <span>{copy.description}</span>

                    <ul>
                      {project.stack.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div className="projectActions">
                      <Link href={`/${locale}/work/${slug}`}>
                        {data.projects.open}
                        <span>↗</span>
                      </Link>

                      {project.live ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {data.projects.live}
                        </a>
                      ) : null}

                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {data.projects.source}
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="about" className="siteSection aboutSection">
        <div className="container">
          <SectionHeading
            eyebrow={data.about.eyebrow}
            title={data.about.title}
          />

          <div className="aboutGrid">
            <div className="aboutObject" aria-hidden="true">
              <div className="aboutCore">
                <span>AM</span>
              </div>
              <i />
              <i />
              <i />
            </div>

            <div className="aboutText">
              {data.about.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              <aside>{data.about.note}</aside>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="siteSection skillsSection">
        <div className="container">
          <SectionHeading
            eyebrow={data.skills.eyebrow}
            title={data.skills.title}
          />

          <div className="skillsGrid">
            {data.skills.groups.map(([title, items], index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>

                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="direction" className="siteSection directionSection">
        <div className="container">
          <SectionHeading
            eyebrow={data.direction.eyebrow}
            title={data.direction.title}
          />

          <div className="directionList">
            {data.direction.items.map(([title, text], index) => (
              <article key={title}>
                <span>0{index + 1}</span>

                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="siteSection contactSection">
        <div className="container">
          <div className="contactPanel">
            <div>
              <p>{data.contact.eyebrow}</p>
              <h2>{data.contact.title}</h2>
              <span>{data.contact.text}</span>
            </div>

            <div className="contactLinks">
              <a href={`mailto:${PERSON.email}`}>
                <span>{data.contact.email}</span>
                <strong>{PERSON.email}</strong>
                <i>↗</i>
              </a>

              <a
                href={PERSON.github}
                target="_blank"
                rel="noreferrer"
              >
                <span>{data.contact.github}</span>
                <strong>@amirm9097</strong>
                <i>↗</i>
              </a>

              <a
                href={PERSON.codeforces}
                target="_blank"
                rel="noreferrer"
              >
                <span>{data.contact.codeforces}</span>
                <strong>A.MSR</strong>
                <i>↗</i>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="siteFooter">
        <div className="container">
          <Logo showName={false} />
          <p>© {new Date().getFullYear()} Amirmahdi Moserzadeh</p>
          <a href="#top">↑</a>
        </div>
      </footer>
    </>
  );
}
