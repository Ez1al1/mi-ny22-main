"use client";

/**
 * Floating WhatsApp button — sits bottom-right above the sticky cart.
 * Many families in this community communicate primarily via WhatsApp.
 */
export default function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/15165551212?text=Asalamu%20Alaikum%20-%20I%20have%20a%20question%20about%20MI-NY"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed z-40 bottom-24 right-4 sm:bottom-6 sm:right-6 h-12 w-12 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
    >
      <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
        <path
          fill="currentColor"
          d="M16 .395C7.473.395.555 7.314.555 15.84c0 2.815.74 5.456 2.046 7.738L.555 31.605l8.215-2.014a15.4 15.4 0 0 0 7.23 1.788c8.527 0 15.445-6.918 15.445-15.444C31.445 7.314 24.527.395 16 .395Zm0 28.314a13.13 13.13 0 0 1-6.683-1.823l-.479-.288-4.873 1.194 1.234-4.748-.31-.488A13.05 13.05 0 0 1 2.97 15.84C2.97 8.66 8.82 2.81 16 2.81c7.18 0 13.03 5.85 13.03 13.03 0 7.18-5.85 12.87-13.03 12.87Zm7.155-9.738c-.39-.195-2.31-1.14-2.667-1.27-.358-.13-.618-.195-.878.196-.26.39-1.007 1.27-1.235 1.53-.228.26-.455.293-.846.098-.39-.195-1.65-.608-3.144-1.94-1.162-1.036-1.948-2.317-2.176-2.708-.228-.39-.024-.602.17-.797.175-.174.39-.455.585-.683.196-.228.26-.39.39-.65.13-.26.065-.488-.033-.683-.098-.195-.878-2.114-1.203-2.894-.317-.76-.638-.658-.878-.671l-.748-.014c-.26 0-.683.098-1.04.488s-1.366 1.333-1.366 3.252c0 1.92 1.4 3.77 1.595 4.03.195.26 2.756 4.208 6.677 5.901.934.402 1.66.643 2.226.823.935.297 1.785.255 2.457.155.75-.112 2.31-.945 2.636-1.858.325-.913.325-1.694.228-1.858-.098-.163-.358-.26-.748-.456Z"
        />
      </svg>
    </a>
  );
}
