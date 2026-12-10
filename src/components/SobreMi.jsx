import { srcSet, src } from './photo.js'

export default function SobreMi() {
  return (
    <section className="section statement" id="sobre-mi" data-moment="word-highlight" aria-label="Sobre mí">
      <div className="wrap">
        <div className="grid grid--top fill">
          <div className="span-6 stack-4">
            <p className="t-label muted">Sobre mí</p>
            <p className="mo-wh__text">Hago las sesiones afuera, con la luz del día. Los chicos juegan, las parejas se ríen y yo fotografío <strong>lo que pasa</strong>.</p>
          </div>
          <div className="frame frame--photo frame--fill span-6 start-7">
            <img className="frame__img" src={src('ramo-boda')} srcSet={srcSet('ramo-boda')} sizes="(max-width: 639px) 160vw, 1100px"
              width="1600" height="1062" loading="lazy" decoding="async"
              alt="Ramo de claveles rosas y flores blancas en las manos de una novia"
              style={{ objectPosition: '35% 50%' }}
              data-source="client" data-subject="detalle de boda" />
          </div>
        </div>
      </div>
    </section>
  )
}
