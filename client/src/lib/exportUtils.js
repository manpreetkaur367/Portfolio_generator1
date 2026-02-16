/**
 * Export utilities for generating HTML, React, and PDF downloads
 */

// Generate complete HTML template with styles
export function generateHTML(data, theme) {
  const { name = '', role = '', about = '', skills = [], projects = [], experience = [], education = [], contact = {} } = data
  const primaryColor = theme?.primary || '#2563eb'
  
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name} - Portfolio</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: ${theme?.font || 'Inter, system-ui, -apple-system, sans-serif'};
            line-height: 1.6;
            color: #1f2937;
            background: #f9fafb;
        }
        .container {
            max-width: 900px;
            margin: 0 auto;
            padding: 3rem 1.5rem;
        }
        header {
            text-align: center;
            margin-bottom: 3rem;
            padding-bottom: 2rem;
            border-bottom: 2px solid ${primaryColor};
        }
        h1 {
            font-size: 2.5rem;
            font-weight: 800;
            color: ${primaryColor};
            margin-bottom: 0.5rem;
        }
        .role {
            font-size: 1.25rem;
            color: #6b7280;
            font-weight: 500;
        }
        .about {
            background: white;
            padding: 2rem;
            border-radius: 1rem;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            margin-bottom: 2rem;
        }
        .section {
            background: white;
            padding: 2rem;
            border-radius: 1rem;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            margin-bottom: 2rem;
        }
        h2 {
            font-size: 1.75rem;
            font-weight: 700;
            color: ${primaryColor};
            margin-bottom: 1.5rem;
            border-left: 4px solid ${primaryColor};
            padding-left: 1rem;
        }
        .skills {
            display: flex;
            flex-wrap: wrap;
            gap: 0.75rem;
        }
        .skill {
            background: ${primaryColor};
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 0.5rem;
            font-size: 0.9rem;
            font-weight: 500;
        }
        .card {
            background: #f9fafb;
            padding: 1.5rem;
            border-radius: 0.75rem;
            margin-bottom: 1.5rem;
            border-left: 3px solid ${primaryColor};
        }
        .card:last-child {
            margin-bottom: 0;
        }
        .card h3 {
            font-size: 1.25rem;
            font-weight: 600;
            color: #111827;
            margin-bottom: 0.5rem;
        }
        .card .meta {
            color: #6b7280;
            font-size: 0.9rem;
            margin-bottom: 0.75rem;
        }
        .card p {
            color: #4b5563;
        }
        .tech-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-top: 0.75rem;
        }
        .tech-tag {
            background: white;
            color: ${primaryColor};
            padding: 0.25rem 0.75rem;
            border-radius: 0.375rem;
            font-size: 0.85rem;
            border: 1px solid ${primaryColor};
        }
        .contact-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1rem;
        }
        .contact-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: #4b5563;
        }
        .contact-item strong {
            color: ${primaryColor};
            min-width: 80px;
        }
        footer {
            text-align: center;
            margin-top: 3rem;
            padding-top: 2rem;
            border-top: 1px solid #e5e7eb;
            color: #9ca3af;
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>${name}</h1>
            <p class="role">${role}</p>
        </header>

        ${about ? `<div class="about">
            <p>${about}</p>
        </div>` : ''}

        ${skills?.length > 0 ? `<section class="section">
            <h2>Skills</h2>
            <div class="skills">
                ${skills.map(skill => `<span class="skill">${skill}</span>`).join('')}
            </div>
        </section>` : ''}

        ${projects?.length > 0 ? `<section class="section">
            <h2>Projects</h2>
            ${projects.map(proj => `
                <div class="card">
                    <h3>${proj.title || 'Untitled Project'}</h3>
                    <p>${proj.description || ''}</p>
                    ${proj.tech?.length > 0 ? `
                        <div class="tech-tags">
                            ${proj.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                        </div>
                    ` : ''}
                </div>
            `).join('')}
        </section>` : ''}

        ${experience?.length > 0 ? `<section class="section">
            <h2>Experience</h2>
            ${experience.map(exp => `
                <div class="card">
                    <h3>${exp.role || 'Position'}</h3>
                    <p class="meta">${exp.company || 'Company'} • ${exp.duration || ''}</p>
                    <p>${exp.description || ''}</p>
                </div>
            `).join('')}
        </section>` : ''}

        ${education?.length > 0 ? `<section class="section">
            <h2>Education</h2>
            ${education.map(edu => `
                <div class="card">
                    <h3>${edu.degree || 'Degree'}</h3>
                    <p class="meta">${edu.institution || 'Institution'} • ${edu.year || ''}</p>
                    <p>${edu.description || ''}</p>
                </div>
            `).join('')}
        </section>` : ''}

        ${contact && Object.keys(contact).some(k => contact[k]) ? `<section class="section">
            <h2>Contact</h2>
            <div class="contact-grid">
                ${contact.email ? `<div class="contact-item"><strong>Email:</strong> <span>${contact.email}</span></div>` : ''}
                ${contact.phone ? `<div class="contact-item"><strong>Phone:</strong> <span>${contact.phone}</span></div>` : ''}
                ${contact.linkedin ? `<div class="contact-item"><strong>LinkedIn:</strong> <span>${contact.linkedin}</span></div>` : ''}
                ${contact.github ? `<div class="contact-item"><strong>GitHub:</strong> <span>${contact.github}</span></div>` : ''}
                ${contact.website ? `<div class="contact-item"><strong>Website:</strong> <span>${contact.website}</span></div>` : ''}
                ${contact.location ? `<div class="contact-item"><strong>Location:</strong> <span>${contact.location}</span></div>` : ''}
            </div>
        </section>` : ''}

        <footer>
            <p>Generated with AI Portfolio Builder</p>
        </footer>
    </div>
</body>
</html>`

  return html
}

// Download HTML file
export function downloadHTML(data, theme) {
  const html = generateHTML(data, theme)
  const blob = new Blob([html], { type: 'text/html' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${data.name?.replace(/\s+/g, '-').toLowerCase() || 'portfolio'}.html`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

// Generate React component code
export function generateReactCode(data, theme) {
  const { name = '', role = '', about = '', skills = [], projects = [], experience = [], education = [], contact = {} } = data
  const primaryColor = theme?.primary || '#2563eb'
  
  const reactCode = `import React from 'react'

export default function Portfolio() {
  const theme = {
    primary: '${primaryColor}',
    font: '${theme?.font || 'Inter'}'
  }

  const data = ${JSON.stringify(data, null, 2)}

  return (
    <div style={{ fontFamily: theme.font, background: '#f9fafb', minHeight: '100vh' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        {/* Header */}
        <header style={{ textAlign: 'center', marginBottom: '3rem', paddingBottom: '2rem', borderBottom: \`2px solid \${theme.primary}\` }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: theme.primary, marginBottom: '0.5rem' }}>
            {data.name}
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#6b7280', fontWeight: 500 }}>{data.role}</p>
        </header>

        {/* About */}
        {data.about && (
          <div style={{ background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
            <p>{data.about}</p>
          </div>
        )}

        {/* Skills */}
        {data.skills?.length > 0 && (
          <section style={{ background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: theme.primary, marginBottom: '1.5rem', borderLeft: \`4px solid \${theme.primary}\`, paddingLeft: '1rem' }}>
              Skills
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {data.skills.map((skill, i) => (
                <span key={i} style={{ background: theme.primary, color: 'white', padding: '0.5rem 1rem', borderRadius: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {data.projects?.length > 0 && (
          <section style={{ background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: theme.primary, marginBottom: '1.5rem', borderLeft: \`4px solid \${theme.primary}\`, paddingLeft: '1rem' }}>
              Projects
            </h2>
            {data.projects.map((proj, i) => (
              <div key={i} style={{ background: '#f9fafb', padding: '1.5rem', borderRadius: '0.75rem', marginBottom: '1.5rem', borderLeft: \`3px solid \${theme.primary}\` }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>{proj.title}</h3>
                <p style={{ color: '#4b5563', marginBottom: '0.75rem' }}>{proj.description}</p>
                {proj.tech?.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {proj.tech.map((t, j) => (
                      <span key={j} style={{ background: 'white', color: theme.primary, padding: '0.25rem 0.75rem', borderRadius: '0.375rem', fontSize: '0.85rem', border: \`1px solid \${theme.primary}\` }}>
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Experience */}
        {data.experience?.length > 0 && (
          <section style={{ background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: theme.primary, marginBottom: '1.5rem', borderLeft: \`4px solid \${theme.primary}\`, paddingLeft: '1rem' }}>
              Experience
            </h2>
            {data.experience.map((exp, i) => (
              <div key={i} style={{ background: '#f9fafb', padding: '1.5rem', borderRadius: '0.75rem', marginBottom: '1.5rem', borderLeft: \`3px solid \${theme.primary}\` }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>{exp.role}</h3>
                <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '0.75rem' }}>{exp.company} • {exp.duration}</p>
                <p style={{ color: '#4b5563' }}>{exp.description}</p>
              </div>
            ))}
          </section>
        )}

        {/* Education */}
        {data.education?.length > 0 && (
          <section style={{ background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: theme.primary, marginBottom: '1.5rem', borderLeft: \`4px solid \${theme.primary}\`, paddingLeft: '1rem' }}>
              Education
            </h2>
            {data.education.map((edu, i) => (
              <div key={i} style={{ background: '#f9fafb', padding: '1.5rem', borderRadius: '0.75rem', marginBottom: '1.5rem', borderLeft: \`3px solid \${theme.primary}\` }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>{edu.degree}</h3>
                <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '0.75rem' }}>{edu.institution} • {edu.year}</p>
                <p style={{ color: '#4b5563' }}>{edu.description}</p>
              </div>
            ))}
          </section>
        )}

        {/* Contact */}
        {data.contact && Object.keys(data.contact).some(k => data.contact[k]) && (
          <section style={{ background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: theme.primary, marginBottom: '1.5rem', borderLeft: \`4px solid \${theme.primary}\`, paddingLeft: '1rem' }}>
              Contact
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
              {data.contact.email && <div><strong style={{ color: theme.primary }}>Email:</strong> {data.contact.email}</div>}
              {data.contact.phone && <div><strong style={{ color: theme.primary }}>Phone:</strong> {data.contact.phone}</div>}
              {data.contact.linkedin && <div><strong style={{ color: theme.primary }}>LinkedIn:</strong> {data.contact.linkedin}</div>}
              {data.contact.github && <div><strong style={{ color: theme.primary }}>GitHub:</strong> {data.contact.github}</div>}
              {data.contact.website && <div><strong style={{ color: theme.primary }}>Website:</strong> {data.contact.website}</div>}
              {data.contact.location && <div><strong style={{ color: theme.primary }}>Location:</strong> {data.contact.location}</div>}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
`

  return reactCode
}

// Download React component
export function downloadReact(data, theme) {
  const code = generateReactCode(data, theme)
  const blob = new Blob([code], { type: 'text/javascript' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${data.name?.replace(/\s+/g, '-').toLowerCase() || 'portfolio'}.jsx`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

// Download PDF (uses browser print)
export function downloadPDF(data) {
  // Open print dialog - user can save as PDF
  const printWindow = window.open('', '_blank')
  if (printWindow) {
    printWindow.document.write('<html><head><title>Print Portfolio</title></head><body>')
    printWindow.document.write('<p>Please use your browser\'s print dialog to save as PDF.</p>')
    printWindow.document.write('<p>Close this window after saving.</p>')
    printWindow.document.close()
    setTimeout(() => {
      printWindow.print()
    }, 250)
  } else {
    alert('Please allow pop-ups to use the PDF export feature.\n\nAlternatively, use Ctrl+P (or Cmd+P on Mac) to print this page and save as PDF.')
  }
}
