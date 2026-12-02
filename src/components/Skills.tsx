import { SKILL_GROUPS } from '../data/portfolio';

export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <p className="section-label">Skills</p>
        <h2 id="skills-heading" className="section-heading">
          What I work with
        </h2>
        <p className="skills-intro">
          Theory matters, but I learn the most when I build, break, and ship real features.
        </p>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="skill-card">
              <h3 className="skill-card-title">{group.category}</h3>
              <div className="skill-chips">
                {group.items.map((item) => (
                  <span key={item} className="skill-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="skills-soft">
          Teamwork, clear communication, problem solving, and attention to detail.
        </p>
      </div>
    </section>
  );
}
