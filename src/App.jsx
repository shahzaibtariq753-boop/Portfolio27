import { useEffect, useState } from 'react'
import {
  FaArrowUp, FaCode, FaLaptopCode, FaEye, FaGithub, FaLinkedinIn,
  FaUser, FaLayerGroup, FaLightbulb, FaUsers, FaGraduationCap,
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaGitAlt,
  FaPalette, FaMobileScreen, FaRoad, FaComment, FaQuoteLeft,
  FaEnvelope, FaPhone, FaLocationDot, FaPaperPlane, FaGlobe, FaArrowDown,
} from 'react-icons/fa6'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SectionHeading from './components/SectionHeading'
import { portfolio, skills, services, projects } from './data/portfolioData'

const roles = ['Frontend Developer', 'Web Designer', 'JavaScript Developer', 'Creative Developer']

function App() {
  const [loading, setLoading] = useState(true)
  const [typedRole, setTypedRole] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [showTop, setShowTop] = useState(false)
  const [progress, setProgress] = useState(0)
  const [toast, setToast] = useState('')

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    let roleIndex = 0
    let charIndex = 0
    let deleting = false
    let timer
    const type = () => {
      const role = roles[roleIndex]
      if (!deleting) {
        charIndex += 1
        setTypedRole(role.slice(0, charIndex))
        if (charIndex === role.length) {
          deleting = true
          timer = window.setTimeout(type, 1500)
          return
        }
      } else {
        charIndex -= 1
        setTypedRole(role.slice(0, charIndex))
        if (charIndex === 0) {
          deleting = false
          roleIndex = (roleIndex + 1) % roles.length
        }
      }
      timer = window.setTimeout(type, deleting ? 50 : 100)
    }
    timer = window.setTimeout(type, 100)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 500)
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active')
          observer.unobserve(entry.target)
        }
      }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter((project) => project.category === activeFilter)

  const skillIcons = { html: FaHtml5, css: FaCss3Alt, js: FaJs, react: FaReact, bootstrap: FaBootstrap, git: FaGitAlt }
  const serviceIcons = { code: FaCode, palette: FaPalette, mobile: FaMobileScreen }

  const handleContact = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = form.get('name')
    const email = form.get('email')
    const subject = form.get('subject')
    const message = form.get('message')
    if (!name || !email || !subject || !message) {
      setToast('Please complete every field.')
      return
    }
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
    window.location.href = `mailto:${portfolio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setToast('Opening your email application...')
    event.currentTarget.reset()
  }

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 4000)
    return () => window.clearTimeout(timer)
  }, [toast])

  return (
    <>
      {loading && (
        <div className="preloader">
          <div className="loader-content">
            <div className="loader-logo">ST<span>.</span></div>
            <div className="loader-circle" />
            <p>Loading Portfolio...</p>
          </div>
        </div>
      )}
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <Navbar />
      <main>
        <section className="hero section" id="home">
          <div className="container hero-container">
            <div className="hero-content">
              <span className="hero-small-title"><span className="dot" />Hello, I'm</span>
              <h1>Shahzaib <span>Tariq</span></h1>
              <h2>I'm a <span>{typedRole}</span></h2>
              <p className="hero-description">{portfolio.description}</p>
              <div className="hero-buttons">
                <a href="#portfolio" className="btn btn-primary">View Projects</a>
                <a href={portfolio.cv} className="btn btn-outline" target="_blank" rel="noreferrer">View CV <FaEye /></a>
              </div>
              <div className="social-links">
                <a href={portfolio.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
                <a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
              </div>
            </div>
            <div className="hero-image-area">
              <div className="hero-glow" />
              <div className="hero-ring ring-one" />
              <div className="hero-ring ring-two" />
              <div className="hero-image"><img src={portfolio.profileImage} alt="Shahzaib Tariq" /></div>
              <div className="floating-card card-one"><FaCode /><div><strong>Clean Code</strong><small>Modern Development</small></div></div>
              <div className="floating-card card-two"><FaLaptopCode /><div><strong>Web Developer</strong><small>Creative &amp; Responsive</small></div></div>
            </div>
          </div>
          <a href="#about" className="scroll-down"><span className="mouse"><span /></span><span>Scroll Down</span><FaArrowDown /></a>
        </section>

        <section className="about section" id="about">
          <div className="container">
            <SectionHeading tag="About Me" icon={FaUser} title="Who" accent="Am I?" description="A passionate developer focused on creating modern digital experiences." />
            <div className="about-grid">
              <div className="about-image reveal"><img src={portfolio.profileImage} alt="About Shahzaib Tariq" /></div>
              <div className="about-content reveal">
                <h3>Turning ideas into <span>digital experiences.</span></h3>
                <p>I'm a passionate frontend developer who enjoys building modern and user-friendly websites. I love transforming ideas into real projects using clean code and creative design.</p>
                <p>My goal is to continuously improve my skills and create websites that are fast, responsive and enjoyable to use.</p>
                <div className="about-features">
                  <div className="feature-item"><FaCode /><span>Clean Coder</span></div>
                  <div className="feature-item"><FaLightbulb /><span>Creative Thinker</span></div>
                  <div className="feature-item"><FaUsers /><span>Team Player</span></div>
                  <div className="feature-item"><FaGraduationCap /><span>Always Learning</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="container">
            <SectionHeading tag="My Skills" icon={FaCode} title="What I" accent="Know?" description="Technologies and tools I use to build modern websites." />
            <div className="skills-grid">
              {skills.map(([name, level, key]) => {
                const Icon = skillIcons[key]
                return (
                  <div className="skill-card reveal" key={name}>
                    <div className={`skill-icon ${key}`}><Icon /></div>
                    <div className="skill-info"><h3>{name}</h3><span>{level}%</span></div>
                    <div className="skill-bar"><span style={{ width: `${level}%` }} /></div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="container">
            <SectionHeading tag="Services" icon={FaLayerGroup} title="What I" accent="Do?" />
            <div className="services-grid">
              {services.map(([title, description, key]) => {
                const Icon = serviceIcons[key]
                return <article className="service-card reveal" key={title}><div className="service-icon"><Icon /></div><h3>{title}</h3><p>{description}</p></article>
              })}
            </div>
          </div>
        </section>

        <section className="section" id="portfolio">
          <div className="container">
            <SectionHeading tag="My Work" icon={FaCode} title="Featured" accent="Projects" description="Here are some of the projects I have built using modern web technologies." />
            <div className="project-filters">
              {['all', 'react', 'javascript', 'html'].map((filter) => (
                <button key={filter} type="button" className={`filter-btn ${activeFilter === filter ? 'active' : ''}`} onClick={() => setActiveFilter(filter)}>
                  {filter === 'all' ? 'All' : filter === 'html' ? 'HTML/CSS' : filter === 'react' ? 'React' : 'JavaScript'}
                </button>
              ))}
            </div>
            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <article className="project-card reveal" key={project.title}>
                  <div className="project-image"><img src={project.image} alt={project.title} loading="lazy" /></div>
                  <div className="project-content">
                    <h3>{project.title}</h3><p>{project.description}</p>
                    <div className="project-tags">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
                    <div className="project-buttons">
                      <a href={project.live} target="_blank" rel="noreferrer"><FaGlobe /> Live Demo</a>
                      {project.github && <a href={project.github} target="_blank" rel="noreferrer"><FaGithub /> Code</a>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="experience section" id="experience">
          <div className="container">
            <SectionHeading tag="My Journey" icon={FaRoad} title="My" accent="Experience" />
            <div className="timeline">
              <div className="timeline-item reveal"><div className="timeline-dot" /><div className="timeline-content"><span>September 2025 - Present</span><h3>Freelance / Personal Projects</h3><p>Building modern and responsive websites using HTML, CSS, JavaScript and React.js.</p></div></div>
              <div className="timeline-item reveal"><div className="timeline-dot" /><div className="timeline-content"><span>2025</span><h3>Web Development Journey</h3><p>Started building projects using HTML, CSS and JavaScript.</p></div></div>
            </div>
          </div>
        </section>

        <section className="testimonials section">
          <div className="container">
            <SectionHeading tag="Testimonials" icon={FaComment} title="What People" accent="Say" />
            <div className="testimonial-card reveal"><div className="quote-icon"><FaQuoteLeft /></div><p>"A clean and creative developer who is always interested in learning and improving."</p><h3>Your Client</h3><span>Project Collaboration</span></div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="container">
            <SectionHeading tag="Get In Touch" icon={FaEnvelope} title="Let's Work" accent="Together" description="Have a project in mind? Let's create something amazing together." />
            <div className="contact-grid">
              <div className="contact-info">
                <div className="contact-item reveal"><div className="contact-icon"><FaEnvelope /></div><div><span>Email</span><a href={`mailto:${portfolio.email}`}>{portfolio.email}</a></div></div>
                <div className="contact-item reveal"><div className="contact-icon"><FaPhone /></div><div><span>Phone</span><a href={`tel:${portfolio.phone}`}>{portfolio.phoneDisplay}</a></div></div>
                <div className="contact-item reveal"><div className="contact-icon"><FaLocationDot /></div><div><span>Location</span><p>{portfolio.location}</p></div></div>
              </div>
              <form className="contact-form reveal" onSubmit={handleContact}>
                <div className="form-group"><label htmlFor="name">Your Name</label><input id="name" name="name" placeholder="Enter your name" required /></div>
                <div className="form-group"><label htmlFor="email">Email Address</label><input id="email" name="email" type="email" placeholder="Enter your email" required /></div>
                <div className="form-group"><label htmlFor="subject">Subject</label><input id="subject" name="subject" placeholder="Project subject" required /></div>
                <div className="form-group"><label htmlFor="message">Message</label><textarea id="message" name="message" rows="6" placeholder="Write your message..." required /></div>
                <button type="submit" className="btn btn-primary">Send Message <FaPaperPlane /></button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <button className={`back-to-top ${showTop ? 'show' : ''}`} type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><FaArrowUp /></button>
      {toast && <div className="toast success show">{toast}</div>}
    </>
  )
}

export default App
