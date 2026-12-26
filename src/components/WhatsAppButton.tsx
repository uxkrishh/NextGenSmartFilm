import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const href = "https://wa.me/918421519481?text=" + encodeURIComponent("Hello NextGen, I would like to discuss a smart film or LED project.");
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label="Chat with NextGen on WhatsApp" className="fixed bottom-5 right-5 z-50 flex h-14 items-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-bold text-white shadow-xl transition hover:-translate-y-1">
      <MessageCircle size={22} fill="currentColor" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
