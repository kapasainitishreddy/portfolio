import type { FlagshipCaseStudy } from "@/data/flagshipCaseStudies";

export default function EditorialCaseStudy({ project }: { project: FlagshipCaseStudy }) {
  return (
    <details className="editorial-case" id={project.id}>
      <summary className="editorial-case-summary">
        <span className="editorial-label editorial-case-domain">{project.domain}</span>
        <span className="editorial-case-title">{project.short}</span>
        <span className="editorial-case-description">{project.oneLiner}</span>
        <span className="editorial-case-proof">{project.proof[0]}</span>
        <span className="editorial-case-icon" aria-hidden="true" />
      </summary>
      <div className="editorial-case-body">
        <h3>{project.title}</h3>
        <h4 className="editorial-label">System design</h4>
        <ol className="editorial-case-flow">
          {project.systemAnatomy.map((step) => (
            <li key={step.title}>
              <span className="editorial-label">{step.kind}</span>
              <h5>{step.title}</h5>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="editorial-case-notes">
          <div><h4>Problem</h4><p>{project.problem}</p></div>
          <div><h4>Discovery</h4><p>{project.discovery}</p></div>
          <div><h4>Safeguards</h4><ul>{project.controls.map((control) => <li key={control}>{control}</li>)}</ul></div>
          <div><h4>Automation boundaries</h4><p>{project.whyNotEverything}</p></div>
        </div>
        <div className="editorial-case-evidence">
          <div><h4>Outcomes</h4><ul>{project.proof.map((point) => <li key={point}>{point}</li>)}</ul></div>
          <div><h4>Stack</h4><p>{project.stack.join(" · ")}</p></div>
        </div>
      </div>
    </details>
  );
}
