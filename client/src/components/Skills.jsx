import { useEffect, useRef } from 'react';
import { sitePath } from '../sitePath.js';

const skillGroups = [
  { name: 'React.js', mark: '⚛', kind: 'react', level: 'UI / COMPONENTS' },
  { name: 'TypeScript', mark: 'TS', kind: 'ts', level: 'TYPED JAVASCRIPT' },
  { name: 'JavaScript', mark: 'JS', kind: 'js', level: 'LANGUAGE' },
  { name: 'Node.js', mark: '⬡', kind: 'node', level: 'RUNTIME' },
  { name: 'Express.js', mark: 'EX', kind: 'express', level: 'API LAYER' },
  { name: 'MongoDB', mark: '◖', kind: 'mongo', level: 'DATABASE' },
  { name: 'Socket.IO', mark: '↔', kind: 'socket', level: 'REALTIME' },
  { name: 'Docker', mark: '▤', kind: 'docker', level: 'CONTAINERS' },
  { name: 'AWS', mark: 'aws', kind: 'aws', level: 'CLOUD' },
  { name: 'GitHub Actions', mark: '⌘', kind: 'git', level: 'CI / CD' },
  { name: 'Nginx', mark: 'N', kind: 'nginx', level: 'WEB SERVER' },
  { name: 'Jenkins', mark: 'J', kind: 'jenkins', level: 'AUTOMATION' },
  { name: 'Terraform', mark: 'TF', kind: 'terraform', level: 'INFRA AS CODE' },
  { name: 'TYPO3 CMS', mark: 'T3', kind: 'typo3', level: 'CONTENT PLATFORM' },
  { name: 'Gemini API', mark: '✳', kind: 'ai', level: 'AI INTEGRATION' },
];

function SkillCard({ skill }) {
  return <article className="skill-fan-card">
    <span className={`skill-mark mark-${skill.kind}`} aria-hidden="true">{skill.mark}</span>
    <span className="skill-card-copy"><strong>{skill.name}</strong><small>{skill.level}</small></span>
    <span className="skill-slash" aria-hidden="true">/</span>
  </article>;
}

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;
    const cards = [...root.querySelectorAll('.skill-fan-card')];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const rect = root.getBoundingClientRect();
      const travel = Math.max(1, root.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      const sequence = progress * (cards.length - 3);
      cards.forEach((card, index) => {
        const slot = index - sequence;
        const visible = slot > -1.15 && slot < 3.15;
        const x = (slot - 1) * Math.min(220, window.innerWidth * 0.16);
        const y = Math.abs(slot - 1) * 16 + (slot - 1) * 8;
        const rotation = (slot - 1) * 10;
        card.style.opacity = visible ? String(Math.min(1, Math.max(0, Math.min(slot + 1.1, 3.1 - slot)))) : '0';
        card.style.transform = `translate3d(calc(-50% + ${x}px), ${y}px, 0) rotate(${rotation}deg)`;
        card.style.zIndex = String(100 - Math.round(Math.abs(slot - 1) * 10));
        card.style.pointerEvents = visible ? 'auto' : 'none';
      });
    };
    update();
    if (reduceMotion.matches) return undefined;
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  return <section id="skills" className="skills-section" ref={sectionRef} aria-labelledby="skills-title">
    <div className="skills-sticky">
      <div className="skills-frame container">
        <div className="skills-topline"><span className="skills-chip"><i /> TECH STACK</span><span className="skills-module">[ 03 ] / TOOLKIT</span></div>
        <div className="skills-intro-grid">
          <div className="skills-heading-block"><p className="skills-eyebrow">MY SKILLS / ALWAYS EVOLVING</p><h2 id="skills-title" className="skills-title"><span>SKILLS</span><br />I WORK WITH</h2><p className="skills-summary">A practical toolkit for building, shipping, and improving digital products — from polished interfaces to real-time apps and deployment workflows.</p></div>
          <div className="skills-intro-aside"><div className="skills-note"><span className="skills-note-dot" /><div><p className="skills-note-label">CONTINUOUSLY EXPLORING</p><p>Frontend to backend, cloud to automation, and AI integration — I enjoy connecting the pieces that turn an idea into a working product.</p></div></div><a className="skills-opportunity" href={sitePath('#contact')} aria-label="Contact Sanjay about opportunities"><span className="skills-opportunity-icon">↗</span><span><strong>[ OPEN TO OPPORTUNITIES ]</strong><small>Let’s build something great together.</small></span></a></div>
        </div>
        <div className="skills-fan-clip" aria-label="Technology skills. Scroll to reveal more."><div className="skills-fan">{skillGroups.map((skill) => <SkillCard key={skill.name} skill={skill} />)}</div></div>
      </div>
    </div>
  </section>;
}
