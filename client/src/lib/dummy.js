const dummy = {
  name: 'Alex Student',
  role: 'Frontend Engineer',
  about: "I design and build delightful, accessible web experiences. Currently focused on React, performance, and product design.",
  skills: ['React','TypeScript','Tailwind','Node.js','Design Systems'],
  projects: [
    { title: 'Portfolio Generator', description: 'AI-assisted portfolio builder that exports React projects and static HTML.', tech:['React','Node'] },
    { title: 'Design System', description: 'A scalable design system used across multiple products.', tech:['Figma','Storybook'] }
  ],
  experience: [{
    company: 'Acme Corp',
    role: 'Frontend Engineer',
    duration: '2021-2024',
    description: 'Built modern web applications using React and TypeScript. Led frontend architecture initiatives.'
  }],
  education: [{
    institution: 'University of Web',
    degree: 'BSc Computer Science',
    year: '2017-2021',
    description: 'Focused on software engineering, algorithms, and web development.'
  }],
  contact: {
    email: 'alex.student@example.com',
    phone: '+1 (555) 123-4567',
    linkedin: 'linkedin.com/in/alexstudent',
    github: 'github.com/alexstudent',
    website: 'alexstudent.dev',
    location: 'San Francisco, CA'
  }
}

export default dummy
