import React from "react";

export type IconName =
  | "login"
  | "arrow_forward"
  | "arrow_back"
  | "verified"
  | "groups"
  | "schedule"
  | "sports_soccer"
  | "sports_basketball"
  | "pool"
  | "sports_tennis"
  | "school"
  | "emoji_events"
  | "newspaper"
  | "location_on"
  | "call"
  | "mail"
  | "send"
  | "pin_drop"
  | "open_in_new"
  | "menu"
  | "close"
  | "photo_camera"
  | "play_circle"
  | "chat"
  | "check_circle";

interface IconProps {
  name: IconName;
  className?: string;
}

export function Icon({ name, className = "w-5 h-5" }: IconProps) {
  const baseProps = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "login":
      return (
        <svg {...baseProps}>
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
          <polyline points="10 17 15 12 10 7" />
          <line x1="15" y1="12" x2="3" y2="12" />
        </svg>
      );
    case "arrow_forward":
      return (
        <svg {...baseProps}>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      );
    case "arrow_back":
      return (
        <svg {...baseProps}>
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
      );
    case "verified":
      return (
        <svg {...baseProps}>
          <path d="M12 2l2.4 2.1 3.1-.3.9 3 2.7 1.6-.9 3 .9 3-2.7 1.6-.9 3-3.1-.3L12 22l-2.4-2.1-3.1.3-.9-3-2.7-1.6.9-3-.9-3 2.7-1.6.9-3 3.1.3L12 2z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      );
    case "groups":
      return (
        <svg {...baseProps}>
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "schedule":
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
    case "sports_soccer":
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="10" />
          <polygon points="12 7 16 10 14.5 15 9.5 15 8 10" />
          <line x1="12" y1="2" x2="12" y2="7" />
          <line x1="21.5" y1="9" x2="16" y2="10" />
          <line x1="18" y1="20" x2="14.5" y2="15" />
          <line x1="6" y1="20" x2="9.5" y2="15" />
          <line x1="2.5" y1="9" x2="8" y2="10" />
        </svg>
      );
    case "sports_basketball":
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2v20" />
          <path d="M4.93 4.93c4.05 4.05 4.05 10.09 0 14.14" />
          <path d="M19.07 4.93c-4.05 4.05-4.05 10.09 0 14.14" />
        </svg>
      );
    case "pool":
      return (
        <svg {...baseProps}>
          <path d="M2 16c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" />
          <path d="M2 20c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" />
          <circle cx="16" cy="7" r="2" />
          <path d="M7 12l4-3 3 2" />
        </svg>
      );
    case "sports_tennis":
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="10" />
          <path d="M5.6 5.6a9 9 0 0 1 0 12.8" />
          <path d="M18.4 5.6a9 9 0 0 0 0 12.8" />
        </svg>
      );
    case "school":
      return (
        <svg {...baseProps}>
          <path d="M22 10l-10-5-10 5 10 5 10-5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case "emoji_events":
      return (
        <svg {...baseProps}>
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
          <path d="M4 22h16" />
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>
      );
    case "newspaper":
      return (
        <svg {...baseProps}>
          <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
          <path d="M18 14h-8" />
          <path d="M15 18h-5" />
          <path d="M10 6h8v4h-8V6Z" />
        </svg>
      );
    case "location_on":
    case "pin_drop":
      return (
        <svg {...baseProps}>
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case "call":
      return (
        <svg {...baseProps}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case "mail":
      return (
        <svg {...baseProps}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case "send":
      return (
        <svg {...baseProps}>
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      );
    case "open_in_new":
      return (
        <svg {...baseProps}>
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      );
    case "menu":
      return (
        <svg {...baseProps}>
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
        </svg>
      );
    case "close":
      return (
        <svg {...baseProps}>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      );
    case "photo_camera":
      return (
        <svg {...baseProps}>
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      );
    case "play_circle":
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="10" />
          <polygon points="10 8 16 12 10 16 10 8" />
        </svg>
      );
    case "chat":
      return (
        <svg {...baseProps}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "check_circle":
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="10" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      );
  }
}
