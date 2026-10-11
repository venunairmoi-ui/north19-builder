import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

type Section = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: Section[];
}) {
  return (
    <div className="placeholder-page page-container">
      <div className="eyebrow">
        <span className="eyebrow-rule" />
        North19
      </div>
      <h1>{title}</h1>
      <p className="placeholder-message">{intro}</p>
      <div className="legal-content">
        <p className="legal-updated">Last updated: {updated}</p>
        {sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.list && (
              <ul>
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
      <div className="placeholder-bottom">
        <Link to="/">
          <ArrowLeft size={17} /> Back to North19
        </Link>
      </div>
    </div>
  );
}
