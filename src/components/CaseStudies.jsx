import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "../data/studioData";
import "./CaseStudies.css";

export default function CaseStudies() {
  const flagship = CASE_STUDIES[0];
  const secondary = CASE_STUDIES.slice(1);

  return (
    <section id="work" className="projects-section">
      <div className="projects-container">
        {/* TOP BLOCK: Left Heading + Pill | Right 2-Tier Stacked Projects Card */}
        <div className="projects-top-grid">
          <div>
            <span className="projects-eyebrow">// PROJECTS</span>
            <h2 className="projects-main-heading">
              Full Stack &amp; AI Builds That Solve Real Problems
            </h2>
            <a
              href={flagship.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="projects-pill-btn"
            >
              <span className="projects-pill-dot" />
              <span>Launch Nexora AI Live</span>
            </a>
          </div>

          <div className="projects-stacked-panel">
            {secondary.map((item) => (
              <a
                key={item.id}
                href={item.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="projects-stacked-item"
              >
                {item.coverImage && (
                  <div className="projects-stacked-media">
                    <img
                      src={item.coverImage}
                      alt={`${item.title} poster`}
                      loading="lazy"
                    />
                  </div>
                )}
                <div>
                  <div className="projects-stacked-top">
                    <h3>{item.title}</h3>
                    <span className="projects-stacked-live">
                      <span>Live Demo</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                  <p>{item.summary}</p>
                  <div className="projects-inline-tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="projects-inline-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* LOWER BLOCK: // FLAGSHIP BUILD — Sweeping Ribbon + Staggered Cards + Center Demo Video */}
        <div className="projects-flagship">
          <div className="projects-ribbon" aria-hidden="true" />

          <div className="projects-flagship-header">
            <div>
              <span className="projects-eyebrow">// FLAGSHIP AI PROJECT</span>
              <h2 className="projects-flagship-heading">
                {flagship.title} — {flagship.subtitle}
              </h2>
            </div>
            <p className="projects-flagship-sub">{flagship.summary}</p>
          </div>

          <div className="projects-stagger-grid">
            {/* Left Staggered Card */}
            <div className="projects-glow-card projects-card-left">
              <div>
                <h3>Voice Agent &amp; PDF RAG</h3>
                <p>
                  Stateful LangGraph &amp; Google Gemini workflows with real-time STT/TTS voice
                  interaction and context-aware PDF document Q&amp;A.
                </p>
                <div className="projects-inline-tags">
                  {flagship.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="projects-inline-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={flagship.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="projects-square-link projects-card-actions"
              >
                <span>Live Demo</span>
                <span className="projects-square-arrow">
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </a>
            </div>

            {/* Center Demo Video Showcase Card */}
            <div className="projects-center-frame">
              <div className="projects-video-wrap">
                <video
                  className="projects-video"
                  controls
                  preload="metadata"
                  playsInline
                  poster={flagship.coverImage}
                >
                  <source src={flagship.videoUrl} type="video/mp4" />
                  Your browser does not support embedded demo videos.
                </video>
              </div>
              <div className="projects-center-meta">
                <span>Nexora AI · Interactive Demo</span>
                <a href={flagship.liveUrl} target="_blank" rel="noreferrer">
                  <span>Open App</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Staggered Card + Pill Button */}
            <div className="projects-right-col">
              <div className="projects-glow-card projects-card-right">
                <div>
                  <h3>OAuth Plugins &amp; Source Code</h3>
                  <p>
                    Google Workspace OAuth integrations, TMDB movie search, Neon PostgreSQL
                    persistence, and Cloudinary media storage.
                  </p>
                  <div className="projects-inline-tags">
                    {flagship.tags.slice(4).map((tag) => (
                      <span key={tag} className="projects-inline-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="projects-card-actions">
                  <a
                    href={flagship.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="projects-square-link"
                  >
                    <span>Backend</span>
                    <span className="projects-square-arrow">
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </a>
                  <a
                    href={flagship.frontendGithubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="projects-square-link"
                  >
                    <span>Frontend</span>
                    <span className="projects-square-arrow">
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
