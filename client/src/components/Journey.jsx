import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import './journey.css';

const milestones = [
  {
    period: '2020',
    index: '01',
    title: 'Foundations',
    type: 'DIPLOMA',
    description: 'Started with a Diploma in Computer Engineering and a curiosity for how digital products are made.',
    tags: ['Computer Engineering', '2020–2023'],
  },
  {
    period: '2023',
    index: '02',
    title: 'Going deeper',
    type: 'B.E. COMPUTER ENGINEERING',
    description: 'Continued into a B.E. in Computer Engineering at Gyanmanjari Institute of Technology.',
    tags: ['Gyanmanjari Institute', '2023–2026'],
  },
  {
    period: '2026',
    index: '03',
    title: 'Frontend Developer',
    type: 'PROFESSIONAL EXPERIENCE',
    description: 'Built responsive interfaces, reusable layouts, and TYPO3 CMS experiences while resolving cross-device UI problems.',
    tags: ['HTML / CSS', 'JavaScript', 'TYPO3 CMS'],
  },
  {
    period: 'NOW',
    index: '04',
    title: 'Full-stack Focus',
    type: 'MERN DEVELOPMENT',
    description: 'Expanding from polished interfaces into complete applications with React, Node.js, Express, MongoDB, and real-time features.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
  },
  {
    period: 'NEXT',
    index: '05',
    title: 'Build, learn, ship',
    type: 'PRODUCT PRACTICE',
    description: 'Exploring the practical work around product delivery, automation, cloud infrastructure, and AI integration.',
    tags: ['Docker', 'CI / CD', 'AWS', 'Gemini API'],
  },
];

const orbitOffsets = [-1, 0, 1];
const orbitSpacing = 0.18;

const orbitTicks = Array.from({ length: 49 }, (_, index) => {
  const angle = (-Math.PI / 2) + (Math.PI * index) / 48;
  const innerRadius = 410;
  const outerRadius = 430;
  const centerX = -5;
  const centerY = 510;

  return {
    x1: centerX + innerRadius * Math.cos(angle),
    y1: centerY + innerRadius * Math.sin(angle),
    x2: centerX + outerRadius * Math.cos(angle),
    y2: centerY + outerRadius * Math.sin(angle),
  };
});

function OrbitMarker({ item, itemIndex, activeIndex, progress, orbitSize, onNavigate }) {
  const x = useTransform(progress, (value) => {
    const fraction = 0.5 + (itemIndex - value) * orbitSpacing;
    const angle = (fraction - 0.5) * Math.PI;
    const pointX = -5 + 420 * Math.cos(angle);
    return (pointX - 500) * (orbitSize / 1000);
  });
  const y = useTransform(progress, (value) => {
    const fraction = 0.5 + (itemIndex - value) * orbitSpacing;
    const angle = (fraction - 0.5) * Math.PI;
    const pointY = 510 + 420 * Math.sin(angle);
    return (pointY - 500) * (orbitSize / 1000);
  });
  const transform = useMotionTemplate`translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
  const isActive = itemIndex === activeIndex;

  return (
    <motion.button
      type="button"
      className={isActive ? 'is-active' : ''}
      style={{ transform }}
      onClick={() => onNavigate(itemIndex)}
      aria-current={isActive ? 'step' : undefined}
      aria-label={`View ${item.title}, ${item.period}`}
    >
      <span>{item.index}</span>
      <i aria-hidden="true" />
    </motion.button>
  );
}

export default function Journey() {
  const stepsRef = useRef([]);
  const navRef = useRef(null);
  const orbitRef = useRef(null);
  const activeIndexRef = useRef(0);
  const progress = useMotionValue(0);
  const prefersReducedMotion = useReducedMotion() === true;
  const [activeIndex, setActiveIndex] = useState(0);
  const [orbitSize, setOrbitSize] = useState(0);

  useLayoutEffect(() => {
    let frame = 0;

    const updateProgress = () => {
      frame = 0;
      const firstStep = stepsRef.current[0];
      if (!firstStep) return;

      const firstStepRect = firstStep.getBoundingClientRect();
      const stepHeight = firstStepRect.height || window.innerHeight;
      const scrollProgress = Math.max(
        0,
        Math.min(
          milestones.length - 1,
          (window.innerHeight / 2 - firstStepRect.top) / stepHeight - 0.5,
        ),
      );
      const nextActiveIndex = Math.round(scrollProgress);

      progress.set(prefersReducedMotion ? nextActiveIndex : scrollProgress);
      if (activeIndexRef.current !== nextActiveIndex) {
        activeIndexRef.current = nextActiveIndex;
        setActiveIndex(nextActiveIndex);
      }
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    };
    const handleResize = () => {
      setOrbitSize(orbitRef.current?.clientWidth ?? 0);
      scheduleUpdate();
    };

    setOrbitSize(orbitRef.current?.clientWidth ?? 0);
    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', handleResize);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [prefersReducedMotion, progress]);

  useEffect(() => {
    if (window.innerWidth > 1023) return;
    navRef.current?.querySelector('button.is-active')?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }, [activeIndex, prefersReducedMotion]);

  const goTo = (index) => {
    stepsRef.current[index]?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'center',
    });
  };
  const active = milestones[activeIndex];
  const visibleMilestones = orbitOffsets
    .map((offset) => activeIndex + offset)
    .filter((index) => index >= 0 && index < milestones.length);
  const progressPercent = (activeIndex / (milestones.length - 1)) * 100;

  return (
    <section id="journey" className="journey-section" aria-labelledby="journey-title">
      <div className="journey-sticky">
        <header className="journey-topline">
          <span>03 / JOURNEY</span>
          <i aria-hidden="true" />
          <span>PERSONAL TIMELINE</span>
        </header>

        <div className="journey-intro">
          <div>
            <p className="journey-eyebrow"><i aria-hidden="true" />MY JOURNEY</p>
            <h2 id="journey-title">The <em>path</em> so far.</h2>
          </div>
          <div className="journey-intro-copy">
            <p>From computer engineering foundations to professional frontend work and building full-stack products.</p>
            <p className="journey-cycle" aria-label="Learning, building, shipping, growing">
              <span>LEARNING</span><i aria-hidden="true">→</i>
              <span>BUILDING</span><i aria-hidden="true">→</i>
              <span>SHIPPING</span><i aria-hidden="true">→</i>
              <span>GROWING</span>
            </p>
          </div>
        </div>

        <nav className="journey-mobile-nav" ref={navRef} aria-label="Journey milestones">
          {milestones.map((item, index) => (
            <button
              type="button"
              key={item.index}
              className={index === activeIndex ? 'is-active' : ''}
              onClick={() => goTo(index)}
              aria-current={index === activeIndex ? 'step' : undefined}
              aria-label={`View ${item.title}, ${item.period}`}
            >
              <span>{item.period}</span>
              <strong>{item.index}</strong>
            </button>
          ))}
        </nav>

        <nav className="journey-orbit" ref={orbitRef} aria-label="Journey milestone orbit">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
            <path className="journey-orbit-track" d="M-5 90 A420 420 0 0 1 -5 930" />
            <path className="journey-orbit-highlight" pathLength="1" d="M-5 90 A420 420 0 0 1 -5 930" />
            <g className="journey-orbit-ticks">
              {orbitTicks.map((tick, index) => (
                <line
                  key={index}
                  x1={tick.x1}
                  y1={tick.y1}
                  x2={tick.x2}
                  y2={tick.y2}
                />
              ))}
            </g>
          </svg>
          {visibleMilestones.map((index) => (
            <OrbitMarker
              key={milestones[index].index}
              item={milestones[index]}
              itemIndex={index}
              activeIndex={activeIndex}
              progress={progress}
              orbitSize={orbitSize}
              onNavigate={goTo}
            />
          ))}
        </nav>

        <motion.article
          className="journey-active"
          key={active.index}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={prefersReducedMotion
            ? { duration: 0 }
            : { type: 'spring', stiffness: 150, damping: 22, mass: 0.8 }}
          aria-live="polite"
        >
          <p className="journey-active-meta">
            <i aria-hidden="true" />
            {active.type}<span>/</span>{active.period}
          </p>
          <h3>{active.title}</h3>
          <div className="journey-active-copy">
            <p>{active.description}</p>
            <div className="journey-tags">
              {active.tags.map((tag) => <small key={tag}>{tag}</small>)}
            </div>
          </div>
        </motion.article>

        <footer className="journey-footer">
          <span className="journey-scroll-hint"><i aria-hidden="true" />SCROLL TO EXPLORE</span>
          <div className="journey-progress">
            <span>{active.index} / {String(milestones.length).padStart(2, '0')}</span>
            <div
              className="journey-progress-track"
              role="progressbar"
              aria-label="Journey progress"
              aria-valuemin={1}
              aria-valuemax={milestones.length}
              aria-valuenow={activeIndex + 1}
              style={{ '--journey-progress': `${progressPercent}%` }}
            />
          </div>
        </footer>
      </div>

      <div className="journey-progress-steps" aria-hidden="true">
        {milestones.map((item, index) => (
          <div
            className="journey-scroll-step"
            key={item.index}
            data-index={index}
            ref={(node) => { stepsRef.current[index] = node; }}
          />
        ))}
      </div>
    </section>
  );
}
