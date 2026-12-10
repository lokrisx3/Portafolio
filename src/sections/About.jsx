import { useState } from 'react'
import Typewriter from '../components/Typewriter.jsx'
import terremoto from '../assets/pixel-terremoto.png'
import coffeeMug from '../assets/pixel-coffee-mug.png'
import laptop from '../assets/pixel-laptop-profile.png'
import realProfile from '../assets/foto-perfil-cut.png'
import pixelProfile from '../assets/foto-perfil-pixel.png'
import chupalla from '../assets/pixel-chupalla.png'
import nightSpaceStudio from '../assets/night-space-studio.png'
import daylightStudio from '../assets/daylight-studio.png'

function PixelLaptop({ fiestas }) {
  const [imageMode, setImageMode] = useState('real')
  const showFiestasTheme = fiestas && imageMode === 'generative'
  const toggleProfile = () => setImageMode((mode) => mode === 'real' ? 'generative' : 'real')
  const nextProfileLabel = imageMode === 'real' ? 'Mostrar retrato pixel art' : 'Mostrar foto real'

  return <div className="desk-scene" aria-label="Notebook con foto de perfil de Cristian">
    <img className={showFiestasTheme ? 'pixel-mug pixel-terremoto' : 'pixel-mug'} src={showFiestasTheme ? terremoto : coffeeMug} alt={showFiestasTheme ? 'Terremoto chileno con helado de piña y granadina, en pixel art' : 'Taza de café pixel art'} />
    <div className="generated-notebook">
      <img className="pixel-laptop" src={laptop} alt="Notebook pixel art" />
      <div className="profile-screen-composition">
      <img
        className="real-profile-on-screen"
        data-image-mode={imageMode}
        src={imageMode === 'real' ? realProfile : pixelProfile}
        fetchPriority="high"
        loading="eager"
        alt={imageMode === 'real' ? 'Foto real de Cristian Fritz Sepúlveda' : 'Retrato pixel art de Cristian Fritz Sepúlveda'}
      />
      {showFiestasTheme && <img className="profile-chupalla" src={chupalla} alt="Chupalla chilena" />}
      </div>
      <button className="screen-arrow screen-arrow-left" type="button" onClick={toggleProfile} aria-label={nextProfileLabel}>‹</button>
      <button className="screen-arrow screen-arrow-right" type="button" onClick={toggleProfile} aria-label={nextProfileLabel}>›</button>
    </div>
  </div>
}

function About({ fiestas, lite = false }) {
  if (lite) return <section className="lite-intro" aria-labelledby="about-title">
    <h1 id="about-title">Cristian Fritz Sepúlveda</h1>
    <p className="lite-role">Desarrollador Full Stack · Analista Programador</p>
    <p className="cv-location">Peñalolén, Santiago, Chile</p>
    <div className="lite-links cv-contact" aria-label="Contacto">
      <a href="mailto:cfritzsepulveda8@gmail.com">cfritzsepulveda8@gmail.com</a>
      <a href="tel:+56935747761">+56 9 3574 7761</a>
    </div>
    <div className="lite-links" aria-label="Perfiles profesionales">
      <a href="https://github.com/lokrisx3" target="_blank" rel="noreferrer">GitHub ↗</a>
      <a href="https://www.linkedin.com/in/cfritzsepulveda/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
    </div>
  </section>
  return (
    <section className="about-section" aria-labelledby="about-title" style={{ '--studio-scene': `url(${nightSpaceStudio})`, '--daylight-scene': `url(${daylightStudio})` }}>
      {fiestas && <div className="fiestas-bunting" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <span key={i} />)}</div>}
      <div className="about-copy">
        {fiestas && <p className="fiestas-label"><span className="chilean-flag" aria-hidden="true">★</span> FIESTAS PATRIAS</p>}
        <p className="section-label"><Typewriter text="HOLA, SOY" delay={180} /></p>
        <h1 id="about-title"><Typewriter text={'CRISTIAN FRITZ\nSEPÚLVEDA'} delay={360} speed={26} /><span className="cursor" aria-hidden="true" /></h1>
        <p className="about-role"><Typewriter text="DESARROLLADOR FULL STACK" delay={450} /><br /><span><Typewriter text="ANALISTA PROGRAMADOR" delay={650} /></span></p>
        <p className="about-description">
          <Typewriter text={'Más de 4 años de experiencia en diferentes áreas de TI,\ncon foco en desarrollo web y de escritorio,\npruebas funcionales y automatizadas.'} delay={800} speed={6} />
        </p>

        <div className="hero-tech-strip">
          <img
            src="https://skillicons.dev/icons?i=java,js,python,cs,php,html,css,react,spring,django,bootstrap,postgres,mysql,selenium,git,github,docker,linux&theme=dark&perline=18"
            alt="Java, JavaScript, Python, C#, PHP, HTML, CSS, React, Spring Boot, Django, Bootstrap, PostgreSQL, MySQL, Selenium, Git, GitHub, Docker y Linux"
          />
        </div>

        <div className="profile-links" aria-label="Perfiles profesionales">
          <a href="https://github.com/lokrisx3" target="_blank" rel="noreferrer"><span aria-hidden="true">GH</span> GITHUB</a>
          <a href="https://www.linkedin.com/in/cfritzsepulveda/" target="_blank" rel="noreferrer"><span aria-hidden="true">in</span> LINKEDIN</a>
        </div>
      </div>

      <PixelLaptop fiestas={fiestas} />
      <div className="section-rgb-divider" aria-hidden="true" />
    </section>
  )
}

export default About
