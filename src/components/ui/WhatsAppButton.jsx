import { WHATSAPP_PHONE } from '../../lib/contact'

const MESSAGE =
  'Hola, quiero solicitar información acerca de la Liga Nacional de Futbolistas Colombianos.'

export default function WhatsAppButton({ className = '' }) {
  const href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(MESSAGE)}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Solicitar información por WhatsApp"
      title="Solicitar información por WhatsApp"
      className={`fixed bottom-5 right-5 z-40 grid h-16 w-16 place-items-center rounded-full border-2 border-white/90 bg-[#25D366] shadow-[0_10px_30px_rgba(37,211,102,0.35)] transition-transform duration-200 hover:-translate-y-1 hover:scale-105 focus-visible:outline-offset-4 sm:bottom-6 sm:right-6 ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="h-9 w-9 fill-white"
      >
        <path d="M16.02 3.2A12.78 12.78 0 0 0 5.07 22.52L3.2 28.8l6.43-1.84A12.79 12.79 0 1 0 16.02 3.2Zm0 23.3a10.43 10.43 0 0 1-5.31-1.46l-.38-.22-3.82 1.1 1.02-3.72-.25-.39A10.52 10.52 0 1 1 16.02 26.5Zm5.77-7.88c-.32-.16-1.88-.93-2.17-1.04-.29-.1-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57a9.52 9.52 0 0 1-1.76-2.19c-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.61-.52-.53-.71-.54h-.61c-.21 0-.55.08-.84.4-.29.32-1.1 1.07-1.1 2.62 0 1.55 1.13 3.04 1.29 3.25.16.21 2.22 3.39 5.38 4.75.75.32 1.34.52 1.8.66.76.24 1.44.21 1.98.13.6-.09 1.88-.77 2.15-1.51.26-.74.26-1.38.18-1.51-.08-.14-.29-.21-.61-.37Z" />
      </svg>
    </a>
  )
}
