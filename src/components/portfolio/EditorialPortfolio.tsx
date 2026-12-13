import Image from "next/image";
import { buildingItems } from "@/data/building";
import { experience } from "@/data/experience";
import { flagshipCaseStudies } from "@/data/flagshipCaseStudies";
import { featuredBooks } from "@/data/novels";
import { about, hero, site, socials, stackGroups } from "@/data/site";
import { withBasePath } from "@/lib/basePath";
import EditorialCaseStudy from "./EditorialCaseStudy";
import { ArrowIcon } from "./icons";

export default function EditorialPortfolio() {
  const resumeUrl = withBasePath(site.resumeUrl);

  return (
    <div className="editorial-portfolio" id="home">
      <a className="editorial-skip" href="#main">Skip to content</a>
      <header className="editorial-shell editorial-header">
        <a className="editorial-brand" href="#home">
          <span className="editorial-monogram" aria-hidden="true">{site.initials}</span>
          <span>{site.name}</span>
        </a>
        <nav className="editorial-nav" aria-label="Portfolio">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#writing">Writing</a>
        </nav>
        <div className="editorial-header-actions">
          <a className="editorial-resume-link" href={resumeUrl}>Résumé <ArrowIcon className="editorial-outbound" /></a>
          <a className="editorial-button" href="#contact">Get in touch</a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="editorial-shell editorial-hero" aria-labelledby="hero-heading">
          <div className="editorial-hero-copy">
            <h1 id="hero-heading">
              <span>I build AI</span>{" "}
              <span>systems people</span>{" "}
              <em>can rely on.</em>
            </h1>
            <p className="editorial-hero-lede">Forward Deployed Engineer connecting data, APIs, and AI to real workflows.</p>
            <div className="editorial-hero-actions">
              <a className="editorial-button editorial-button-primary" href="#work">Explore selected work</a>
              <a className="editorial-button" href={resumeUrl}>View résumé</a>
            </div>
            <p className="editorial-status">Open to forward-deployed and applied AI roles</p>
          </div>
          <div className="editorial-hero-art">
            <Image src={withBasePath("/media/portfolio-systems.webp")} width={1402} height={1122} priority unoptimized alt="" />
          </div>
        </section>

        <dl className="editorial-shell editorial-outcomes" aria-label="Selected engineering outcomes">
          {hero.proof.map((outcome) => (
            <div key={outcome.label}>
              <dt>{outcome.label}<span className="sr-only"> in {outcome.detail}</span></dt>
              <dd>{outcome.value}</dd>
            </div>
          ))}
        </dl>

        <section className="editorial-shell editorial-work" id="work" aria-labelledby="work-heading">
          <div className="editorial-split-heading">
            <h2 id="work-heading">Selected work</h2>
            <p>Five case studies from AI, data, and operations. Each traces the problem, the system design, and the outcome.</p>
          </div>
          <div className="editorial-case-list">
            {flagshipCaseStudies.map((project) => <EditorialCaseStudy key={project.id} project={project} />)}
          </div>
        </section>

        <section className="editorial-dark" id="experience" aria-labelledby="experience-heading">
          <div className="editorial-shell editorial-reference">
            <h2 id="experience-heading">Experience</h2>
            <div className="editorial-role-list">
              <div className="editorial-role editorial-role-labels editorial-label" aria-hidden="true">
                <span>Role</span><span>Workplace</span><span>Dates</span><span>Focus</span>
              </div>
              {experience.map((role) => (
                <article className="editorial-role" key={`${role.title}-${role.period}`}>
                  <h3>{role.title}</h3>
                  <p>{role.organization}</p>
                  <p className="editorial-role-date">{role.period.replace(" - ", " – ")}</p>
                  <p>{role.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="editorial-shell editorial-reference editorial-systems" id="systems" aria-labelledby="systems-heading">
          <h2 id="systems-heading">Systems</h2>
          <div className="editorial-stack">
            {stackGroups.map((group) => (
              <div key={group.label}>
                <h3>{group.label}</h3>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="editorial-exploring">
            <h3>Currently exploring</h3>
            <p>{buildingItems[0].blurb}, reusable model evaluations, and ways to embed AI in day-to-day operations.</p>
          </div>
        </section>

        <section className="editorial-shell editorial-writing" id="writing" aria-labelledby="writing-heading">
          <p className="editorial-label">Writing</p>
          <h2 id="writing-heading">Fiction is how I study people.</h2>
          <p className="editorial-writing-lede">I write fiction under the pen name Asta. My stories follow ordinary people through difficult choices and their consequences.</p>
          <div className="editorial-books">
            {featuredBooks.map((book) => (
              <article key={book.id}>
                <Image src={withBasePath(book.cover)} alt={`Cover of ${book.title}`} width={256} height={362} unoptimized />
                <h3>{book.title}</h3>
                <p>{book.premise}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="editorial-shell editorial-about" id="about" aria-labelledby="about-heading">
          <div>
            <p className="editorial-label">About</p>
            <h2 id="about-heading">{about.heading}</h2>
          </div>
          <div className="editorial-about-copy">
            <p>{about.paragraphs[0]}</p>
            <p>{about.paragraphs[1]}</p>
          </div>
        </section>

        <section className="editorial-dark" id="contact" aria-labelledby="contact-heading">
          <div className="editorial-shell editorial-contact">
            <div>
              <h2 id="contact-heading">Let’s work together.</h2>
              <p>Get in touch about forward-deployed engineering, applied AI, or a workflow your team needs to improve.</p>
            </div>
            <div className="editorial-contact-links">
              <a href={socials.email}>Email me <ArrowIcon /></a>
              <a href={socials.linkedin}>LinkedIn <ArrowIcon /></a>
              <a href={socials.github}>GitHub <ArrowIcon /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="editorial-shell editorial-footer">
        <a href="#home">{site.name}</a>
        <a href={withBasePath("/retro/")}>Retro edition <ArrowIcon className="editorial-outbound" /></a>
      </footer>
    </div>
  );
}
