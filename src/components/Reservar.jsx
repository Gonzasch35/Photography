import { srcSet, src } from './photo.js'

export default function Reservar() {
  return (
    <section className="section" id="reservar" aria-labelledby="reservar-h">
      <div className="wrap">
        <div className="grid grid--top fill">
          <div className="reservar__text span-6 stack-4">
            <h2 id="reservar-h">Fechas y precios por email</h2>
            <p>Contame qué sesión querés y la fecha que te gustaría. Te respondo por email con los días libres y el precio.</p>
            <div className="frame frame--photo reservar__photo">
              <img className="frame__img" src={src('bebe-manta')} srcSet={srcSet('bebe-manta')} sizes="(max-width: 639px) 210vw, 640px"
                width="1600" height="1066" loading="lazy" decoding="async" style={{ objectPosition: '60% 45%' }}
                alt="Un bebé sonríe acostado sobre una manta en el pasto, entre flores rosas"
                data-source="client" data-subject="sesión de bebé" />
            </div>
          </div>
          <div className="card span-6 start-7">
            <form className="form" action="mailto:hola@throughmyeyes.example" method="post" encType="text/plain"
              data-endpoint="" data-sent="Tu pedido de sesión está enviado. Te respondo por email." noValidate>
              <div className="field"><label htmlFor="f-name">Nombre</label>
                <input id="f-name" name="nombre" type="text" autoComplete="name" required aria-describedby="f-name-err" />
                <p className="field__error" id="f-name-err" hidden>Escribí tu nombre.</p></div>
              <div className="field"><label htmlFor="f-email">Email</label>
                <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
                <p className="field__error" id="f-email-err" hidden>Escribí un email con @, por ejemplo nombre@correo.com.</p></div>
              <div className="field"><label htmlFor="f-tipo">Sesión</label>
                <select id="f-tipo" name="sesion" required aria-describedby="f-tipo-err" defaultValue="">
                  <option value="" disabled>Elegí una</option>
                  <option>Familia</option>
                  <option>Bebés</option>
                  <option>Bodas</option>
                </select>
                <p className="field__error" id="f-tipo-err" hidden>Elegí el tipo de sesión.</p></div>
              <div className="field"><label htmlFor="f-fecha">Fecha que te gustaría</label>
                <input id="f-fecha" name="fecha" type="text" autoComplete="off" required aria-describedby="f-fecha-err" />
                <p className="field__error" id="f-fecha-err" hidden>Escribí un día o un mes aproximado.</p></div>
              <div className="field field--full"><label htmlFor="f-mensaje">Algo más que quieras contarme</label>
                <textarea id="f-mensaje" name="mensaje" rows="3" aria-describedby="f-mensaje-hint"></textarea>
                <p className="t-small muted" id="f-mensaje-hint">Opcional: cuántas personas son, el lugar que tenés en mente.</p></div>
              <div className="btn-row"><button className="btn btn--primary" type="submit">Reservar una sesión</button></div>
              <p className="form__status" role="status" data-form-status></p>
              <p className="t-small muted">Te respondo por email.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
