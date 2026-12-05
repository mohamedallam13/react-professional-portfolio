import { useContext, useState } from 'react';
import { ThemeContext } from './context';
import Contact from './components/contact/Contact';
import { aiTools, background, employers, projects, technologies } from './portfolioContent';
import portrait from './images/portfolio-portrait.webp';
import outrunArtwork from './images/tech/outrun.webp';
import vapourwaveArtwork from './images/tech/vapourwave.webp';
import './App.css';

const projectFilters = ['All projects', 'AI projects', 'Business systems', 'Developer tools'];

function ThemeSwitcher() {
  const { state, dispatch } = useContext(ThemeContext);
  const artwork = state.outrun ? outrunArtwork : vapourwaveArtwork;
  return (
    <button type="button" className="theme-switch" aria-label="Dark mode"
      aria-pressed={state.outrun}
      title={state.outrun ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => dispatch({ type: 'TOGGLE' })}>
      <span className="theme-track-icons" aria-hidden="true"><span>☀</span><span>☾</span></span>
      <span className="theme-thumb"><img key={artwork} src={artwork} alt="" width="28" height="28" /></span>
    </button>
  );
}

function LogoShelf({ entries, className = '' }) {
  return (
    <ul className={`logo-shelf ${className}`}>
      {entries.map(({ name, logo, use }) => (
        <li key={name}>
          <span className="logo-plate"><img src={logo} alt="" width="35" height="35" /></span>
          <div>
            <strong>{name}</strong>
            {use && <p>{use}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ project }) {
  const [selectedView, setSelectedView] = useState(0);
  const preview = project.previewViews?.[selectedView] ?? project;
  return (
    <article className="project">
      <figure className="project-preview">
        {project.previewViews && (
          <div className="project-views" role="group" aria-label={`${project.name} screenshots`}>
            {project.previewViews.map((view, index) => (
              <button key={view.label} type="button" aria-pressed={selectedView === index}
                onClick={() => setSelectedView(index)}>{view.label}</button>
            ))}
          </div>
        )}
        <img key={preview.image} src={preview.image} alt={preview.alt} width="1280" height="720"
          loading="lazy" />
        <figcaption>
          {preview.imageLabel}
          {project.previewViews && <a href={preview.fullImage ?? preview.image} target="_blank" rel="noreferrer">Enlarge screenshot</a>}
        </figcaption>
      </figure>
      <div className="project-copy">
        <p className="label">{project.kind}</p>
        <h3>{project.name}</h3>
        <p className="project-summary">{project.description}</p>
        <ul className="tags" aria-label="Technologies">
          {project.tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        <details>
          <summary>How it works</summary>
          <p>{project.details}</p>
        </details>
        {project.url && (
          <a className="project-link" href={project.url}>
            {project.linkLabel ?? `Visit ${project.name}`}
            {project.linkLabel && <span className="sr-only"> for {project.name}</span>}
          </a>
        )}
      </div>
    </article>
  );
}

function App() {
  const { state } = useContext(ThemeContext);
  const [filter, setFilter] = useState(projectFilters[0]);
  const shownProjects = filter === projectFilters[0]
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <div className="portfolio-site" data-theme={state.outrun ? 'outrun' : 'vapourwave'}>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="wordmark" href="#home">Mohamed Allam<span>.</span></a>
          <nav aria-label="Main navigation">
            <a href="#projects">Projects</a>
            <a href="#ai">AI toolkit</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <ThemeSwitcher />
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero-scene" id="home" aria-labelledby="intro-title">
          <div className="wrap hero">
            <div className="hero-copy">
              <p className="label hero-role">Mohamed Allam · Berlin</p>
              <h1 id="intro-title">I build software <span>and systems.</span></h1>
              <p className="hero-summary">I’m a software engineer, team lead, and entrepreneur with a background in mechanical engineering and energy.</p>
              <div className="hero-actions">
                <a className="button primary" href="#projects">See my projects</a>
                <a className="button secondary" href="#ai">Explore my AI toolkit</a>
              </div>
            </div>
            <div className="portrait-frame">
              <div className="sunset" aria-hidden="true" />
              <img src={portrait} alt="Mohamed Allam" width="716" height="1100" />
            </div>
          </div>
          <div className="hero-grid" aria-hidden="true" />
        </section>


        <section className="wrap ai-panel" id="ai" aria-labelledby="ai-title">
          <div className="ai-heading">
            <h2 id="ai-title">My AI toolkit</h2>
            <p>I use AI where it fits the job. I’ve built tools for document extraction, editorial review, and media generation, and connected a Google Workspace MCP server to an IT team’s Gemini CLI workflow.</p>
          </div>
          <LogoShelf entries={aiTools} className="ai-tools" />
        </section>

        <section className="wrap content-section" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title">Project gallery</h2>
            <div className="project-filters" role="group" aria-label="Filter projects">
              {projectFilters.map(option => (
                <button type="button" aria-pressed={filter === option} key={option}
                  onClick={() => setFilter(option)}>{option}</button>
              ))}
            </div>
          </div>
          <p className="sr-only" role="status">{shownProjects.length} projects shown</p>
          <div className="project-grid">
            {shownProjects.map(project => <ProjectCard key={project.name} project={project} />)}
          </div>
        </section>

        <section className="wrap content-section" id="about" aria-labelledby="about-title">
          <h2 id="about-title">About me</h2>
          <div className="background-grid">
            {background.map(item => (
              <article className="background-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap content-section" id="companies" aria-labelledby="companies-title">
          <h2 id="companies-title">Where I’ve worked</h2>
          <div className="company-groups">
            {employers.map(group => (
              <div className="company-group" key={group.field}>
                <h3>{group.field}</h3>
                <ul>
                  {group.companies.map(({ name, logo }) => (
                    <li className="employer" key={name}>
                      <span className="employer-logo"><img src={logo} alt="" /></span>
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap content-section technology-section" id="stack" aria-labelledby="stack-title">
          <h2 id="stack-title">Tech I build with</h2>
          <LogoShelf entries={technologies} className="engineering-tools" />
        </section>
        <Contact />
      </main>

      <footer className="wrap site-footer">
        <a className="wordmark" href="#home">Mohamed Allam<span>.</span></a>
        <p>Berlin, Germany</p>
      </footer>
    </div>
  );
}

export default App;
