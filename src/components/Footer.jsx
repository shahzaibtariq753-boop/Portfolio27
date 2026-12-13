import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { portfolio } from '../data/portfolioData'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <a href="#home" className="logo">ST<span>.</span></a>
        <p>&copy; {new Date().getFullYear()} Shahzaib Tariq. All Rights Reserved.</p>
        <div className="social-links">
          <a href={portfolio.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
