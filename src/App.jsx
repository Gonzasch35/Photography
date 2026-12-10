import NavBar from './components/NavBar.jsx'
import Hero from './components/Hero.jsx'
import SobreMi from './components/SobreMi.jsx'
import Sesiones from './components/Sesiones.jsx'
import Reservar from './components/Reservar.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <NavBar />
      <main id="top">
        <Hero />
        <SobreMi />
        <Sesiones />
        <Reservar />
      </main>
      <Footer />
      <nav className="actionbar" aria-label="Acciones rápidas">
        <a className="btn btn--primary" href="#reservar">Reservar una sesión</a>
      </nav>
    </>
  )
}
