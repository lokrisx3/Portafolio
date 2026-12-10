import TechSymbol from '../components/TechSymbol.jsx'
import ProjectArtwork from '../components/ProjectArtwork.jsx'
import { useState } from 'react'

const gameImages = [
  { src: '/docs/img/img/boceto1.png', alt: 'Primer boceto de Amnein' },
  { src: '/docs/img/img/boceto2.png', alt: 'Segundo boceto de Amnein' },
]

const projects = [
  {
    number: '01',
    type: 'APLICACIÓN WEB',
    title: 'VISIUM',
    artwork: 'visium',
    period: 'Abr – ago 2026',
    description: 'Como Scrum Master y desarrollador, junto a un equipo de 7 personas, desarrollamos un MVP para la gestión de pacientes de una clínica oftalmológica independiente en el bootcamp de Generation Chile.',
    stack: ['React', 'Java', 'Spring Boot', 'Bootstrap', 'PostgreSQL'],
    accent: 'purple',
  },
  {
    number: '02',
    type: 'APLICACIÓN DE ESCRITORIO · FREELANCE',
    title: 'F29DOWNLOADER',
    artwork: 'downloader',
    period: 'Jul – ago 2026',
    cvStack: ['.NET 8', 'C#', 'WinForms', 'Playwright', 'SQLite', 'ClosedXML'],
    description: 'Desarrollé y comercialicé una aplicación de escritorio con asistencia de IA que automatiza la descarga del formulario F29 desde el portal del SII y consolida usuarios y fechas en Excel, con un alcance de 200 usuarios para una contadora independiente.',
    stack: ['C#', '.NET 8', 'WinForms', 'Playwright', 'SQLite', 'IA'],
    links: [{ label: 'Ver en GitHub', url: 'https://github.com/lokrisx3/F29Downloader' }],
    accent: 'cyan',
  },
  {
    number: '03',
    type: 'EXTENSIÓN DE CHROME',
    title: 'PUDUTAROT',
    artwork: 'tarot',
    period: 'Nov – dic 2025',
    description: 'Diseñé, desarrollé y publiqué en Chrome Web Store una extensión con tiradas interactivas de cartas de tarot, creada como herramienta de difusión para una pyme.',
    stack: ['HTML', 'JavaScript', 'JSON', 'CSS'],
    links: [
      { label: 'Ver en Chrome Web Store', url: 'https://chromewebstore.google.com/detail/nfeefcdjlmaoapbgenolnokcbaeleijp' },
      { label: 'Ver en GitHub', url: 'https://github.com/lokrisx3/Pudutarot' },
    ],
    accent: 'green',
  },
  {
    number: '04',
    type: 'PROYECTO ACADÉMICO · INACAP',
    title: 'SISTEMA DE TRACKING GPS',
    artwork: 'gps',
    period: 'Ago – nov 2017',
    description: 'Desarrollé el Front-end de una plataforma de seguimiento GPS para una empresa independiente de transporte de aceites automotrices.',
    stack: ['PHP', 'JavaScript', 'CSS', 'MySQL'],
    accent: 'purple',
  },
]

function Projects({ lite = false }) {
  const [showGameSketches, setShowGameSketches] = useState(false)
  return (
    <section className="projects-section" id="proyectos" aria-labelledby="projects-title">
      <div className="projects-heading">
        <div>
          <p className="terminal-kicker">[03] PROYECTOS</p>
          <h2 id="projects-title">{lite ? 'Proyectos' : <>COSAS QUE HE<br />CONSTRUIDO<span className="title-dot">.</span></>}</h2>
        </div>
        <p>Proyectos de desarrollo web, automatización y aplicaciones de escritorio en los que he trabajado.</p>
      </div>

      <div className="projects-grid">

        {projects.map((project) => (
          <article className={`project-card project-card--${project.accent}`} key={project.number}>
            <div className="project-card__topline"><span>[{project.number}]</span><span>{project.type}</span></div>
            {!lite && <ProjectArtwork kind={project.artwork} />}
            <h3>{project.title}</h3>
            {lite && <p className="cv-project-meta">{project.type.toLocaleLowerCase('es')} · {project.period}</p>}
            <p>{project.description}</p>
            <ul className="project-stack" aria-label={`Tecnologías de ${project.title}`}>
              {(lite ? project.cvStack ?? project.stack : project.stack).map((technology) => <li key={technology}>{!lite && <TechSymbol name={technology} />}{lite && technology === 'IA' ? 'Apoyo con IA' : technology}</li>)}
            </ul>
            {project.links && (
              <div className="project-links">
                {project.links.map(({ label, url }) => (
                  <a className="project-link" href={url} target="_blank" rel="noopener noreferrer" key={url}>
                    {label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
      {showGameSketches && <div className="game-sketch-overlay" role="dialog" aria-modal="true" aria-label="Bocetos del juego Amnein" onClick={() => setShowGameSketches(false)}>
        <div className="game-sketch-panel" onClick={event => event.stopPropagation()}>
          <div className="game-sketch-heading"><div><span>EN DESARROLLO</span><h3>Bocetos de Amnein</h3></div><button type="button" onClick={() => setShowGameSketches(false)} aria-label="Cerrar bocetos">×</button></div>
          <div className="game-sketch-images">{gameImages.map(image => <figure key={image.src}><img src={image.src} alt={image.alt} /><figcaption>{image.alt}</figcaption></figure>)}</div>
        </div>
      </div>}
    </section>
  )
}

export default Projects
