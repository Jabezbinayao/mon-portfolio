// Central portfolio content file — edit values here to update text, links, or image paths.

export const siteConfig = {
  brandShort: 'RIMOND.DEV',
  year: new Date().getFullYear(),
  navLinks: [
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ],
};

export const heroData = {
  greeting: 'HELLO, WORLD — PORTFOLIO',
  name: 'Rimond Jabez O. Binayao',
  title: 'Information Technology Student | Aspiring Software Developer',
  tagline:
    'Building purposeful, user-friendly software that solves real-world problems—from cross-platform learning apps to practical everyday tools.',
  primaryCta: {
    label: 'View Projects',
    href: '#projects',
  },
  secondaryCta: {
    label: 'Contact Me',
    href: '#contact',
  },
  profileImage: {
    src: '/images/profile.jpg',
    alt: 'Portrait of Rimond Jabez O. Binayao wearing a black tuxedo and bow tie',
  },
  stickerLabel: 'BSIT • NBSC',
  statusBadge: 'OPEN TO INTERNSHIPS & ENTRY-LEVEL ROLES',
  tickerItems: [
    'SOFTWARE DEVELOPMENT',
    'BULIGQUEST',
    'INTERACTIVE LEARNING',
    'GAMIFICATION',
    'NORTHERN BUKIDNON STATE COLLEGE',
    'MANOLO FORTICH',
  ],
};

export const aboutData = {
  sectionTag: '01 / ABOUT ME',
  heading: 'Driven by curiosity, grounded in practical code.',
  bio: 'I am an Information Technology student at Northern Bukidnon State College. I am passionate about technology, programming, and software development. My goal is to become a skilled Software Developer and continuously improve my knowledge and skills in the IT field.',
  quickFacts: [
    { label: 'Age', value: '22' },
    { label: 'Based in', value: 'Manolo Fortich, Bukidnon' },
    { label: 'College', value: 'Northern Bukidnon State College' },
    { label: 'Focus', value: 'Software Development' },
  ],
};

export const educationData = {
  sectionTag: '02 / EDUCATION',
  heading: 'Academic Journey',
  subheading: 'Built step by step in Manolo Fortich, Bukidnon.',
  items: [
    {
      period: '2023 – 2027',
      institution: 'Northern Bukidnon State College',
      program: 'Bachelor of Science in Information Technology',
      status: 'Current',
      highlight:
        'Focusing on software development, problem solving, and building impactful academic projects including BULIGQuest.',
      accent: 'orange',
    },
    {
      period: '2016 – 2021',
      institution: 'Manolo Fortich National High School / Senior High',
      program: 'Junior & Senior High School',
      status: 'Completed',
      highlight:
        'Strengthened analytical thinking, digital literacy, and collaborative project work.',
      accent: 'blue',
    },
    {
      period: '2011 – 2016',
      institution: 'Manolo Fortich Elementary School',
      program: 'Elementary Education',
      status: 'Completed',
      highlight:
        'Foundational years that sparked a lasting curiosity for how technology works.',
      accent: 'navy',
    },
  ],
};

export const projectsData = {
  sectionTag: '03 / PROJECTS & ACCOMPLISHMENTS',
  heading: 'Featured Work',
  featured: {
    badge: 'FEATURED CAPSTONE PROJECT',
    title: 'BULIGQuest',
    fullTitle: "Bukidnon's Unified Literacy and Intervention Gateway",
    subtitle:
      'A Cross-Platform Interactive Reading Intervention Material Integrating Gamification for Elementary Learners',
    description:
      "BULIGQuest is a cross-platform reading application that helps elementary students improve their reading skills through interactive lessons, oral reading activities, and gamification. It allows teachers to monitor students' progress while keeping learners motivated through experience points (XP) and achievement badges.",
    features: [
      'Interactive Lessons',
      'Oral Reading Activities',
      'Gamification',
      'XP & Badges',
      'Teacher Progress Monitoring',
      'Cross-Platform',
    ],
    // Replace these placeholder SVG paths in /public/images/ with actual BULIGQuest screenshots (.png or .jpg)
    screenshots: [
      {
        src: '/images/buligquest-lessons.svg',
        alt: 'BULIGQuest interactive reading lessons module preview',
        caption: 'Interactive Lessons & Guided Phonics Modules',
        isPlaceholder: true,
      },
      {
        src: '/images/buligquest-reading.svg',
        alt: 'BULIGQuest oral reading practice and XP badge rewards preview',
        caption: 'Oral Reading Practice, XP & Achievement Badges',
        isPlaceholder: true,
      },
      {
        src: '/images/buligquest-monitor.svg',
        alt: 'BULIGQuest teacher progress monitoring dashboard preview',
        caption: 'Teacher Progress Monitoring Dashboard',
        isPlaceholder: true,
      },
    ],
  },
  accomplishment: {
    badge: 'ACCOMPLISHMENTS',
    title: 'Capstone Project Recognition',
    description:
      'Recognized as a Resource Speaker during the District Orientation, Implementation, and Utilization of the Basamanoleño – BULIG Data Management System (BULIG-DMS) and BULIG Gamified Reading Program held on October 30, 2026 at Dalirig Elementary School, Manolo Fortich, Bukidnon.',
    image: {
      src: '/images/certificate.jpg',
      alt: 'Certificate of Recognition awarded to Rimond Jabez O. Binayao as Resource Speaker for the Basamanoleño BULIG Gamified Reading Program',
    },
    caption: 'Capstone Project Recognition — Resource Speaker Certificate',
  },
};

export const cvData = {
  label: 'Download CV',
  href: '/Rimond-Jabez-Binayao-CV.pdf',
  filename: 'Rimond-Jabez-Binayao-CV.pdf',
};

export const openToWorkData = {
  badge: 'AVAILABILITY',
  heading: 'Currently open to internships and entry-level opportunities',
  description:
    'Eager to contribute to real software teams, learn from experienced engineers, and apply my foundation in programming and cross-platform development.',
  ctaLabel: "Let's Connect",
  ctaHref: '#contact',
};

export const skillsData = {
  sectionTag: '04 / TECHNICAL SKILLS',
  heading: 'Skills & Toolbelt',
  subheading:
    'Primary focus on Software Development—continuously learning, building, and refining core engineering practices.',
  groups: [
    {
      title: 'Core Focus',
      badge: 'PRIMARY',
      accent: 'orange',
      items: [
        { name: 'Software Development', note: 'End-to-end application building' },
        { name: 'Programming', note: 'Writing clean, structured logic' },
        { name: 'Problem Solving', note: 'Debugging & breaking down requirements' },
      ],
    },
    {
      title: 'Technologies & Tools',
      badge: 'STACK & WORKFLOW',
      accent: 'blue',
      items: [
        // TODO: confirm exact proficiency and preferred languages/frameworks with Rimond
        { name: 'JavaScript', note: 'Interactive web & app logic' },
        // TODO: confirm
        { name: 'React', note: 'Component-driven UI development' },
        // TODO: confirm
        { name: 'HTML / CSS', note: 'Semantic markup & responsive layouts' },
        // TODO: confirm
        { name: 'Git / GitHub', note: 'Version control & collaboration' },
        // TODO: confirm
        { name: 'Mobile / Cross-Platform Development', note: 'Multi-device learning experiences' },
      ],
    },
  ],
};

export const contactData = {
  sectionTag: '05 / CONTACT',
  heading: "Let's Build Something Useful",
  subheading:
    'Reach out for internship opportunities, entry-level developer roles, project collaborations, or a quick hello.',
  details: [
    {
      id: 'name',
      label: 'Full Name',
      value: 'Rimond Jabez O. Binayao',
      href: null,
    },
    {
      id: 'email',
      label: 'Email',
      value: 'jabez.binayao@gmail.com',
      href: 'mailto:jabez.binayao@gmail.com',
    },
    {
      id: 'phone',
      label: 'Phone',
      value: '09195730854',
      href: 'tel:09195730854',
    },
    {
      id: 'address',
      label: 'Address',
      value: 'Pol oton, Tankulan, Manolo Fortich, Bukidnon',
      href: null,
    },
  ],
};
