// Logos des réseaux sociaux (SVG inline, aucune dépendance externe).
type Props = { code: string; size?: number; className?: string };

export default function BrandIcon({ code, size = 40, className }: Props) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", className, role: "img" as const };
  switch (code) {
    case "whatsapp":
      return (
        <svg {...common} aria-label="WhatsApp">
          <rect width="24" height="24" rx="6" fill="#25D366" />
          <path
            d="M12 4.6a7.4 7.4 0 0 0-6.4 11.1L4.6 19.4l3.8-1a7.4 7.4 0 1 0 3.6-13.8z"
            fill="none" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round"
          />
          <path
            d="M9.3 8.6c.2-.3.6-.3.8 0l.7 1.3c.1.2.1.4-.1.6l-.5.6c.6 1.2 1.6 2.1 2.8 2.700l.6-.6c.2-.2.4-.2.6-.1l1.3.7c.3.2.3.5.1.9-.5 1-1.7 1.2-2.8.7-2.2-.9-3.8-2.6-4.4-4.3-.3-.9.1-1.7.9-2.500z"
            fill="#fff"
          />
        </svg>
      );
    case "telegram":
      return (
        <svg {...common} aria-label="Telegram">
          <circle cx="12" cy="12" r="12" fill="#26A5E4" />
          <path d="M5.2 11.800l11.6-4.500c.5-.2 1 .1.8.9l-2 9.300c-.1.6-.5.8-1 .5l-3-2.2-1.5 1.400c-.2.2-.3.3-.6.300l.2-3.1 5.6-5c.2-.2-.1-.3-.4-.1l-6.9 4.3-3-.9c-.6-.2-.6-.6.2-.9z" fill="#fff" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common} aria-label="Instagram">
          <defs>
            <radialGradient id="ig-g" cx="30%" cy="107%" r="140%">
              <stop offset="0" stopColor="#FFDD55" />
              <stop offset=".1" stopColor="#FFDD55" />
              <stop offset=".5" stopColor="#FF543E" />
              <stop offset="1" stopColor="#C837AB" />
            </radialGradient>
          </defs>
          <rect width="24" height="24" rx="6.5" fill="url(#ig-g)" />
          <rect x="5.5" y="5.5" width="13" height="13" rx="4" fill="none" stroke="#fff" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" strokeWidth="1.6" />
          <circle cx="16.2" cy="7.8" r="1" fill="#fff" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common} aria-label="Facebook">
          <circle cx="12" cy="12" r="12" fill="#1877F2" />
          <path d="M13.3 24v-8.500h2.800l.5-3.300h-3.300V10c0-1 .4-1.7 1.8-1.700h1.600V5.400c-.3 0-1.3-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.200v2.800H7.200v3.300H10V24z" fill="#fff" />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...common} aria-label="TikTok">
          <rect width="24" height="24" rx="6" fill="#000" />
          <path d="M13.3 5v9.200a2.3 2.3 0 1 1-2.3-2.3" fill="none" stroke="#25F4EE" strokeWidth="2" strokeLinecap="round" transform="translate(-.8 .6)" />
          <path d="M13.3 5v9.200a2.3 2.3 0 1 1-2.3-2.3" fill="none" stroke="#FE2C55" strokeWidth="2" strokeLinecap="round" transform="translate(.8 -.4)" />
          <path d="M13.3 5v9.200a2.3 2.3 0 1 1-2.3-2.3" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          <path d="M13.3 5c.2 1.8 1.4 3 3.3 3.2" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "snapchat":
      return (
        <svg {...common} aria-label="Snapchat">
          <rect width="24" height="24" rx="6" fill="#FFFC00" />
          <path
            d="M12 4.500c-2.3 0-3.7 1.7-3.7 3.800v1.600c-.4.1-.9 0-1.3-.2-.4 0-.7.3-.5.6.3.5 1 .8 1.6 1-.2.8-1 1.7-2 2-.3.1-.2.5.2.7.6.3 1.1.3 1.4.6.1.4.3.7.8.8.9 0 1.5.2 2 .5.6.4 1.1.6 1.5.6s.9-.2 1.5-.6c.5-.3 1.1-.5 2-.5.5-.1.7-.4.8-.8.3-.3.8-.3 1.4-.6.4-.2.5-.6.2-.7-1-.3-1.8-1.2-2-2 .6-.2 1.3-.5 1.6-1 .2-.3-.1-.6-.5-.6-.4.2-.9.3-1.3.2V8.300C15.7 6.2 14.3 4.5 12 4.500z"
            fill="#fff" stroke="#111" strokeWidth=".9" strokeLinejoin="round"
          />
        </svg>
      );
    case "twitter":
      return (
        <svg {...common} aria-label="X">
          <rect width="24" height="24" rx="6" fill="#000" />
          <path d="M6 5.800h3.200l8.8 12.400h-3.200z" fill="#fff" />
          <path d="M6.3 18.200l5.1-5.800M12.9 11.200l4.8-5.4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "google":
      return (
        <svg {...common} aria-label="Google">
          <rect width="24" height="24" rx="6" fill="#fff" stroke="#e5e7eb" />
          <g fill="none" strokeWidth="3.2">
            <path d="M18.3 8.200A7 7 0 0 0 12 5" stroke="#EA4335" />
            <path d="M12 5a7 7 0 0 0-6.2 10.3" stroke="#EA4335" />
            <path d="M5.8 15.300A7 7 0 0 0 12 19" stroke="#FBBC05" />
            <path d="M12 19a7 7 0 0 0 6.6-4.7" stroke="#34A853" />
            <path d="M18.6 14.300c.2-.7.4-1.4.400-2.300h-7" stroke="#4285F4" />
          </g>
        </svg>
      );
    default:
      return <span className={className} style={{ fontSize: size * 0.8 }}>📱</span>;
  }
}
