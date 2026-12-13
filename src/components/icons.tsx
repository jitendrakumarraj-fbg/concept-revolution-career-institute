import type { ReactNode, SVGProps } from "react";

export type IconName =
  | "arrowRight"
  | "arrowUpRight"
  | "award"
  | "badge"
  | "book"
  | "building"
  | "camera"
  | "check"
  | "chevronRight"
  | "clock"
  | "close"
  | "compass"
  | "graduation"
  | "heart"
  | "layers"
  | "mapPin"
  | "menu"
  | "message"
  | "notebook"
  | "phone"
  | "plus"
  | "school"
  | "shield"
  | "spark"
  | "star"
  | "sun"
  | "target"
  | "train"
  | "users"
  | "whatsapp";

const iconPaths: Record<IconName, ReactNode> = {
  arrowRight: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  arrowUpRight: (
    <>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m8.5 13.5-1.6 7 5.1-2.8 5.1 2.8-1.6-7" />
    </>
  ),
  badge: (
    <>
      <path d="M12 3.2 14.6 5l3.2.2.2 3.2 1.8 2.6-1.8 2.6-.2 3.2-3.2.2L12 20.8 9.4 19l-3.2-.2-.2-3.2L4.2 13l1.8-2.6.2-3.2L9.4 5 12 3.2Z" />
      <path d="m9.4 12.4 1.7 1.7 3.6-3.8" />
    </>
  ),
  book: (
    <>
      <path d="M12 6.6C10.2 5.2 7.8 4.6 4.5 4.6v13.9c3.3 0 5.7.6 7.5 2 1.8-1.4 4.2-2 7.5-2V4.6c-3.3 0-5.7.6-7.5 2Z" />
      <path d="M12 6.6v13.9" />
    </>
  ),
  building: (
    <>
      <path d="M4 21h16" />
      <path d="M6 21V8l6-4 6 4v13" />
      <path d="M9.5 21v-5h5v5" />
      <path d="M9.5 11h.01M14.5 11h.01M9.5 14h.01M14.5 14h.01" />
    </>
  ),
  camera: (
    <>
      <path d="M4.5 8.5h3l1.5-2h6l1.5 2h3a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 19.5 18h-15A1.5 1.5 0 0 1 3 16.5v-6.5a1.5 1.5 0 0 1 1.5-1.5Z" />
      <circle cx="12" cy="13" r="3.2" />
    </>
  ),
  check: <path d="m5 12.5 4.2 4.2L19 6.8" />,
  chevronRight: <path d="m9 18 6-6-6-6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3 6.3-2.1Z" />
    </>
  ),
  graduation: (
    <>
      <path d="m2.5 9 9.5-4.7L21.5 9 12 13.7 2.5 9Z" />
      <path d="M6.5 11.1v4.2c0 1.5 2.5 2.9 5.5 2.9s5.5-1.4 5.5-2.9v-4.2" />
      <path d="M21.5 9v5.5" />
    </>
  ),
  heart: (
    <path d="M12 20.2 4.8 13a4.8 4.8 0 0 1 0-6.8 4.8 4.8 0 0 1 6.8 0l.4.4.4-.4a4.8 4.8 0 0 1 6.8 0 4.8 4.8 0 0 1 0 6.8L12 20.2Z" />
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 16 9 5 9-5" />
    </>
  ),
  mapPin: (
    <>
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  message: (
    <>
      <path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.6-.8L4 20.5l1.3-4.2a8.5 8.5 0 1 1 15.2-4.8Z" />
      <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
    </>
  ),
  notebook: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 3v18" />
      <path d="M12.5 8h3M12.5 12h3M12.5 16h2" />
    </>
  ),
  phone: (
    <path d="M6.2 3.5h3.2l1.5 4.2-2.2 1.6a14.5 14.5 0 0 0 5.9 5.9l1.6-2.2 4.3 1.5v3.2a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 4.2 5.7a2 2 0 0 1 2-2.2Z" />
  ),
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  school: (
    <>
      <path d="M3 21h18" />
      <path d="M5 21V9.5l7-4.5 7 4.5V21" />
      <path d="M9.5 21v-5.5h5V21" />
      <path d="M9.5 11.5h.01M14.5 11.5h.01" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 19 6v5.2c0 4.5-2.8 7.9-7 9.8-4.2-1.9-7-5.3-7-9.8V6l7-3Z" />
      <path d="m9.3 11.8 1.8 1.8 3.7-3.8" />
    </>
  ),
  spark: (
    <>
      <path d="m12 3 1.7 5.1L19 10l-5.3 1.9L12 17l-1.7-5.1L5 10l5.3-1.9L12 3Z" />
      <path d="M19 16.5 19.8 19l2.2.8-2.2.8L19 23l-.8-2.4-2.2-.8 2.2-.8.8-2.5Z" />
    </>
  ),
  star: (
    <path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.2 1.1 5.9-5.3-2.8-5.3 2.8 1.1-5.9-4.3-4.2 5.9-.8L12 3.5Z" />
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.2" />
    </>
  ),
  train: (
    <>
      <rect x="5" y="3" width="14" height="14" rx="3" />
      <path d="M8 21l2-3M16 21l-2-3" />
      <path d="M8 8h8" />
      <path d="M8.5 13.5h.01M15.5 13.5h.01" />
      <path d="M12 3v5" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3 2.6-5.2 6-5.2s6 2.2 6 5.2" />
      <path d="M16 5.2a3.2 3.2 0 0 1 0 6.1" />
      <path d="M18 14.8c2 .8 3.2 2.6 3.2 5.2" />
    </>
  ),
  whatsapp: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12.04 2a9.9 9.9 0 0 0-8.5 15.06L2 22l5.08-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.01.89.9-2.94-.2-.31a8.2 8.2 0 1 1 6.79 3.68Zm4.5-6.14c-.25-.13-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.65.8-.8.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.29Z"
    />
  ),
};

type IconProps = Omit<SVGProps<SVGSVGElement>, "name"> & {
  name: IconName;
  size?: number;
};

export function Icon({ name, size = 24, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {iconPaths[name]}
    </svg>
  );
}
