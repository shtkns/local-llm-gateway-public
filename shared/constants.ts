// Setting constants
export const isTalkOpenInitially: boolean = false;
export const ratioOfTalkChoiceOpen: number = 0.25;
export const ratioOfTalkChoiceFolded: number = 0.04;
export const isSentByEnter: boolean = true;

// Color constants
export const myBlue: string = "#007FFF";

// Port constants
export const FRONTEND_PORT: number =
  Number(import.meta.env.VITE_FRONTEND_PORT) || 5173;

export const BACKEND_PORT: number =
  Number(import.meta.env.VITE_BACKEND_PORT) || 3001;

export const apiUrl: string =
  import.meta.env.VITE_API_BASE_URL || `http://localhost:${BACKEND_PORT}`;
