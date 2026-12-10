export default function NavBar() {
  return (
    <header className="nav nav--split">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Ir al contenido</a>
        <a className="nav__logo" href="#top" aria-label="Through My Eyes, inicio">
          <img src="logo.png" alt="Photography, through my eyes" width="339" height="121" />
        </a>
        <nav className="nav__links" aria-label="Principal">
          <div className="nav__item"><a className="nav__link" href="#sobre-mi">Sobre mí</a></div>
          <div className="nav__item"><a className="nav__link" href="#sesiones">Sesiones</a></div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="#reservar">Reservar una sesión</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menú">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  )
}
