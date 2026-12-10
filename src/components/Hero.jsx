import { srcSet, src } from './photo.js'

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8" /><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" /></svg>
)
export { Arrow }

export default function Hero() {
  return (
    <section className="hero hero--split" data-enter aria-labelledby="hero-h">
      <div className="wrap"><div className="hero-text grid hero__grid">
        <div className="hero__text span-5">
          <h1 id="hero-h">Fotografía de familias, bebés y bodas</h1>
          <p className="hero__lead">Sesiones al aire libre y con luz natural, en 3 formatos: familia, bebé y boda. Me escribís con la fecha que te gustaría y la organizamos juntos.</p>
          <div className="btn-row">
            <a className="btn btn--primary" href="#reservar">Reservar una sesión<Arrow /></a>
            <a className="btn btn--secondary" href="#sesiones">Ver las sesiones</a>
          </div>
        </div>
        <div className="hero__media span-6 start-7">
          <img
            src={src('madre-bebe', 1600)} srcSet={srcSet('madre-bebe')} sizes="(max-width: 639px) 120vw, 1100px"
            width="1600" height="1066"
            alt="Una madre levanta a su bebé vestido de blanco bajo un árbol en flor"
            style={{ '--ly-pos': '52% 40%' }} fetchpriority="high"
            data-source="client" data-subject="sesión de familia" />
        </div>
      </div></div>
    </section>
  )
}
