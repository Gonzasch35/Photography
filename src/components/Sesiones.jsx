import { srcSet, src } from './photo.js'

const sesiones = [
  { key: 'familia', name: 'Familia', line: 'Padres, hijos y abuelos juntos, en un jardín o un parque.', photo: 'familia', pos: '50% 35%', alt: 'Familia de seis personas sonriendo en un jardín, con un bebé en brazos' },
  { key: 'bebes', name: 'Bebés', line: 'El primer año, sobre una manta en el pasto o en brazos.', photo: 'bebe-retrato', pos: '62% 40%', alt: 'Retrato de un bebé pelirrojo con gorro y saco de lana blancos' },
  { key: 'bodas', name: 'Bodas', line: 'Bodas civiles y retratos de la pareja.', photo: 'pareja-boda', pos: '62% 45%', alt: 'Una pareja de novios a punto de besarse entre columnas blancas' },
]

export default function Sesiones() {
  return (
    <section className="section" id="sesiones" aria-labelledby="sesiones-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="sesiones-h">Sesiones de familia, bebé y boda</h2>
          <p>El precio depende de la sesión: pedilo con el formulario.</p>
        </div>
        <div className="grid grid--top fill" data-peek>
          <ul className="rows span-6">
            {sesiones.map((s) => (
              <li key={s.key} id={s.key} data-peek-to={s.key} tabIndex={0}>
                <span className="rows__name">{s.name}</span>
                <p>{s.line}</p>
              </li>
            ))}
          </ul>
          <div className="frame frame--photo frame--fill span-6 start-7">
            {sesiones.map((s, i) => (
              <img key={s.key} className="frame__img" data-peek-for={s.key}
                src={src(s.photo)} srcSet={srcSet(s.photo)} sizes="(max-width: 639px) 100vw, 1100px"
                width="1600" height="1066" decoding="async" hidden={i > 0}
                alt={s.alt} style={{ objectPosition: s.pos }}
                data-source="client" data-subject={`sesión de ${s.name.toLowerCase()}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
