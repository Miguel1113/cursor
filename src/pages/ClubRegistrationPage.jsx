import { useState } from 'react'
import {
  ArrowRight,
  Building2,
  ClipboardList,
  MessageCircle,
  ShieldCheck,
  UserRound,
  Users,
} from 'lucide-react'
import BackToHome from '../components/ui/BackToHome'
import { WHATSAPP_PHONE } from '../lib/contact'

const inputClass =
  'mt-2 block w-full rounded-xl border border-white/10 bg-[#0c1524] px-4 py-3 text-sm text-white placeholder:text-text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20'
const labelClass = 'block text-sm font-medium text-text-muted'

function TextField({ id, label, required = false, type = 'text', placeholder, ...inputProps }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && <span className="ml-1 text-accent" aria-label="obligatorio">*</span>}
      </label>
      <input
        {...inputProps}
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  )
}

function SelectField({ id, label, required = false, options }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && <span className="ml-1 text-accent" aria-label="obligatorio">*</span>}
      </label>
      <select id={id} name={id} required={required} className={inputClass} defaultValue="">
        <option value="" disabled>Selecciona una opción</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  )
}

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/10">
        <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
      </span>
      <div>
        <h2 className="heading text-2xl">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-text-muted">{description}</p>
      </div>
    </div>
  )
}

export default function ClubRegistrationPage() {
  const [whatsAppUrl, setWhatsAppUrl] = useState('')
  const [status, setStatus] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const value = (name) => formData.get(name)?.toString().trim() || 'No indicado'
    const modalities = formData.getAll('modalities').join(', ') || 'No indicado'

    const message = [
      'Hola, quiero registrar el interés de mi club en la Liga Nacional de Futbolistas Colombianos.',
      '',
      'INFORMACIÓN DEL CLUB',
      `Nombre: ${value('clubName')}`,
      `Departamento: ${value('department')}`,
      `Municipio/ciudad: ${value('municipality')}`,
      `Año de fundación: ${value('foundingYear')}`,
      `Jugadores activos: ${value('playerCount')}`,
      `Categorías y edades: ${value('categories')}`,
      `Modalidades: ${modalities}`,
      `Afiliación actual: ${value('affiliation')}`,
      `Cancha o sede de entrenamiento: ${value('trainingGround')}`,
      '',
      'CUERPO TÉCNICO',
      `Director(a) técnico(a): ${value('coachName')}`,
      `Experiencia o licencias: ${value('coachExperience')}`,
      `Integrantes del cuerpo técnico: ${value('staffCount')}`,
      '',
      'CONTACTO PRINCIPAL',
      `Nombre: ${value('contactName')}`,
      `Cargo en el club: ${value('contactRole')}`,
      `Teléfono/WhatsApp: ${value('contactPhone')}`,
      `Correo electrónico: ${value('contactEmail')}`,
      `Redes o sitio web: ${value('socialMedia')}`,
      '',
      'INFORMACIÓN ADICIONAL',
      value('additionalInfo'),
    ].join('\n')

    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`
    setWhatsAppUrl(url)
    const whatsappWindow = window.open(url, '_blank')

    if (whatsappWindow) {
      whatsappWindow.opener = null
      setStatus('WhatsApp está listo con los datos del club. Revísalos y pulsa Enviar para completar la solicitud.')
    } else {
      setStatus('El navegador bloqueó la apertura automática. Usa el enlace para abrir WhatsApp con tu solicitud.')
    }
  }

  return (
    <div className="flex flex-col gap-8 sm:gap-10">
      <BackToHome />

      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Vinculación de clubes</p>
        <h1 className="heading mt-3 text-4xl leading-tight sm:text-5xl">Cuéntanos sobre tu club</h1>
        <p className="mt-4 text-lg leading-8 text-text-muted">
          Completa esta solicitud de interés para que el equipo de la Liga pueda conocer tu club y contactarte sobre los próximos pasos.
        </p>
      </header>

      <aside className="grid gap-4 rounded-2xl border border-amber-300/20 bg-amber-300/[.06] p-5 sm:grid-cols-[auto_1fr] sm:items-start sm:p-6">
        <ShieldCheck className="h-6 w-6 text-accent" aria-hidden="true" />
        <div>
          <h2 className="font-semibold text-white">Solicitud de información, no inscripción confirmada</h2>
          <p className="mt-2 text-sm leading-6 text-text-muted">
            El proyecto informa un valor de inscripción de $50.000.000 COP por selección o club. Confirma directamente con la organización los requisitos, servicios, cupos y condiciones antes de aceptar o realizar pagos. Este formulario no procesa pagos ni garantiza un cupo.
          </p>
        </div>
      </aside>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <section className="glass rounded-3xl p-5 sm:p-8">
          <SectionHeading
            icon={Building2}
            title="Información del club"
            description="Cuéntanos dónde está el club y cómo está organizado."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField id="clubName" label="Nombre oficial del club" required placeholder="Ej. Club Deportivo Los Pinos" autoComplete="organization" />
            <TextField id="department" label="Departamento" required placeholder="Ej. Antioquia" autoComplete="address-level1" />
            <TextField id="municipality" label="Municipio o ciudad" required placeholder="Ej. Medellín" autoComplete="address-level2" />
            <TextField id="foundingYear" label="Año de fundación" type="number" min="1900" max={new Date().getFullYear()} placeholder="Ej. 2012" />
            <TextField id="playerCount" label="Número de jugadores activos" type="number" min="1" required placeholder="Ej. 45" />
            <TextField id="categories" label="Categorías y edades" required placeholder="Ej. Sub-13, Sub-15 y Sub-17" />
            <SelectField
              id="affiliation"
              label="Estado de afiliación"
              options={[
                { value: 'Afiliado', label: 'Afiliado a una liga' },
                { value: 'En trámite', label: 'En trámite' },
                { value: 'Sin afiliación', label: 'Sin afiliación actualmente' },
              ]}
            />
            <TextField id="trainingGround" label="Cancha o sede de entrenamiento" placeholder="Nombre del escenario o dirección" />
          </div>

          <fieldset className="mt-6">
            <legend className={labelClass}>Modalidades del club</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {['Fútbol masculino', 'Fútbol femenino', 'Fútbol mixto', 'Fútbol sala/futsal'].map((modality) => (
                <label key={modality} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.03] px-3 py-3 text-sm text-text-muted">
                  <input type="checkbox" name="modalities" value={modality} className="h-4 w-4 accent-accent" />
                  {modality}
                </label>
              ))}
            </div>
          </fieldset>
        </section>

        <section className="glass rounded-3xl p-5 sm:p-8">
          <SectionHeading
            icon={Users}
            title="Plantel y cuerpo técnico"
            description="Datos generales para entender la estructura deportiva del club."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField id="coachName" label="Director(a) técnico(a)" required placeholder="Nombre completo" autoComplete="name" />
            <TextField id="staffCount" label="Personas en el cuerpo técnico" type="number" min="0" placeholder="Ej. 4" />
            <div className="sm:col-span-2">
              <label htmlFor="coachExperience" className={labelClass}>Experiencia o licencias del cuerpo técnico</label>
              <textarea
                id="coachExperience"
                name="coachExperience"
                rows="3"
                placeholder="Licencias, años de experiencia u otra información relevante"
                className={inputClass}
              />
            </div>
          </div>
        </section>

        <section className="glass rounded-3xl p-5 sm:p-8">
          <SectionHeading
            icon={UserRound}
            title="Persona de contacto"
            description="Indica quién puede responder preguntas sobre el club."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField id="contactName" label="Nombre de contacto" required placeholder="Nombre y apellido" autoComplete="name" />
            <SelectField
              id="contactRole"
              label="Cargo en el club"
              required
              options={[
                { value: 'Presidente/a', label: 'Presidente/a' },
                { value: 'Representante legal', label: 'Representante legal' },
                { value: 'Coordinador/a deportivo/a', label: 'Coordinador/a deportivo/a' },
                { value: 'Director/a técnico/a', label: 'Director/a técnico/a' },
                { value: 'Otro', label: 'Otro' },
              ]}
            />
            <TextField id="contactPhone" label="Teléfono o WhatsApp" type="tel" required placeholder="Ej. +57 300 123 4567" autoComplete="tel" />
            <TextField id="contactEmail" label="Correo electrónico" type="email" placeholder="nombre@club.com" autoComplete="email" />
            <div className="sm:col-span-2">
              <TextField id="socialMedia" label="Redes sociales o sitio web del club" placeholder="https://..." />
            </div>
          </div>
        </section>

        <section className="glass rounded-3xl p-5 sm:p-8">
          <SectionHeading
            icon={ClipboardList}
            title="Cuéntanos un poco más"
            description="Comparte objetivos, logros o el tipo de acompañamiento que busca el club."
          />
          <label htmlFor="additionalInfo" className={labelClass}>Información adicional</label>
          <textarea
            id="additionalInfo"
            name="additionalInfo"
            rows="5"
            placeholder="Logros deportivos, necesidades, redes de apoyo u otra información importante."
            className={inputClass}
          />
        </section>

        <div className="rounded-2xl border border-white/10 bg-white/[.03] p-5 sm:p-6">
          <p className="text-sm leading-6 text-text-muted">
            Al continuar, se abrirá WhatsApp con el resumen de esta solicitud dirigido al contacto de la Liga. Revísalo y pulsa <strong className="text-white">Enviar</strong> en WhatsApp para compartirlo. No incluyas nombres, documentos ni teléfonos de jugadores menores; basta con el total y las categorías.
          </p>
          <label className="mt-4 flex items-start gap-3 text-sm leading-6 text-text-muted">
            <input
              type="checkbox"
              name="contactConsent"
              required
              className="mt-1 h-4 w-4 shrink-0 accent-accent"
            />
            <span>Confirmo que tengo autorización para compartir estos datos del club y acepto que la organización me contacte para responder esta solicitud.</span>
          </label>
          <button
            type="submit"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 font-semibold text-ink transition-colors hover:bg-accent-strong sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Enviar solicitud por WhatsApp
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          {status && (
            <p role="status" aria-live="polite" className="mt-4 text-sm leading-6 text-text-muted">
              {status}
            </p>
          )}
          {whatsAppUrl && (
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Abrir WhatsApp con la solicitud
            </a>
          )}
        </div>
      </form>
    </div>
  )
}
