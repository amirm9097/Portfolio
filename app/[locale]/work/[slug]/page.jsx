import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import ProjectImage from "@/components/ProjectImage";
import {
  PROJECT_ORDER,
  getContent,
  getProject
} from "@/lib/content";
import { LOCALES } from "@/lib/site";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PROJECT_ORDER.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const project = getProject(slug, locale);

  if (!project) return {};

  return {
    title: `${project.name} — Amirmahdi Moserzadeh`,
    description: project.description
  };
}

export default async function ProjectPage({ params }) {
  const { locale, slug } = await params;
  const data = getContent(locale);
  const project = getProject(slug, locale);

  if (!project) notFound();

  return (
    <>
      <Header locale={locale} data={data} />

      <main className="casePage">
        <div className="container">
          <Link className="caseBack" href={`/${locale}#projects`}>
            <span>←</span>
            {data.case.back}
          </Link>

          <header className="caseHero">
            <div className="caseMeta">
              <span>{project.number}</span>
              <i>{project.category}</i>
            </div>

            <p>{project.subtitle}</p>
            <h1>{project.name}</h1>
            <strong>{project.description}</strong>

            <div className="caseButtons">
              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="primaryButton"
                >
                  {data.case.live} ↗
                </a>
              ) : null}

              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="secondaryButton"
                >
                  {data.case.source} ↗
                </a>
              ) : null}
            </div>
          </header>

          <ProjectImage
            src={project.cover}
            alt={project.imageAlt}
            number={project.number}
            priority
            className="caseImage"
          />

          <section className="caseSummary">
            <article>
              <span>{data.case.role}</span>
              <strong>{project.role}</strong>
            </article>

            <article>
              <span>{data.case.status}</span>
              <strong>{data.projects.statuses[project.status]}</strong>
            </article>

            <article>
              <span>{data.case.technology}</span>
              <ul>
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </section>

          <section className="caseGrid">
            <article className="caseWide">
              <span>01</span>
              <h2>{data.case.features}</h2>

              <ul className="featureList">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>

            <article>
              <span>02</span>
              <h2>{data.case.challenge}</h2>
              <p>{project.challenge}</p>
            </article>

            <article>
              <span>03</span>
              <h2>{data.case.solution}</h2>
              <p>{project.solution}</p>
            </article>

            <article>
              <span>04</span>
              <h2>{data.case.limits}</h2>
              <p>{project.limits}</p>
            </article>

            <article>
              <span>05</span>
              <h2>{data.case.next}</h2>
              <p>{project.next}</p>
            </article>
          </section>
        </div>
      </main>
    </>
  );
}
