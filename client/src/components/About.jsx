import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

const stats = [
  { value: '06 MO.', label: 'Professional frontend experience', icon: '↗' },
  { value: 'MERN', label: 'Full-stack development', icon: '◫' },
  { value: 'CI/CD', label: 'Deployment workflows', icon: '✦' },
];

const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: (index = 0) => ({ opacity: 1, y: 0, transition: { delay: index * 0.09, duration: 0.56, ease: [0.22, 1, 0.36, 1] } }),
};

const panelContent = {
  introduction:
    'I focus on building scalable, user-friendly products with the MERN stack. I enjoy solving real-world problems, learning new technologies and continuously improving my development skills.',
  experience:
    'Six months of professional frontend work focused on responsive interfaces, reusable page layouts, TYPO3 CMS content, and fixing cross-device UI issues.',
  education:
    'My computer engineering foundation includes a Diploma (2020–2023) and a B.E. in Computer Engineering at Gyanmanjari Institute of Technology (2023–2026).',
  values:
    'I value curiosity, practical problem solving, and learning how products move from a useful idea to a reliable, shipped experience.',
};

export default function About() {
  const sectionRef = useRef(null);
  const [activePanel, setActivePanel] = useState('introduction');
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start 82%', 'start 28%'] });
  const titleYProgress = useTransform(scrollYProgress, [0, 0.72, 1], reduceMotion ? [0, 0, 0] : [72, -5, 0]);
  const titleRotateProgress = useTransform(scrollYProgress, [0, 0.72, 1], reduceMotion ? [0, 0, 0] : [2.8, -0.25, 0]);
  const titleY = useSpring(titleYProgress, { stiffness: 120, damping: 24, mass: 0.6 });
  const titleRotate = useSpring(titleRotateProgress, { stiffness: 110, damping: 23, mass: 0.6 });
  const titleOpacity = useTransform(scrollYProgress, [0, 0.28], reduceMotion ? [1, 1] : [0, 1]);
  const revealInitial = reduceMotion ? false : 'hidden';
  const revealWhileInView = reduceMotion ? undefined : 'visible';

  return (
    <section id="about" className="about-editorial" ref={sectionRef} aria-labelledby="about-title">
      <div className="about-grid" aria-hidden="true" />
      <div className="about-shell container">
        <header className="about-top about-reveal">
          <span>02 / ABOUT</span>
          <i className="about-rule" />
          <span>MEET THE DEVELOPER</span>
        </header>
        <div className="about-intro-panel about-reveal">
          <div className="about-panel-meta">
            <span>ABOUT ME</span>
            <span>DEVELOPER / FULL-STACK</span>
          </div>
          <div className="about-panel-body">
            <div className="about-title-mask">
              <motion.h2
                id="about-title"
                className="about-title"
                style={{ y: titleY, rotate: titleRotate, opacity: titleOpacity }}
              >
                About Me
              </motion.h2>
            </div>
            <motion.p
              className="about-lead"
              variants={reveal}
              initial={revealInitial}
              whileInView={revealWhileInView}
              viewport={{ once: true, amount: 0.45 }}
              custom={1}
            >
              I’m a Full-Stack Developer who enjoys turning ideas into clean, responsive and high-performing web applications.
            </motion.p>
          </div>
        </div>
        <div className="about-layout">
          <nav className="about-side about-reveal" aria-label="About content">
            <p className="about-index">EXPLORE / 04</p>
            {Object.keys(panelContent).map((item) => (
              <button
                type="button"
                className={activePanel === item ? 'is-active' : ''}
                aria-pressed={activePanel === item}
                onClick={() => setActivePanel(item)}
                key={item}
              >
                <i />
                {item}
              </button>
            ))}
          </nav>
          <div className="about-content">
            <article className="about-copy-block about-reveal">
              <p className="about-kicker">{activePanel.toUpperCase()} / 001</p>
              <h3>A Little More About Me</h3>
              <p className="about-copy">{panelContent[activePanel]}</p>
            </article>
            <div className="about-stats about-reveal" aria-label="Professional highlights">
              {stats.map((stat, index) => (
                <motion.article
                  className="about-stat"
                  key={stat.value}
                  variants={reveal}
                  initial={revealInitial}
                  whileInView={revealWhileInView}
                  viewport={{ once: true, amount: 0.3 }}
                  custom={index}
                  whileHover={reduceMotion ? undefined : { y: -5 }}
                >
                  <span className="about-stat-icon" aria-hidden="true">{stat.icon}</span>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div
        className="about-marquee"
        aria-label="Developer, problem solver, MERN stack, AI enthusiast, continuous learner, product builder"
      >
        <div className="about-marquee-track">
          <span>DEVELOPER <b>•</b> PROBLEM SOLVER <b>•</b> MERN STACK <b>•</b> AI ENTHUSIAST <b>•</b> CONTINUOUS LEARNER <b>•</b> PRODUCT BUILDER <b>•</b></span>
          <span aria-hidden="true">DEVELOPER <b>•</b> PROBLEM SOLVER <b>•</b> MERN STACK <b>•</b> AI ENTHUSIAST <b>•</b> CONTINUOUS LEARNER <b>•</b> PRODUCT BUILDER <b>•</b></span>
        </div>
      </div>
    </section>
  );
}
