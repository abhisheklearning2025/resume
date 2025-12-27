import { useState } from 'react';
import RichTextEditor from './RichTextEditor';
import SkillTags from './SkillTags';
import './Editor.css';

const STEPS = [
  { id: 'personal', label: 'Personal Info' },
  { id: 'summary', label: 'Summary' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
];

export default function Editor({ data, setData }) {
  const [currentStep, setCurrentStep] = useState(0);

  const updateField = (field, value) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const updateContact = (field, value) => {
    setData(prev => ({
      ...prev,
      contact: { ...prev.contact, [field]: value }
    }));
  };

  const updateSkill = (index, field, value) => {
    setData(prev => ({
      ...prev,
      skills: prev.skills.map((skill, i) =>
        i === index ? { ...skill, [field]: value } : skill
      )
    }));
  };

  const addSkill = () => {
    setData(prev => ({
      ...prev,
      skills: [...prev.skills, { category: '', items: '' }]
    }));
  };

  const removeSkill = (index) => {
    setData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const updateExperience = (index, field, value) => {
    setData(prev => ({
      ...prev,
      experience: prev.experience.map((exp, i) =>
        i === index ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const updateProject = (expIndex, projIndex, field, value) => {
    setData(prev => ({
      ...prev,
      experience: prev.experience.map((exp, i) =>
        i === expIndex ? {
          ...exp,
          projects: exp.projects.map((proj, j) =>
            j === projIndex ? { ...proj, [field]: value } : proj
          )
        } : exp
      )
    }));
  };

  const updateBullet = (expIndex, projIndex, bulletIndex, value) => {
    setData(prev => ({
      ...prev,
      experience: prev.experience.map((exp, i) =>
        i === expIndex ? {
          ...exp,
          projects: exp.projects.map((proj, j) =>
            j === projIndex ? {
              ...proj,
              bullets: proj.bullets.map((b, k) => k === bulletIndex ? value : b)
            } : proj
          )
        } : exp
      )
    }));
  };

  const addBullet = (expIndex, projIndex) => {
    setData(prev => ({
      ...prev,
      experience: prev.experience.map((exp, i) =>
        i === expIndex ? {
          ...exp,
          projects: exp.projects.map((proj, j) =>
            j === projIndex ? { ...proj, bullets: [...proj.bullets, ''] } : proj
          )
        } : exp
      )
    }));
  };

  const removeBullet = (expIndex, projIndex, bulletIndex) => {
    setData(prev => ({
      ...prev,
      experience: prev.experience.map((exp, i) =>
        i === expIndex ? {
          ...exp,
          projects: exp.projects.map((proj, j) =>
            j === projIndex ? {
              ...proj,
              bullets: proj.bullets.filter((_, k) => k !== bulletIndex)
            } : proj
          )
        } : exp
      )
    }));
  };

  const addProject = (expIndex) => {
    setData(prev => ({
      ...prev,
      experience: prev.experience.map((exp, i) =>
        i === expIndex ? {
          ...exp,
          projects: [...exp.projects, { name: '', bullets: [''] }]
        } : exp
      )
    }));
  };

  const removeProject = (expIndex, projIndex) => {
    setData(prev => ({
      ...prev,
      experience: prev.experience.map((exp, i) =>
        i === expIndex ? {
          ...exp,
          projects: exp.projects.filter((_, j) => j !== projIndex)
        } : exp
      )
    }));
  };

  const addExperience = () => {
    setData(prev => ({
      ...prev,
      experience: [...prev.experience, {
        title: '',
        company: '',
        location: '',
        duration: '',
        overview: '',
        projectsHeader: 'Key Projects',
        projects: [{ name: '', bullets: [''] }],
        page: 2
      }]
    }));
  };

  const removeExperience = (index) => {
    setData(prev => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index)
    }));
  };

  const updateEducation = (index, field, value) => {
    setData(prev => ({
      ...prev,
      education: prev.education.map((edu, i) =>
        i === index ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const addEducation = () => {
    setData(prev => ({
      ...prev,
      education: [...prev.education, { degree: '', institution: '' }]
    }));
  };

  const removeEducation = (index) => {
    setData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  const renderStep = () => {
    switch (STEPS[currentStep].id) {
      case 'personal':
        return (
          <div className="step-content">
            <h3>Personal Information</h3>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                value={data.name}
                onChange={(e) => updateField('name', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                value={data.contact.location}
                onChange={(e) => updateContact('location', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                type="text"
                value={data.contact.phone}
                onChange={(e) => updateContact('phone', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={data.contact.email}
                onChange={(e) => updateContact('email', e.target.value)}
              />
            </div>
          </div>
        );

      case 'summary':
        return (
          <div className="step-content">
            <h3>Professional Summary</h3>
            <div className="form-group">
              <label>Summary</label>
              <RichTextEditor
                value={data.summary}
                onChange={(value) => updateField('summary', value)}
                rows={8}
              />
            </div>
          </div>
        );

      case 'skills':
        return (
          <div className="step-content">
            <h3>Technical Skills</h3>
            {data.skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <div className="item-header">
                  <span>Skill Category {index + 1}</span>
                  <button className="btn-remove" onClick={() => removeSkill(index)}>Remove</button>
                </div>
                <div className="form-group">
                  <label>Category Name</label>
                  <input
                    type="text"
                    value={skill.category}
                    onChange={(e) => updateSkill(index, 'category', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Skills</label>
                  <SkillTags
                    value={skill.items}
                    onChange={(value) => updateSkill(index, 'items', value)}
                  />
                </div>
              </div>
            ))}
            <button className="btn-add" onClick={addSkill}>+ Add Skill Category</button>
          </div>
        );

      case 'experience':
        return (
          <div className="step-content">
            <h3>Work Experience</h3>
            {data.experience.map((exp, expIndex) => (
              <div key={expIndex} className="experience-item">
                <div className="item-header">
                  <span>Experience {expIndex + 1}</span>
                  <button className="btn-remove" onClick={() => removeExperience(expIndex)}>Remove</button>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Job Title</label>
                    <input
                      type="text"
                      value={exp.title}
                      onChange={(e) => updateExperience(expIndex, 'title', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Page</label>
                    <select
                      value={exp.page}
                      onChange={(e) => updateExperience(expIndex, 'page', parseInt(e.target.value))}
                    >
                      <option value={1}>Page 1</option>
                      <option value={2}>Page 2</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Company</label>
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) => updateExperience(expIndex, 'company', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Location</label>
                    <input
                      type="text"
                      value={exp.location}
                      onChange={(e) => updateExperience(expIndex, 'location', e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Duration</label>
                  <input
                    type="text"
                    value={exp.duration}
                    onChange={(e) => updateExperience(expIndex, 'duration', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Overview</label>
                  <RichTextEditor
                    value={exp.overview}
                    onChange={(value) => updateExperience(expIndex, 'overview', value)}
                    rows={3}
                  />
                </div>
                <div className="form-group">
                  <label>Projects Header</label>
                  <input
                    type="text"
                    value={exp.projectsHeader}
                    onChange={(e) => updateExperience(expIndex, 'projectsHeader', e.target.value)}
                  />
                </div>

                <div className="projects-section">
                  <h4>Projects</h4>
                  {exp.projects.map((proj, projIndex) => (
                    <div key={projIndex} className="project-item">
                      <div className="item-header">
                        <span>Project {projIndex + 1}</span>
                        <button className="btn-remove-sm" onClick={() => removeProject(expIndex, projIndex)}>×</button>
                      </div>
                      <div className="form-group">
                        <label>Project Name</label>
                        <input
                          type="text"
                          value={proj.name}
                          onChange={(e) => updateProject(expIndex, projIndex, 'name', e.target.value)}
                        />
                      </div>
                      <div className="bullets-section">
                        <label>Bullet Points</label>
                        {proj.bullets.map((bullet, bulletIndex) => (
                          <div key={bulletIndex} className="bullet-row">
                            <input
                              type="text"
                              value={bullet}
                              onChange={(e) => updateBullet(expIndex, projIndex, bulletIndex, e.target.value)}
                            />
                            <button className="btn-remove-sm" onClick={() => removeBullet(expIndex, projIndex, bulletIndex)}>×</button>
                          </div>
                        ))}
                        <button className="btn-add-sm" onClick={() => addBullet(expIndex, projIndex)}>+ Add Bullet</button>
                      </div>
                    </div>
                  ))}
                  <button className="btn-add-sm" onClick={() => addProject(expIndex)}>+ Add Project</button>
                </div>
              </div>
            ))}
            <button className="btn-add" onClick={addExperience}>+ Add Experience</button>
          </div>
        );

      case 'education':
        return (
          <div className="step-content">
            <h3>Education</h3>
            {data.education.map((edu, index) => (
              <div key={index} className="education-item">
                <div className="item-header">
                  <span>Education {index + 1}</span>
                  <button className="btn-remove" onClick={() => removeEducation(index)}>Remove</button>
                </div>
                <div className="form-group">
                  <label>Degree</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Institution</label>
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                  />
                </div>
              </div>
            ))}
            <button className="btn-add" onClick={addEducation}>+ Add Education</button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="editor">
      <div className="steps-nav">
        {STEPS.map((step, index) => (
          <button
            key={step.id}
            className={`step-btn ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
            onClick={() => setCurrentStep(index)}
          >
            <span className="step-number">{index + 1}</span>
            <span className="step-label">{step.label}</span>
          </button>
        ))}
      </div>

      <div className="step-container">
        {renderStep()}
      </div>

      <div className="step-navigation">
        <button
          className="btn-nav"
          disabled={currentStep === 0}
          onClick={() => setCurrentStep(prev => prev - 1)}
        >
          Previous
        </button>
        <button
          className="btn-nav btn-primary"
          disabled={currentStep === STEPS.length - 1}
          onClick={() => setCurrentStep(prev => prev + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
