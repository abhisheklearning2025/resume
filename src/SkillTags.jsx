import { useState } from 'react';
import './SkillTags.css';

export default function SkillTags({ value, onChange }) {
  const [inputValue, setInputValue] = useState('');

  // Parse skills from the bullet-separated string
  const skills = value
    ? value.split('•').map(s => s.trim()).filter(Boolean)
    : [];

  const addSkill = () => {
    const trimmed = inputValue.trim();
    if (trimmed && !skills.includes(trimmed)) {
      const newSkills = [...skills, trimmed];
      onChange(newSkills.join(' • '));
      setInputValue('');
    }
  };

  const removeSkill = (index) => {
    const newSkills = skills.filter((_, i) => i !== index);
    onChange(newSkills.join(' • '));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="skill-tags">
      <div className="tags-container">
        {skills.map((skill, index) => (
          <span key={index} className="skill-tag">
            {skill}
            <button type="button" onClick={() => removeSkill(index)}>×</button>
          </span>
        ))}
      </div>
      <div className="tag-input-row">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a skill and press Enter"
        />
        <button type="button" className="btn-add-tag" onClick={addSkill}>Add</button>
      </div>
    </div>
  );
}
