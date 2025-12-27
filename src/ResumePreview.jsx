import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import './Resume.css';

export default function ResumePreview({ data }) {
  const resumeRef = useRef();

  const handlePrint = useReactToPrint({
    contentRef: resumeRef,
    documentTitle: `${data.name.replace(/\s+/g, '_')}_Resume`,
  });

  const page1Experience = data.experience.filter(exp => exp.page === 1);
  const page2Experience = data.experience.filter(exp => exp.page === 2);

  return (
    <div className="preview-panel">
      <div className="preview-header">
        <h2>Preview</h2>
        <button className="btn-download" onClick={handlePrint}>
          Download PDF
        </button>
      </div>

      <div className="preview-scroll">
        <div ref={resumeRef} className="resume-container">
          {/* Page 1 */}
          <div className="page">
            <div className="name">{data.name}</div>
            <div className="contact">
              {data.contact.location} • {data.contact.phone} • {data.contact.email}
            </div>

            <div className="section-header">Summary</div>
            <p className="summary" dangerouslySetInnerHTML={{ __html: data.summary }} />

            <div className="section-header">Technical Skills</div>
            {data.skills.map((skill, i) => (
              <div key={i}>
                <div className="skill-category">{skill.category}</div>
                <div className="skill-text">{skill.items}</div>
              </div>
            ))}

            <div className="section-header">Experience</div>
            {page1Experience.map((exp, i) => (
              <Experience key={i} exp={exp} />
            ))}
          </div>

          {/* Page 2 */}
          <div className="page">
            <div className="section-header no-margin">Experience (Continued)</div>
            {page2Experience.map((exp, i) => (
              <Experience key={i} exp={exp} />
            ))}

            <div className="section-header">Education</div>
            {data.education.map((edu, i) => (
              <p key={i} className="education-line">
                <strong>{edu.degree}</strong> — {edu.institution}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Experience({ exp }) {
  return (
    <>
      <div className="job-title">{exp.title}</div>
      <div className="company">
        <span>{exp.company} — {exp.location}</span>
        <span>{exp.duration}</span>
      </div>
      <p className="role-overview" dangerouslySetInnerHTML={{ __html: exp.overview }} />
      <div className="project-subheader">{exp.projectsHeader}</div>
      {exp.projects.map((proj, i) => (
        <div key={i}>
          <div className="project-title">{proj.name}</div>
          {proj.bullets.map((bullet, j) => (
            <div key={j} className="bullet-item">• {bullet}</div>
          ))}
        </div>
      ))}
    </>
  );
}
