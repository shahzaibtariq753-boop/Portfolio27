import profileImage from '../assets/portfolio/image.jpg'
import logoImage from '../assets/portfolio/Image10.png'
import project1 from '../assets/portfolio/Image1.png'
import project2 from '../assets/portfolio/Image2.png'
import project3 from '../assets/portfolio/Image3.png'
import project4 from '../assets/portfolio/Image4.png'
import project5 from '../assets/portfolio/Image5.png'
import project6 from '../assets/portfolio/Image6.png'
import project7 from '../assets/portfolio/Image7.png'
import project8 from '../assets/portfolio/Image8.png'
import project9 from '../assets/portfolio/Image9.png'

export const portfolio = {
  name: 'Shahzaib Tariq',
  role: 'Frontend Developer',
  description:
    'I create modern, responsive and interactive websites with clean code, creative interfaces and smooth user experiences.',
  location: 'Karachi, Pakistan',
  email: 'shahzaibtariq11223@gmail.com',
  phone: '+923022950506',
  phoneDisplay: '+92 302 2950506',
  github: 'https://github.com/shahzaibtariq11223-droop',
  linkedin: 'https://www.linkedin.com/in/shahzaib-tariq-a78679410',
  cv: '/Profile (1).pdf',
  profileImage,
  logoImage,
}

export const navItems = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['services', 'Services'],
  ['portfolio', 'Projects'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
]

export const skills = [
  ['HTML5', 95, 'html'],
  ['CSS3', 90, 'css'],
  ['JavaScript', 85, 'js'],
  ['React', 75, 'react'],
  ['Bootstrap', 80, 'bootstrap'],
  ['Git', 70, 'git'],
]

export const services = [
  ['Web Development', 'Modern and responsive websites built with clean HTML, CSS and JavaScript.', 'code'],
  ['UI Design', 'Clean and attractive interfaces focused on usability and modern design.', 'palette'],
  ['Responsive Design', 'Websites that look great on desktop, tablet and mobile devices.', 'mobile'],
]

export const projects = [
  {
    title: 'ST Store',
    description: 'A modern responsive hotel website with rooms, facilities, booking and contact sections.',
    tech: ['React', 'CSS', 'JavaScript'],
    category: 'react',
    image: project3,
    github: 'https://github.com/shahzaibtariq753-boop/ST-Store.git',
    live: 'https://st-store77.netlify.app/',
  },
  {
    title: 'GrandVista Hotel',
    description: 'A modern responsive hotel website with rooms, facilities, booking and contact sections.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'react',
    image: project2,
    github: 'https://github.com/shahzaibtariq753-boop/ST-GrandVista.git',
    live: 'https://st-grandvista-27.netlify.app/',
  },
  {
    title: 'ST Car Showroom',
    description: 'A modern luxury car showroom website with responsive design and interactive UI.',
    tech: ['React', 'CSS', 'JavaScript'],
    category: 'react',
    image: project1,
    github: '',
    live: 'https://st-autoshow75.netlify.app/',
  },
  {
    title: 'React Profile Card',
    description: 'Professional profile card component with responsive design.',
    tech: ['React', 'CSS'],
    category: 'react',
    image: project7,
    github: 'https://github.com/shahzaibtariq753-boop/React-Assignment-Component-Based-UI-Development.git',
    live: 'https://react-profilecardpk.netlify.app/',
  },
  {
    title: 'Post App',
    description: 'A simple post application built with HTML, CSS and JavaScript.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'html',
    image: project6,
    github: 'https://github.com/shahzaibtariq753-boop/Post-app.git',
    live: 'https://postapppk.netlify.app/',
  },
  {
    title: 'Pokemon Fun Page',
    description: 'A Pokemon webpage built with HTML and CSS.',
    tech: ['HTML', 'CSS'],
    category: 'javascript',
    image: project5,
    github: 'https://github.com/shahzaibtariq753-boop/assignment-pokemon.git',
    live: 'https://pokemonfunpage.netlify.app/',
  },
  {
    title: 'Simple Calculator',
    description: 'A simple calculator application built with HTML, CSS and JavaScript.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'javascript',
    image: project4,
    github: 'https://github.com/shahzaibtariq753-boop/Calculator.git',
    live: 'https://simple-calculator-st.netlify.app/',
  },
  {
    title: 'Todo List',
    description: 'Task management application with add, edit, delete and local storage functionality.',
    tech: ['React', 'JavaScript'],
    category: 'javascript',
    image: project9,
    github: 'https://github.com/shahzaibtariq11223-droop/todo-list',
    live: 'https://todolistdstk.netlify.app/',
  },
  {
    title: 'THK Portal',
    description: 'A responsive web portal built with React featuring modern UI and a clean user experience.',
    tech: ['React', 'CSS', 'JavaScript'],
    category: 'html',
    image: project8,
    github: 'https://github.com/shahzaibtariq11223-droop/THK-Portal.git',
    live: 'https://thklogistics.netlify.app/',
  },
]
