import { MessageCircle, Phone } from 'lucide-react'

const PHONE_TEL = '+27763473736'
const WHATSAPP_URL = `https://wa.me/27763473736?text=${encodeURIComponent(
  "Hi Generator Gents! I'd like to enquire about your services.",
)}`

const base =
  'flex min-h-16 flex-1 items-center justify-center gap-3 px-4 py-2 shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#c8a84b] motion-reduce:transition-none md:flex-none md:justify-start md:rounded-full md:px-6'

// Call and WhatsApp buttons shown on every page
export default function WhatsAppButton() {
  return (
    <>
      {/* Keeps the bar from covering the bottom of the page on phones */}
      <div aria-hidden="true" className="h-[calc(4rem+env(safe-area-inset-bottom,0px))] bg-[#0a0a0a] md:hidden" />

      <div className="fixed inset-x-0 bottom-0 z-50 flex pb-[env(safe-area-inset-bottom,0px)] max-md:bg-[#0a0a0a] md:inset-x-auto md:bottom-6 md:right-6 md:flex-col md:gap-3">
        <a href={`tel:${PHONE_TEL}`} className={`${base} bg-[#c8a84b] text-[#0a0a0a]`}>
          <Phone className="size-6 shrink-0" aria-hidden="true" />
          <span className="leading-tight">
            <span className="block text-base font-black">Call now</span>
            <span className="block text-xs">Speak to us</span>
          </span>
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} bg-[#25D366] text-[#0a0a0a]`}
        >
          <MessageCircle className="size-6 shrink-0" aria-hidden="true" />
          <span className="leading-tight">
            <span className="block text-base font-black">WhatsApp now</span>
            <span className="block text-xs">Send a message</span>
          </span>
        </a>
      </div>
    </>
  )
}
