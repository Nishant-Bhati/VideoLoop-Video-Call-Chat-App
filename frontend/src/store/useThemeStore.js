import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("VideoLoop-theme") || "forest",
  setTheme: (theme) => {
    localStorage.setItem("VideoLoop-theme", theme);
    set({ theme });
  },
}));
