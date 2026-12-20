import { WHATSAPP_URL } from './site-data'

export function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-4 z-50 sm:bottom-6 sm:right-6">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
      >
        <svg aria-hidden="true" viewBox="0 0 32 32" className="size-7 fill-current">
          <path d="M16.02 3.2A12.7 12.7 0 0 0 5.1 22.4L3.4 28.6l6.35-1.67a12.7 12.7 0 1 0 6.27-23.73Zm0 23.1c-1.8 0-3.56-.48-5.1-1.4l-.37-.22-3.77.99 1.01-3.67-.24-.38a10.4 10.4 0 1 1 8.47 4.68Zm5.71-7.78c-.31-.16-1.83-.9-2.11-1-.28-.1-.49-.16-.69.16-.2.31-.8 1-.98 1.2-.18.21-.36.23-.67.08-.31-.16-1.3-.48-2.48-1.53-.92-.82-1.54-1.83-1.72-2.14-.18-.31-.02-.48.14-.64.14-.14.31-.36.46-.54.15-.18.2-.31.31-.52.1-.2.05-.38-.03-.54-.08-.15-.69-1.67-.95-2.29-.25-.6-.5-.52-.69-.53l-.59-.01c-.2 0-.54.08-.82.39-.28.31-1.08 1.05-1.08 2.56 0 1.5 1.1 2.96 1.25 3.17.15.2 2.16 3.3 5.24 4.63.73.31 1.3.5 1.75.64.73.23 1.4.2 1.92.12.59-.09 1.83-.75 2.09-1.48.26-.72.26-1.34.18-1.47-.08-.13-.28-.2-.59-.36Z" />
        </svg>
      </a>
    </div>
  )
}
