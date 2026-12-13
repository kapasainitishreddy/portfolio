import { flagshipCaseStudies } from "@/data/flagshipCaseStudies";
import { socials } from "@/data/site";
import { ArrowIcon } from "./icons";

const capabilities = [
  {
    title: "Embedded delivery",
    description: "I sit with the people who do the work, map the real workflow, and ship a small version they can try before we expand it.",
    caseId: "onboarding-agent",
  },
  {
    title: "Data and integrations",
    description: "I connect tools and data sources with validation, reconciliation, and alerts so teams can trust the numbers they use.",
    caseId: "ops-pipeline",
  },
  {
    title: "AI evaluation and safeguards",
    description: "I test model outputs against approved evidence and design clear handoffs for decisions that need human review.",
    caseId: "support-copilot",
  },
  {
    title: "Production handoff",
    description: "I leave teams with logs, runbooks, and clear ownership so they can operate and extend what ships.",
    caseId: "governance-stack",
  },
];

export default function GeneralOverview() {
  return (
    <>
      <div className="portfolio-general-intro">
        <h2 id="general-heading">General</h2>
        <p>I turn unclear workflows into AI and data systems that teams can run, inspect, and improve.</p>
        <ul className="portfolio-general-links">
          <li><a href={`${socials.github}?tab=repositories`}>Open source on GitHub <ArrowIcon className="portfolio-external-arrow" /></a></li>
          <li><a href="#systems">Skills &amp; tools <ArrowIcon /></a></li>
        </ul>
      </div>
      <ul className="portfolio-capabilities">
        {capabilities.map(({ title, description, caseId }) => {
          const example = flagshipCaseStudies.find((project) => project.id === caseId);
          return (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
              {example && <a href={`#${example.id}`} data-case-link>{example.short} <ArrowIcon /></a>}
            </li>
          );
        })}
      </ul>
    </>
  );
}
