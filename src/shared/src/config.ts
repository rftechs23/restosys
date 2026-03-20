export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5009';

export const APP_PORTS = {
  pos: 5173,
  kds: 5174,
  web: 5175,
} as const;
