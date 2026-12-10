const skillGroups = [
  {
    number: '01',
    title: 'DESARROLLO',
    description: 'Lenguajes, frameworks y bases de datos.',
    skills: ['Java', 'JavaScript', 'Python', 'C#', 'PHP', 'HTML', 'CSS', 'React', 'Spring Boot', 'Django', 'Flask', 'Bootstrap', 'MaterialUI', 'PostgreSQL', 'MySQL'],
    accent: 'purple',
  },
  {
    number: '02',
    title: 'CALIDAD',
    description: 'Automatización, pruebas y herramientas de desarrollo.',
    skills: ['Selenium', 'Playwright', 'Pruebas funcionales', 'Git', 'GitHub', 'Docker', 'Linux', 'Jira'],
    accent: 'cyan',
  },
  {
    number: '03',
    title: 'FORMA DE TRABAJAR',
    description: 'Conceptos técnicos, metodologías y habilidades de colaboración.',
    skills: ['API REST', 'JSON', 'XML', 'CRUD', 'POO', 'MVC', 'Responsive Design', 'Scrum', 'Metodologías ágiles', 'Trabajo en equipo', 'Comunicación', 'Autodidacta', 'Adaptabilidad', 'Asertividad', 'Creatividad', 'Inglés intermedio (B1)'],
    accent: 'green',
  },
]

const cvSkillGroups = [
  ['Lenguajes', ['Java', 'JavaScript', 'Python', 'C#', 'PHP', 'HTML', 'CSS']],
  ['Frameworks y librerías', ['ReactJS', 'Spring Boot', 'Django', 'Bootstrap', 'Flask', 'MaterialUI']],
  ['Bases de datos', ['PostgreSQL', 'MySQL']],
  ['Automatización y QA', ['Selenium', 'Playwright', 'Pruebas funcionales']],
  ['Herramientas y entornos', ['Git', 'GitHub', 'Docker', 'Linux', 'Jira']],
  ['Conceptos y metodologías', ['API REST', 'JSON', 'XML', 'Scrum', 'CRUD', 'Programación orientada a objetos', 'MVC', 'Diseño adaptable']],
  ['Habilidades blandas', ['Trabajo en equipo', 'Comunicación', 'Autodidacta', 'Adaptabilidad', 'Asertividad', 'Creatividad', 'Metodologías ágiles']],
  ['Idiomas', ['Inglés intermedio (B1)']],
]

function Skills({ lite = false }) {
  if (lite) return (
    <section className="skills-section" id="habilidades" aria-labelledby="skills-title">
      <h2 id="skills-title">Competencias técnicas y de trabajo</h2>
      <dl className="cv-skills">
        {cvSkillGroups.map(([title, concepts]) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd><ul className="cv-concepts">{concepts.map(concept => <li key={concept}>{concept}</li>)}</ul></dd>
          </div>
        ))}
      </dl>
    </section>
  )
  return (
    <section className="skills-section" id="habilidades" aria-labelledby="skills-title">
      <div className="skills-heading">
        <p className="terminal-kicker">[04] HABILIDADES</p>
        <h2 id="skills-title">STACK Y HERRAMIENTAS<span className="title-dot">.</span></h2>
        <p>Tecnologías, herramientas, metodologías y habilidades de trabajo en equipo.</p>
      </div>

      <div className="skills-terminal">
        <div className="skills-terminal__bar" aria-hidden="true"><i /><i /><i /><span>skills.config</span></div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className={`skill-group skill-group--${group.accent}`} key={group.number}>
              <span className="skill-group__number">{group.number}</span>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>
                    {!lite && group.number === '01'
                      ? <TechSymbol name={skill} />
                      : <span className="skill-bullet" aria-hidden="true" />}
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
import TechSymbol from '../components/TechSymbol.jsx'
