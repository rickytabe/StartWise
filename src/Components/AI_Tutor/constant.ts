export const API_KEY = import.meta.env.VITE_APP_GEMINI_API_KEY ?? "";
export const MODELS = {
  FLASH: "gemini-2.5-flash-preview-04-17",
  PRO: "gemini-1.5-pro-latest",
  PRO_8B: "gemini-1.5-pro-8b",
  ULTRA: "gemini-1.5-flash-8b",
  IMAGE_GEN: "gemini-2.0-flash-preview-image-generation",
};