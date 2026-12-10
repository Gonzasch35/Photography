import { Arrow } from './Hero.jsx'

export default function Footer() {
  return (
    <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Fotos de tu familia, al aire libre</h2>
            <p>Familia, bebé o boda, con precio a consultar.</p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href="#reservar">Reservar una sesión<Arrow /></a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-6 stack-4">
              <a className="footer__mark" href="#top">Through My Eyes</a>
              <p className="footer__lede">Fotografía de familias, bebés y bodas.</p>
            </div>
            <div className="span-3 start-7 footer__col">
              <h3>Sesiones</h3>
              <ul>
                <li><a href="#familia">Familia</a></li>
                <li><a href="#bebes">Bebés</a></li>
                <li><a href="#bodas">Bodas</a></li>
              </ul>
            </div>
            <div className="span-3 start-10 footer__col">
              <h3>La página</h3>
              <ul>
                <li><a href="#sobre-mi">Sobre mí</a></li>
                <li><a href="#sesiones">Sesiones</a></li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 Through My Eyes</span>
            <div className="socials"></div>
          </div>
        </div>
      </div>
    </footer>
  )
}
