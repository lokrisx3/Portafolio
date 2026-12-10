const strengths = [
  ['01', 'DESARROLLO FULL STACK', 'Desarrollo plataformas web y de escritorio, con responsabilidades en Front-end, Back-end y bases de datos.'],
  ['02', 'AUTOMATIZACIÓN Y QA', 'Diseño pruebas funcionales y automatizadas, con foco en la detección anticipada de errores y el monitoreo sintético.'],
  ['03', 'SOPORTE Y COLABORACIÓN', 'Brindo soporte técnico a clientes, gestiono requerimientos y trabajo en equipo con Scrum, code reviews y pull requests.'],
]

const experience = [
  ['ABR–AGO 2026', 'GENERATION CHILE · DESARROLLADOR JUNIOR JAVA FULL STACK', 'Scrum Master y desarrollador del proyecto de certificación Visium: planificación de sprints, análisis de requerimientos y control de versiones. Junto a un equipo de 7 personas desarrollamos un MVP para la gestión de pacientes de una clínica oftalmológica independiente.'],
  ['NOV 2022–ABR 2024', 'ATENTUS · DESARROLLADOR JUNIOR', 'Desarrollo y mantenimiento de 7 plataformas de observabilidad internas y externas, y de dashboards de métricas personalizados para clientes. Responsabilidades en Front-end, Back-end y base de datos, con code reviews y pull requests.'],
  ['SEP 2019–NOV 2022', 'ATENTUS · INGENIERO ATENCIÓN AL CLIENTE', 'Soporte y automatización QA: más de 20 pruebas automatizadas de flujos de usuario para monitoreo sintético. Apoyo en la migración a Selenium de los monitoreos de Banco de Chile, que impulsó mi ascenso a Desarrollador Junior.'],
  ['DIC 2018–ABR 2019', 'RAC CONSULTORES · PRÁCTICA PROFESIONAL', 'Asistente de Certificador Senior: pruebas funcionales de campos, botones y cálculos en la plataforma web del SII, con reportes de errores e incidencias según su impacto.'],
]

const cvExperience = [
  {
    date: 'Abr – ago 2026', modality: 'Remoto', company: 'Generation Chile', role: 'Desarrollador Junior Java Full Stack',
    details: [
      'Participé como Scrum Master y desarrollador en el proyecto de certificación Visium, coordinando la planificación de sprints, el análisis de requerimientos y el control de versiones.',
      'Junto a un equipo de 7 personas desarrollamos un MVP para la gestión de pacientes de una clínica oftalmológica independiente.',
      'Stack: Java, Spring Boot, ReactJS, Bootstrap, PostgreSQL, Git, GitHub, Trello y Jira.',
    ],
  },
  {
    date: 'Nov 2022 – abr 2024', modality: 'Remoto', company: 'Atentus', role: 'Desarrollador Junior',
    details: [
      'Participé en el desarrollo y mantenimiento de 7 plataformas de observabilidad internas y externas, y desarrollé dashboards de métricas personalizados para clientes.',
      'Implementé nuevas funcionalidades, optimizaciones, migraciones y corrección de errores, con responsabilidades en Front-end, Back-end y base de datos.',
      'Trabajo en repositorios colaborativos con code reviews y pull requests.',
      'Stack: ReactJS, MaterialUI, JavaScript, Python, Flask, Django, JSON, PostgreSQL, Linux y Git/GitHub.',
    ],
  },
  {
    date: 'Sep 2019 – nov 2022', modality: 'Presencial/Remoto', company: 'Atentus', role: 'Ingeniero de Atención al Cliente',
    details: [
      'Realicé labores de soporte y automatización QA, desarrollando más de 20 pruebas automatizadas de flujos de usuario para monitoreos sintéticos de disponibilidad y latencia en plataformas web y móviles.',
      'Brindé soporte a clientes gestionando requerimientos y notificando alertas de monitoreo.',
      'Logro: apoyé la migración a Selenium de los monitoreos de Banco de Chile tras una actualización de su sitio web, lo que impulsó mi ascenso a Desarrollador Junior.',
      'Stack: Selenium, JavaScript, XML, Excel y Word.',
    ],
  },
  {
    date: 'Dic 2018 – abr 2019', modality: 'Presencial', company: 'RAC Consultores', role: 'Asistente de Certificador Senior · Práctica profesional',
    details: [
      'Apoyé la ejecución de pruebas funcionales validando campos de texto, botones y cálculos en la plataforma web del Servicio de Impuestos Internos (SII).',
      'Generé reportes de errores e incidencias según su impacto para el área de desarrollo.',
      'Stack: pruebas funcionales, Jira y Excel.',
    ],
  },
]

function ProfessionalAbout({ lite = false }) {
  if (lite) return (
    <>
      <section id="sobre-mi" aria-labelledby="professional-title">
        <h2 id="professional-title">Perfil profesional</h2>
        <p>Desarrollador Full Stack con más de 4 años de experiencia en diferentes áreas de TI. Titulado como Analista Programador en INACAP. Tengo experiencia en desarrollo de plataformas web y de escritorio, pruebas funcionales y automatizadas, y soporte técnico a clientes. Mi fuerte son JavaScript, Java, Python, ReactJS, Django y Selenium. Logré vender mi primer software y publiqué mi primera extensión de Chrome. Mi propuesta de valor es mi paso por diferentes áreas: la experiencia en control de calidad y detección anticipada de errores que aplico al desarrollar proyectos informáticos.</p>
      </section>
      <section className="cv-experience" aria-labelledby="experience-title">
        <h2 id="experience-title">Experiencia</h2>
        <ol className="cv-experience-list">
          {cvExperience.map(({ date, modality, company, role, details }) => (
            <li key={`${company}-${date}`}>
              <article>
                <h3>{role}</h3>
                <p className="cv-experience-meta"><strong>{company}</strong><span>{date} · {modality}</span></p>
                <ul>{details.map(detail => <li key={detail}>{detail}</li>)}</ul>
              </article>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
  return (
    <section className="professional-section" id="sobre-mi" aria-labelledby="professional-title">
      <div className="professional-intro">
        <p className="terminal-kicker">[02] PERFIL PROFESIONAL</p>
        <h2 id="professional-title">SOBRE MÍ<span className="title-dot">.</span></h2>
        <p>
          Soy desarrollador Full Stack, titulado como Analista Programador en INACAP, con más de 4 años
          de experiencia en diferentes áreas de TI: desarrollo de plataformas web y de escritorio, pruebas
          funcionales y automatizadas, y soporte técnico a clientes. Logré vender mi primer software y
          publiqué mi primera extensión de Chrome.
        </p>
      </div>

      <div className="strength-grid">
        {strengths.map(([number, title, description]) => (
          <article className="strength-card" key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>

      <div className="experience-panel" aria-label="Resumen de experiencia laboral">
        <div className="experience-heading">
          <p className="terminal-kicker">// TRAYECTORIA</p>
          <h3>EXPERIENCIA LABORAL</h3>
        </div>
        <ol className="experience-list">
          {experience.map(([meta, title, description]) => (
            <li key={title}>
              <span>{meta}</span>
              <div>
                <h4>{title}</h4>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default ProfessionalAbout
