// src/store.ts
import { AppStoreTypes } from "@/types/AppStoreTypes";
import { create } from "zustand";
import { persist, PersistOptions } from "zustand/middleware";

type AppPersist = (
  config: (set: any, get: any, api: any) => AppStoreTypes,
  options: PersistOptions<AppStoreTypes, Partial<AppStoreTypes>>
) => any;

const useAppStore = create<AppStoreTypes>(
  (persist as AppPersist)(
    (set) => ({
      activeLanguage: "tk",

      setLanguage: (lang) => set({ activeLanguage: lang }),
    }),
    {
      name: "app-storage",
      partialize: (state) => ({
        activeLanguage: state.activeLanguage,
      }),
    }
  )
);

export default useAppStore;
