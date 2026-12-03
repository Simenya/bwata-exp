import { whatsappLink } from "../brand";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 448 512" aria-hidden="true" className="h-7 w-7 fill-current">
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32 101.5 32 2 131.5 2 253.9c0 44.9 11.7 88.6 33.9 127L0 480l102.9-34c36.6 20 77.7 30.5 120.9 30.5h.1c122.3 0 224.1-99.5 224.1-221.9 0-59.3-25.2-115-67.1-157.5zM223.9 438.7c-38.6 0-76.4-10.4-109.2-30.1l-7.8-4.6-61 20.1 20.4-59.4-5-8.1a184.3 184.3 0 0 1-28.3-98.7C33 153.5 118.8 67.7 224 67.7c50.9 0 98.8 19.8 134.7 55.8a189.4 189.4 0 0 1 55.7 134.8c-.1 104.5-85.9 180.4-190.5 180.4zm101.7-138.8c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3s19.9 53.7 22.6 57.4c2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.6-6.6z" />
    </svg>
  );
}

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hello Batwa Wider Expedition! I would like to plan a safari.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-[60] hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/30 transition-transform hover:scale-105 hover:bg-[#20bd5a] active:scale-95 sm:flex"
    >
      <WhatsAppIcon />
    </a>
  );
}
