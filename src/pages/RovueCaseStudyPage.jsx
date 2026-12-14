import { SiteFooter } from '../components/SiteFooter';
import { SiteNav } from '../components/SiteNav';
import { PROJECTS, ROVUE_CASE_STUDY_CONTENT } from '../data/siteContent';

function SightlinePipelineDiagram({ steps }) {
  const boxWidth = 172;
  const gap = 22;
  const startX = 16;
  const totalWidth = startX * 2 + steps.length * boxWidth + (steps.length - 1) * gap;

  return (
    <figure className="case-study-diagram">
      <svg
        viewBox={`0 0 ${totalWidth} 128`}
        role="img"
        aria-labelledby="rovue-diagram-title"
        className="case-study-svg"
      >
        <title id="rovue-diagram-title">
          Rovue Sightline Check pipeline: Venue Layout, DiagonalOnly Split, Obstacle BVH, 11-Ray
          Sightline Eval, and Heatmap &amp; Seat View
        </title>
        <defs>
          <marker
            id="rovue-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
          </marker>
        </defs>

        {steps.map((item, idx) => {
          const x = startX + idx * (boxWidth + gap);
          const y = 20;
          const height = 84;
          const nextX = x + boxWidth + gap;

          return (
            <g key={item.step}>
              <rect
                x={x}
                y={y}
                width={boxWidth}
                height={height}
                rx="12"
                fill="rgba(15, 23, 42, 0.9)"
                stroke="#38bdf8"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />
              <text
                x={x + boxWidth / 2}
                y={y + 34}
                textAnchor="middle"
                fill="#f8fafc"
                fontSize="13"
                fontWeight="700"
              >
                {item.step}
              </text>
              <text
                x={x + boxWidth / 2}
                y={y + 57}
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="11"
              >
                {item.detail}
              </text>
              {idx < steps.length - 1 && (
                <line
                  x1={x + boxWidth + 3}
                  y1={y + height / 2}
                  x2={nextX - 5}
                  y2={y + height / 2}
                  stroke="#38bdf8"
                  strokeWidth="1.75"
                  markerEnd="url(#rovue-arrow)"
                />
              )}
            </g>
          );
        })}
      </svg>
      <figcaption className="case-study-caption">
        Sightline Check data flow: subdividing non-axis-aligned walls into &le; 1.0 m segments keeps
        ray origins outside broadphase wall AABBs before evaluating 11 rays per seat.
      </figcaption>
    </figure>
  );
}

export function RovueCaseStudyPage() {
  const rovue = PROJECTS.find((p) => p.id === 'rovue');

  return (
    <>
      <SiteNav currentPage="rovue" />

      <main className="content static-page">
        <header className="static-page-header">
          <span className="hero-eyebrow">{ROVUE_CASE_STUDY_CONTENT.eyebrow}</span>
          <h1>{ROVUE_CASE_STUDY_CONTENT.title}</h1>
          <p className="static-lead">{ROVUE_CASE_STUDY_CONTENT.lead}</p>

          {rovue?.tags?.length > 0 && (
            <div className="project-tags">
              {rovue.tags.map((tag) => (
                <span className="tag-pill" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        <div className="static-stack">
          <section className="static-card">
            <h2>Project Context &amp; Ownership</h2>
            <dl className="contact-dl">
              {ROVUE_CASE_STUDY_CONTENT.metadata.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="static-card">
            <h2>Engine &amp; Sightline Tool Preview</h2>
            <div className="case-study-media">
              <video
                className="case-study-video"
                src="/media/rovue.mp4"
                poster="/media/rovue-poster.png"
                controls
                playsInline
                preload="metadata"
              />
            </div>
          </section>

          <section className="static-card">
            <h2>{ROVUE_CASE_STUDY_CONTENT.problem.heading}</h2>
            {ROVUE_CASE_STUDY_CONTENT.problem.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </section>

          <section className="static-card">
            <h2>{ROVUE_CASE_STUDY_CONTENT.approach.heading}</h2>
            {ROVUE_CASE_STUDY_CONTENT.approach.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
            <SightlinePipelineDiagram steps={ROVUE_CASE_STUDY_CONTENT.approach.diagramSteps} />
          </section>

          <section className="static-card">
            <h2>{ROVUE_CASE_STUDY_CONTENT.benchmarks.heading}</h2>
            <p>{ROVUE_CASE_STUDY_CONTENT.benchmarks.intro}</p>
            <figure className="case-study-capture">
              <img
                src={ROVUE_CASE_STUDY_CONTENT.benchmarks.image}
                alt={ROVUE_CASE_STUDY_CONTENT.benchmarks.alt}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="case-study-caption">
                {ROVUE_CASE_STUDY_CONTENT.benchmarks.caption}
              </figcaption>
            </figure>
            <div className="case-study-table-wrap">
              <table className="case-study-table">
                <thead>
                  <tr>
                    <th scope="col">Metric</th>
                    <th scope="col">Unsubdivided (None)</th>
                    <th scope="col">Subdivided (DiagonalOnly)</th>
                    <th scope="col">Delta</th>
                  </tr>
                </thead>
                <tbody>
                  {ROVUE_CASE_STUDY_CONTENT.benchmarks.rows.map((row) => (
                    <tr key={row.metric}>
                      <td>{row.metric}</td>
                      <td>{row.before}</td>
                      <td>{row.after}</td>
                      <td>{row.delta}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="static-card">
            <h2>{ROVUE_CASE_STUDY_CONTENT.frameTimeCapture.heading}</h2>
            <p>{ROVUE_CASE_STUDY_CONTENT.frameTimeCapture.intro}</p>
            <dl className="contact-dl case-study-summary-dl">
              {ROVUE_CASE_STUDY_CONTENT.frameTimeCapture.summary.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
            <figure className="case-study-capture">
              <img
                src={ROVUE_CASE_STUDY_CONTENT.frameTimeCapture.image}
                alt={ROVUE_CASE_STUDY_CONTENT.frameTimeCapture.alt}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="case-study-caption">
                {ROVUE_CASE_STUDY_CONTENT.frameTimeCapture.caption}
              </figcaption>
            </figure>
            <div className="case-study-table-wrap">
              <table className="case-study-table">
                <thead>
                  <tr>
                    <th scope="col">Vulkan Render Pass</th>
                    <th scope="col">GPU Time</th>
                  </tr>
                </thead>
                <tbody>
                  {ROVUE_CASE_STUDY_CONTENT.frameTimeCapture.passes.map((row) => (
                    <tr key={row.pass}>
                      <td>{row.pass}</td>
                      <td>{row.gpuTime}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="static-card">
            <h2>{ROVUE_CASE_STUDY_CONTENT.alternatives.heading}</h2>
            <ul className="static-list">
              {ROVUE_CASE_STUDY_CONTENT.alternatives.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="static-card">
            <h2>{ROVUE_CASE_STUDY_CONTENT.otherContributions.heading}</h2>
            <ul className="static-list">
              {ROVUE_CASE_STUDY_CONTENT.otherContributions.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <div className="static-actions">
              <a href="/#projects" className="btn-primary">
                Back to Selected Works &rarr;
              </a>
              <a href="/about/" className="btn-ghost">
                Engineering Profile
              </a>
              <a href="/contact/" className="btn-ghost">
                Contact for May 2027 Internship
              </a>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
