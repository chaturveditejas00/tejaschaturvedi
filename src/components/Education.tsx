import { EDUCATION_ITEMS } from '../data/portfolio';

export function Education() {
  return (
    <section className="section" id="education" aria-labelledby="edu-heading">
      <div className="container">
        <p className="section-label">Education</p>
        <h2 id="edu-heading" className="section-heading">
          Where I&apos;ve studied
        </h2>

        <div className="edu-timeline">
          {EDUCATION_ITEMS.map((item) => (
            <div key={item.institution} className="edu-item">
              <div className="edu-top">
                <p className="edu-institution">{item.institution}</p>
                <span className="edu-years">{item.years}</span>
              </div>
              <p className="edu-degree">{item.degree}</p>
              <p className="edu-location">{item.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
