
import { Phone, MessageCircle } from 'lucide-react'

const MobileContactBar = () => {
  return (
    <div className="fixed bottom-0 left-0 z-50 flex w-full border-t border-white/10 bg-[#0F223D] p-2 shadow-[0_-5px_25px_rgba(15,34,61,0.15)] md:hidden">

      <a
        href="tel:+27671922978"
        className="flex flex-1 items-center justify-center gap-2 px-3 py-4 text-xs font-semibold tracking-wider text-white transition-colors hover:bg-white/10"
      >
        <Phone size={16} />
        CALL NOW
      </a>

      <a
        href="https://wa.me/27671922978"
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 bg-[#F2B705] px-3 py-4 text-xs font-bold tracking-wider text-[#0F223D] transition-colors hover:bg-white"
      >
        <MessageCircle size={16} />
        WHATSAPP
      </a>

    </div>
  )
}

export default MobileContactBar
