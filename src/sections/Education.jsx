const education = [
  ['Analista Programador', 'CFT INACAP Santiago Sur', 'Titulación: noviembre 2025'],
  ['Desarrollador Junior Java Full Stack', 'Generation Chile', 'Certificado: agosto 2026'],
]

const courses = [
  ['Ultimate Docker: guía de cero hasta despliegues', 'Udemy', '5 horas', 'enero 2024'],
  ['Google IT Automation with Python', 'Coursera', '6 meses', 'diciembre 2023'],
  ['React y Firebase: Curso Completo, Práctico y desde Cero', 'Udemy', '26 horas', 'julio 2023'],
  ['Testing & Quality Assurance: Guía para Pruebas de Software', 'Udemy', '11 horas', 'mayo 2022'],
  ['Master en JavaScript: Aprende JS, jQuery, Angular, NodeJS', 'Udemy', '32 horas', 'marzo 2022'],
]

export default function Education({ coursesOnly = false }) {
  if (coursesOnly) return (
    <section aria-labelledby="courses-title">
      <h2 id="courses-title">Cursos y certificaciones</h2>
      <ul className="cv-courses">
        {courses.map(([title, provider, duration, date]) => <li key={title}>{title} <span>· {provider} · {duration} · {date}</span></li>)}
      </ul>
    </section>
  )

  return (
    <section id="formacion" aria-labelledby="education-title">
      <h2 id="education-title">Formación académica</h2>
      <ul className="cv-education">
        {education.map(([title, institution, date]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{institution} · Santiago, Chile</p>
            <p className="cv-education-date">{date}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
