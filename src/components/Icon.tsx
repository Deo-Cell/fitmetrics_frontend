import type { ReactNode } from 'react';

const paths: Record<string, ReactNode> = {
  dashboard: <><rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /></>,
  dumbbell: <><path d="M6.5 6.5 L6.5 17.5 M3 9 L3 15 M17.5 6.5 L17.5 17.5 M21 9 L21 15 M6.5 12 L17.5 12" /></>,
  catalog: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9 H21 M9 4 V20" /></>,
  chart: <><path d="M3 20 H21 M6 16 L10 12 L14 14 L20 6" /><circle cx="6" cy="16" r="1.2" fill="currentColor" stroke="none" /><circle cx="10" cy="12" r="1.2" fill="currentColor" stroke="none" /><circle cx="14" cy="14" r="1.2" fill="currentColor" stroke="none" /><circle cx="20" cy="6" r="1.2" fill="currentColor" stroke="none" /></>,
  apple: <><path d="M12 7 C9 7 6.5 9 6.5 12.5 C6.5 17 9.5 21 12 21 C14.5 21 17.5 17 17.5 12.5 C17.5 9 15 7 12 7 Z M12 7 C12 5 13 3.5 15 3" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21 C4 16.5 7.5 14 12 14 C16.5 14 20 16.5 20 21" /></>,
  plus: <><path d="M12 5 V19 M5 12 H19" /></>,
  flame: <><path d="M12 3 C 12 7 16 8 16 12 C 16 16 14 18 12 18 C 10 18 8 16 8 13 C 8 11 9 10 10 10 C 10 11.5 11 12 12 12 C 12 9 11 7 12 3 Z M 12 18 C 12 19.5 13 21 14 21 M 12 18 C 12 19.5 11 21 10 21" /></>,
  trophy: <><path d="M8 5 H16 V10 C16 12.2 14.2 14 12 14 C9.8 14 8 12.2 8 10 V5 Z M5 7 H8 M8 7 V10 C8 11 7 11 6 11 C5.5 11 4.5 10.5 4.5 9 C4.5 8 5 7 5 7 Z M19 7 H16 M16 7 V10 C16 11 17 11 18 11 C18.5 11 19.5 10.5 19.5 9 C19.5 8 19 7 19 7 Z M10 14 V18 H14 V14 M8 21 H16 M10 18 H14 V21 H10 V18 Z" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10 H21 M8 3 V7 M16 3 V7" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7 V12 L15 14" /></>,
  check: <><path d="M5 12 L10 17 L19 7" /></>,
  edit: <><path d="M4 20 H8 L19 9 L15 5 L4 16 V20 Z M14 6 L18 10" /></>,
  trash: <><path d="M4 7 H20 M9 7 V4 H15 V7 M6 7 L7 20 H17 L18 7 M10 11 V17 M14 11 V17" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="M16 16 L21 21" /></>,
  chevron: <><path d="M9 6 L15 12 L9 18" /></>,
  chevronDown: <><path d="M6 9 L12 15 L18 9" /></>,
  filter: <><path d="M4 5 H20 L14 13 V20 L10 18 V13 L4 5 Z" /></>,
  bell: <><path d="M6 16 V11 C6 7.7 8.7 5 12 5 C15.3 5 18 7.7 18 11 V16 L20 18 H4 L6 16 Z M10 21 H14" /></>,
  logout: <><path d="M14 4 H6 C5 4 4 5 4 6 V18 C4 19 5 20 6 20 H14 M10 12 H21 M17 8 L21 12 L17 16" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" /></>,
  heart: <><path d="M12 20 C12 20 4 14.5 4 9 C 4 6.5 6 4.5 8.5 4.5 C 10 4.5 11.3 5.3 12 6.5 C 12.7 5.3 14 4.5 15.5 4.5 C 18 4.5 20 6.5 20 9 C 20 14.5 12 20 12 20 Z" /></>,
  bolt: <><path d="M13 3 L5 14 H11 L9 21 L17 10 H11 L13 3 Z" /></>,
  arrow: <><path d="M5 12 H19 M12 5 L19 12 L12 19" /></>,
  arrowUp: <><path d="M12 19 V5 M5 12 L12 5 L19 12" /></>,
  arrowDown: <><path d="M12 5 V19 M5 12 L12 19 L19 12" /></>,
  moon: <><path d="M21 13 A9 9 0 1 1 11 3 A7 7 0 0 0 21 13 Z" /></>,
  sun: <><circle cx="12" cy="12" r="5" /><path d="M12 2 V4 M12 20 V22 M4.2 4.2 L5.6 5.6 M18.4 18.4 L19.8 19.8 M2 12 H4 M20 12 H22 M4.2 19.8 L5.6 18.4 M18.4 5.6 L19.8 4.2" /></>,
  play: <><path d="M7 4 V20 L20 12 Z" fill="currentColor" /></>,
  menu: <><path d="M4 7 H20 M4 12 H20 M4 17 H20" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M12 2 V5 M12 19 V22 M4.2 4.2 L6.3 6.3 M17.7 17.7 L19.8 19.8 M2 12 H5 M19 12 H22 M4.2 19.8 L6.3 17.7 M17.7 6.3 L19.8 4.2" /></>,
  timer: <><circle cx="12" cy="13" r="8" /><path d="M12 13 V9 M9 3 H15 M11 3 V5 H13 V3" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11 V17 M12 7.5 V8.5" strokeLinecap="round" /></>,
  eye: <><path d="M2 12 C 5 6 8.5 4.5 12 4.5 C 15.5 4.5 19 6 22 12 C 19 18 15.5 19.5 12 19.5 C 8.5 19.5 5 18 2 12 Z" /><circle cx="12" cy="12" r="3" /></>,
};

interface IconProps {
  name: string;
  size?: number;
  stroke?: number;
  color?: string;
  opacity?: number;
}

export default function Icon({ name, size = 18, stroke = 1.6, color = "currentColor", opacity = 1 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ opacity }}>
      {paths[name] || null}
    </svg>
  );
}
