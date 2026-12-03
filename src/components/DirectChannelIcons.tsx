import { brandConfig } from "../data/studio-config";

interface DirectChannelIconsProps {
  variant: "light" | "dark";
  className?: string;
}

const CHANNEL_ITEMS = [
  {
    id: "whatsapp",
    href: brandConfig.whatsappHref,
    external: true,
    ariaLabel: `WhatsApp Studio (${brandConfig.phoneDisplay})`,
    title: `WhatsApp · ${brandConfig.phoneDisplay}`,
  },
  {
    id: "phone",
    href: brandConfig.phoneHref,
    external: false,
    ariaLabel: `Call ${brandConfig.phoneDisplay}`,
    title: `Phone · ${brandConfig.phoneDisplay}`,
  },
  {
    id: "email",
    href: `mailto:${brandConfig.contactEmail}`,
    external: false,
    ariaLabel: `Email ${brandConfig.contactEmail}`,
    title: `Email · ${brandConfig.contactEmail}`,
  },
  {
    id: "instagram",
    href: brandConfig.social.instagramUrl,
    external: true,
    ariaLabel: `Instagram ${brandConfig.social.instagramHandle}`,
    title: `Instagram · ${brandConfig.social.instagramHandle}`,
  },
] as const;

function ChannelLogo({ id }: { id: (typeof CHANNEL_ITEMS)[number]["id"] }) {
  switch (id) {
    case "whatsapp":
      return (
        <svg
          className="channel-icon-svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20.5 11.8a8.5 8.5 0 0 1-12.5 7.5L3 21l1.7-4.8A8.5 8.5 0 1 1 20.5 11.8Z" />
          <path
            d="M9.6 8.8c-.2-.4-.4-.4-.6-.4h-.4c-.2 0-.5.1-.7.4s-.8.8-.8 2 .9 2.4 1 2.6c.1.2 1.7 2.6 4.1 3.6 2 .8 2.4.7 2.8.6.4-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.1-.3-.2-.6-.4l-1.4-.7c-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8.9-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.5l.4-.5c.1-.1.2-.3.3-.4s0-.3-.1-.5l-.7-1.6Z"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );
    case "phone":
      return (
        <svg
          className="channel-icon-svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case "email":
      return (
        <svg
          className="channel-icon-svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="16" x="2" y="4" rx="2.5" />
          <path d="m22 6.5-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 6.5" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          className="channel-icon-svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="18" height="18" x="3" y="3" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

/**
 * Shared accessible icon medallions for direct Designmela Studio contact channels.
 */
export function DirectChannelIcons({ variant, className = "" }: DirectChannelIconsProps) {
  const linkClass =
    variant === "dark" ? "editorial-icon-link editorial-icon-link--dark" : "editorial-icon-link";

  return (
    <div className={className} role="group" aria-label="Direct studio channels">
      {CHANNEL_ITEMS.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noopener noreferrer" : undefined}
          className={linkClass}
          aria-label={item.ariaLabel}
          title={item.title}
        >
          <ChannelLogo id={item.id} />
        </a>
      ))}
    </div>
  );
}
