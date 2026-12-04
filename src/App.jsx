import { useEffect, useRef } from 'react'
import './App.css'
import heroImage from './assets/profile-photo.jpg'
import avmarbakeryImage from './assets/avmarbakery.png'
import zappierImage from './assets/zappier.png'
import taskFlowImage from './assets/task-flow.png'

const profile = {
  name: 'Carl Villasoto',
  initials: 'CV',
  role: 'IT Student & Frontend Developer',
  email: 'hello@example.com',
  github: 'https://github.com/yourusername',
  linkedin: 'https://www.linkedin.com/in/yourusername',
  summary:
    'I’m an IT student who enjoys turning ideas into thoughtful, easy-to-use digital experiences. I’m building my skills in web development, problem solving, and the tools that help people do their best work.',
}

const skills = [
  { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { category: 'Tools', items: ['Git & GitHub', 'Figma', 'VS Code', 'Responsive design'] },
  { category: 'IT Foundations', items: ['Networking basics', 'Troubleshooting', 'Technical documentation'] },
]

const projects = [
  {
    number: '01',
    name: 'AVmarbakery',
    type: 'WEB APPLICATION',
    description:
      'A student resource hub that brings campus announcements, helpful links, and upcoming events together in one clear dashboard.',
    technologies: ['React', 'CSS', 'JavaScript'],
    repository: 'https://github.com/yourusername/campus-connect',
    demo: 'https://campus-connect-demo.vercel.app',
    image: avmarbakeryImage,
    imageAlt: 'AVmar Bakery landing page featuring breads and an online ordering button',
  },
  {
    number: '02',
    name: 'Zappier',
    type: 'IT SUPPORT TOOL',
    description:
      'A simple, responsive ticket board concept for organizing support requests by status, priority, and issue type.',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    repository: 'https://github.com/yourusername/help-desk-tracker',
    demo: 'https://help-desk-tracker-demo.vercel.app',
    image: zappierImage,
    imageAlt: 'Zapier integration page for Ecwid by Lightspeed',
  },
  {
    number: '03',
    name: 'Task Flow',
    type: 'PERSONAL WEBSITE',
    description:
      'A personal portfolio built to share my projects, technical interests, and progress as an IT student and developer.',
    technologies: ['React', 'Vite', 'CSS'],
    repository: 'https://github.com/yourusername/portfolio',
    demo: 'https://your-portfolio-demo.vercel.app',
    image: taskFlowImage,
    imageAlt: 'Task Flow project management dashboard and login screen',
  },
]

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function App() {
  const mainRef = useRef(null)
  const trailCanvasRef = useRef(null)

  useEffect(() => {
    const main = mainRef.current
    if (!main || typeof IntersectionObserver === 'undefined') return

    const elements = main.querySelectorAll('[data-scroll-reveal]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' })

    main.classList.add('scroll-reveal-ready')
    elements.forEach((element) => observer.observe(element))

    return () => {
      observer.disconnect()
      main.classList.remove('scroll-reveal-ready')
    }
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvas = trailCanvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const points = []
    const lifetime = 450
    let frameId = 0

    const resizeCanvas = () => {
      const pixelRatio = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * pixelRatio
      canvas.height = window.innerHeight * pixelRatio
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    const drawTrail = (now) => {
      frameId = 0
      context.clearRect(0, 0, window.innerWidth, window.innerHeight)

      while (points.length && now - points[0].time > lifetime) points.shift()

      context.lineCap = 'round'
      context.lineJoin = 'round'
      points.slice(1).forEach((point, index) => {
        const previous = points[index]
        const opacity = Math.max(0, 1 - (now - point.time) / lifetime)

        context.beginPath()
        context.moveTo(previous.x, previous.y)
        context.lineTo(point.x, point.y)
        context.strokeStyle = `rgba(191, 236, 126, ${opacity})`
        context.shadowColor = `rgba(191, 236, 126, ${opacity})`
        context.shadowBlur = 18
        context.lineWidth = 2 + opacity * 2
        context.stroke()
      })

      context.shadowBlur = 0
      if (points.length > 1) frameId = requestAnimationFrame(drawTrail)
    }

    const onPointerMove = (event) => {
      if (event.pointerType === 'touch') return
      points.push({ x: event.clientX, y: event.clientY, time: performance.now() })
      if (points.length > 40) points.splice(0, points.length - 40)
      if (!frameId) frameId = requestAnimationFrame(drawTrail)
    }

    const clearTrail = () => {
      points.length = 0
      if (frameId) cancelAnimationFrame(frameId)
      frameId = 0
      context.clearRect(0, 0, window.innerWidth, window.innerHeight)
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('blur', clearTrail)
    document.addEventListener('pointerleave', clearTrail)
    return () => {
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('blur', clearTrail)
      document.removeEventListener('pointerleave', clearTrail)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <>
      <canvas className="cursor-trail" ref={trailCanvasRef} aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#home" aria-label={`${profile.name}, home`}>
          <span className="brand-mark">{profile.initials}</span>
          <span className="brand-name">{profile.name}</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
        </nav>
        <a className="header-contact" href="#contact">
          Let’s talk <ArrowIcon diagonal />
        </a>
      </header>

      <main ref={mainRef}>
        <section className="hero section-wrap" id="home" data-scroll-reveal>
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> OPEN TO OPPORTUNITIES</p>
            <h1>
              Building a future
              <br />
              in <span>technology.</span>
            </h1>
            <p className="hero-intro">
              Hey, I’m <strong>{profile.name}</strong> —               an IT student and frontend developer with a
              curiosity for how things work and a passion for making them better.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowIcon />
              </a>
              <a className="text-link" href="#about">
                More about me <ArrowIcon diagonal />
              </a>
            </div>
            <div className="hero-footnote">
              <span className="scroll-line" />
              <span>SCROLL TO EXPLORE</span>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-image-frame">
              <img
                className="hero-image"
                src={heroImage}
                alt="Portrait of Carl Villasoto"
              />
            </div>
          </div>
        </section>

        <div className="ticker" aria-label="Portfolio interests" data-scroll-reveal>
          <div className="ticker-track">
            {Array.from({ length: 2 }, (_, index) => (
              <span className="ticker-group" key={index} aria-hidden={index === 1}>
                <span>WEB DEVELOPMENT</span><i>✳</i><span>IT &amp; TECHNOLOGY</span><i>✳</i>
                <span>ALWAYS LEARNING</span><i>✳</i><span>GOOD IDEAS, BUILT WELL</span><i>✳</i>
              </span>
            ))}
          </div>
        </div>

        <section className="content-section section-wrap about-section" id="about" data-scroll-reveal>
          <div className="section-heading">
            <p className="eyebrow">01 / A LITTLE ABOUT ME</p>
            <h2>Curious mind.<br /><span>Practical approach.</span></h2>
          </div>
          <div className="about-copy">
            <p>{profile.summary}</p>
            <p>
              I’m happiest when I’m learning something new, untangling a tricky problem, or
              collaborating on an idea. I believe good technology should feel useful,
              approachable, and made with care.
            </p>
            <a className="button button-outline" href="/resume.html" target="_blank" rel="noreferrer">
              View my resume <ArrowIcon diagonal />
            </a>
          </div>
        </section>

        <section className="skills-section" id="skills" data-scroll-reveal>
          <div className="section-wrap">
            <div className="skills-intro">
              <p className="eyebrow">02 / MY TOOLKIT</p>
              <h2>Skills I’m growing<br />and tools I use.</h2>
              <p>A work in progress, in the best possible way.</p>
            </div>
            <div className="skill-groups">
              {skills.map((group, index) => (
                <div className="skill-group" key={group.category}>
                  <span className="skill-index">0{index + 1}</span>
                  <div>
                    <h3>{group.category}</h3>
                    <ul className="skill-list">
                      {group.items.map((skill) => <li key={skill}>{skill}</li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section section-wrap projects-section" id="projects">
          <div className="projects-heading" data-scroll-reveal>
            <div>
              <p className="eyebrow">03 / SELECTED WORK</p>
              <h2>Small steps.<br /><span>Real projects.</span></h2>
            </div>
            <p className="projects-note">A few things I’ve been learning by making.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number} data-scroll-reveal>
                <div className="project-visual">
                  <img
                    className="project-image"
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                  />
                </div>
                <div className="project-info">
                  <div className="project-title-row">
                    <h3>{project.name}</h3>
                    <a href={project.repository} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source code on GitHub`}>
                      <ArrowIcon diagonal />
                    </a>
                  </div>
                  <p>{project.description}</p>
                  <ul className="technology-list" aria-label="Technologies used">
                    {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  <a className="project-link" href={project.demo} target="_blank" rel="noreferrer">
                    View project <ArrowIcon diagonal />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact" data-scroll-reveal>
          <div className="section-wrap contact-inner">
            <div>
              <p className="eyebrow">04 / YOUR NEXT GREAT IDEA?</p>
              <h2>Let’s make<br /><span>something useful.</span></h2>
              <p className="contact-copy">Have a question, an opportunity, or just want to say hi? My inbox is open.</p>
              <a className="button button-light" href={`mailto:${profile.email}`}>
                Say hello <ArrowIcon diagonal />
              </a>
            </div>
            <div className="contact-links">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
              <a href={`mailto:${profile.email}`}>Email <ArrowIcon diagonal /></a>
              <span>{profile.email}</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">{profile.initials}</span>
          <span className="brand-name">{profile.name}</span>
        </a>
        <p>Designed with curiosity. Built with React.</p>
        <a className="back-to-top" href="#home">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App
