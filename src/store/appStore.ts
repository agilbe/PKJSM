import { create } from 'zustand';
import { SaveFile } from '@/types/save';

interface AppState {
  // Save file state
  saveFile: SaveFile | null;
  isFileLoaded: boolean;

  // UI state
  activeTab: string;
  isDirty: boolean; // Track if there are unsaved changes

  // Actions
  loadSaveFile: (file: SaveFile) => void;
  clearSaveFile: () => void;
  setActiveTab: (tab: string) => void;
  markDirty: () => void;
  markClean: () => void;
  updateSaveData: (data: ArrayBuffer) => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Initial state
  saveFile: null,
  isFileLoaded: false,
  activeTab: 'overview',
  isDirty: false,

  // Actions
  loadSaveFile: (file) =>
    set({
      saveFile: file,
      isFileLoaded: true,
      isDirty: false,
      activeTab: 'overview',
    }),

  clearSaveFile: () =>
    set({
      saveFile: null,
      isFileLoaded: false,
      isDirty: false,
      activeTab: 'overview',
    }),

  setActiveTab: (tab) =>
    set({ activeTab: tab }),

  markDirty: () =>
    set({ isDirty: true }),

  markClean: () =>
    set({ isDirty: false }),

  updateSaveData: (data) =>
    set((state) => ({
      saveFile: state.saveFile
        ? { ...state.saveFile, data }
        : null,
      isDirty: true,
    })),
}));
