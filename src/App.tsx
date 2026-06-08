import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, Cpu, DatabaseZap, Mail, ShieldCheck } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CyberCity } from './components/CyberCity';
import { agents, navSections, profile, projects, roadmap, skills } from './data/profile';

gsap.registerPlugin(ScrollTrigger);

function CommandCursor() {
  useEffect(() => {
    const root = document.documentElement;
    const interactiveSelector = 'a, button, .skill-card, .project-card, .agent-card, .roadmap-step, .recruiter-console';

    const moveCursor = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      root.style.setProperty('--cursor-x', `${event.clientX}px`);
      root.style.setProperty('--cursor-y', `${event.clientY}px`);
      root.classList.add('cursor-ready');
      root.classList.toggle('cursor-targeting', Boolean(target?.closest(interactiveSelector)));
    };

    const pressCursor = () => root.classList.add('cursor-pressed');
    const releaseCursor = () => root.classList.remove('cursor-pressed');

    window.addEventListener('pointermove', moveCursor);
    window.addEventListener('pointerdown', pressCursor);
    window.addEventListener('pointerup', releaseCursor);
    window.addEventListener('pointercancel', releaseCursor);

    return () => {
      window.removeEventListener('pointermove', moveCursor);
      window.removeEventListener('pointerdown', pressCursor);
      window.removeEventListener('pointerup', releaseCursor);
      window.removeEventListener('pointercancel', releaseCursor);
      root.classList.remove('cursor-ready', 'cursor-targeting', 'cursor-pressed');
    };
  }, []);

  return (
    <div className="command-cursor" aria-hidden="true">
      <span className="cursor-core" />
      <span className="cursor-ring" />
      <span className="cursor-scan horizontal" />
      <span className="cursor-scan vertical" />
    </div>
  );
}

export function App() {
  const [activeSection, setActiveSection] = useState('command');
  const handleNodeFocus = useCallback(() => {}, []);

  useEffect(() => {
    const triggers = navSections.map((section) =>
      ScrollTrigger.create({
        trigger: `#${section.id}`,
        start: 'top 52%',
        end: 'bottom 52%',
        onEnter: () => setActiveSection(section.id),
        onEnterBack: () => setActiveSection(section.id),
      }),
    );

    return () => triggers.forEach((trigger) => trigger.kill());
  }, []);

  return (
    <main className="app-shell">
      <CommandCursor />
      <CyberCity activeSection={activeSection} onNodeFocus={handleNodeFocus} />

      <div className="noise" />
      <div className="scanlines" />

      <nav className="top-nav" aria-label="Mission navigation">
        <div className="brand-lockup">
          <span className="brand-mark">YA</span>
          <span>{profile.name}</span>
        </div>
        <div className="nav-links">
          {navSections.map((item) => {
            const Icon = item.icon;
            return (
              <a key={item.id} className={activeSection === item.id ? 'active' : ''} href={`#${item.id}`}>
                <Icon size={15} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      </nav>

      <section id="command" className="story-section hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Cyber analytics command center</p>
          <h1>{profile.name}</h1>
          <h2>{profile.title}</h2>
          <p>{profile.mission}</p>
          <div className="hero-actions">
            <a href="#projects">
              View missions
              <ArrowUpRight size={18} />
            </a>
            <a href="#career">
              MNC roadmap
              <ShieldCheck size={18} />
            </a>
          </div>
        </div>
      </section>

      <section id="systems" className="story-section content-section">
        <div className="section-kicker">Systems monitored</div>
        <h2>Technical capability mapped like live infrastructure.</h2>
        <div className="skill-grid">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <article className="skill-card" key={skill.title}>
                <div className="card-title">
                  <Icon size={22} />
                  <h3>{skill.title}</h3>
                </div>
                <div className="level-bar" aria-label={`${skill.title} level ${skill.level}%`}>
                  <span style={{ width: `${skill.level}%` }} />
                </div>
                <ul>
                  {skill.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section id="projects" className="story-section content-section wide-section">
        <div className="section-kicker">Mission projects</div>
        <h2>Portfolio work designed to prove business impact, not just tool familiarity.</h2>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div>
                <span className="project-chip">{project.tools.join(' / ')}</span>
                <h3>{project.title}</h3>
                <p>{project.objective}</p>
              </div>
              <dl>
                <dt>Business value</dt>
                <dd>{project.businessValue}</dd>
                <dt>Dataset</dt>
                <dd>{project.dataset}</dd>
                <dt>Metrics</dt>
                <dd>{project.metrics.join(', ')}</dd>
                <dt>Deliverable</dt>
                <dd>{project.deliverable}</dd>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section id="agents" className="story-section content-section">
        <div className="section-kicker">Agent network</div>
        <h2>AI concepts that make analytics faster, clearer, and safer.</h2>
        <div className="agent-grid">
          {agents.map((agent) => {
            const Icon = agent.icon;
            return (
              <article className="agent-card" key={agent.name}>
                <Icon size={28} />
                <h3>{agent.name}</h3>
                <p>{agent.task}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="career" className="story-section content-section final-section">
        <div className="section-kicker">Recruiter console</div>
        <h2>Objectives and skills to become a top MNC-ready data analyst.</h2>
        <div className="roadmap">
          {roadmap.map((item) => (
            <article className="roadmap-step" key={item.phase}>
              <span>{item.phase}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="recruiter-console">
          <Cpu size={28} />
          <div>
            <h3>Enterprise signal</h3>
            <p>
              Analyst profile calibrated for SQL-heavy problem solving, dashboard storytelling, governed metrics,
              AI-assisted workflows, and clear stakeholder communication.
            </p>
          </div>
          <a href="mailto:yashaswi@example.com">
            <Mail size={18} />
            Contact
          </a>
        </div>
      </section>

      <footer>
        <DatabaseZap size={18} />
        <span>{profile.target} / {profile.location}</span>
      </footer>
    </main>
  );
}
