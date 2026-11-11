// Auth / API config — production (non-vps) hosts
// export const baseUrl = "https://manage.cefonlineacademy.com/api/";
// export const frontendUrl = "https://cefonlineacademy.com/";

// Auth / API config. Reads from .env.local when set, otherwise falls back to production.
export const baseUrl =
  import.meta.env.VITE_API_BASE_URL || "https://manage.cefonlineacademy.com/api/";
export const frontendUrl =
  import.meta.env.VITE_FRONTEND_URL || "https://cefonlineacademy.com/";

// Local
// export const baseUrl = "http://localhost:8000/api/";
// export const frontendUrl = "http://localhost:3000/";

// Dev
// export const baseUrl = "https://dev.cefonlineacademy.com/api/";
