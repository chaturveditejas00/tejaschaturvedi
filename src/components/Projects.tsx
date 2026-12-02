import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { usePointerFine } from '../hooks/usePointerFine';

function ProjectPreview({ type }: { type: ProjectItem['previewType'] }) {
  if (type === 'portfolio') {
    return (
      <div className="project-preview" aria-hidden="true">
        <div className="preview-topbar">
          <div className="preview-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="preview-tag">react · ts · vite</span>
        </div>
        <div className="preview-arch">
          <div className="preview-node preview-node--active">
            <span className="preview-node-title">App.tsx</span>
            <span className="preview-node-meta">9 sections</span>
          </div>
          <div className="preview-pulse-line" />
          <div className="preview-node">
            <span className="preview-node-title">tokens.css</span>
            <span className="preview-node-meta">CSS grid + motion</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-preview" aria-hidden="true">
      <div className="preview-topbar">
        <div className="preview-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="preview-tag">php · mysql · chart.js</span>
      </div>
      <div className="preview-hotel-rows">
        <div className="preview-hotel-row">
          <span className="preview-hotel-room">Suite 204 · Full Board</span>
          <span className="preview-hotel-status">Checked in</span>
        </div>
        <div className="preview-hotel-row">
          <span className="preview-hotel-room">Invoice #1042 · Auto Rate</span>
          <span className="preview-hotel-status preview-hotel-status--muted">Paid</span>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const isFine = usePointerFine();

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!isFine) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <p className="section-label">Selected Work</p>
        <h2 id="projects-heading" className="section-heading">
          Projects
        </h2>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="project-card" onPointerMove={handlePointerMove}>
              <ProjectPreview type={project.previewType} />

              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-name">{project.name}</h3>
                  <span className="project-year">{project.year}</span>
                </div>

                <dl className="project-dl">
                  <dt>Problem</dt>
                  <dd>{project.problem}</dd>
                  <dt>Built</dt>
                  <dd>{project.built}</dd>
                  <dt>Tech</dt>
                  <dd>
                    <div className="project-chips">
                      {project.tech.map((item) => (
                        <span key={item} className="chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </dd>
                  <dt>Learned</dt>
                  <dd>{project.learned}</dd>
                </dl>

                <div className="project-footer">
                  <a
                    href={project.githubUrl}
                    className="project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub repository for ${project.name}`}
                  >
                    <span>GitHub</span>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.75}
                      className="project-link-icon"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
