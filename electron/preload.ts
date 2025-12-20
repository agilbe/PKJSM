import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electron', {
  // File system operations for save files
  openFile: () => ipcRenderer.invoke('dialog:openFile'),
  saveFile: (data: ArrayBuffer) => ipcRenderer.invoke('dialog:saveFile', data),

  // Platform detection
  platform: process.platform,
  isElectron: true,
});

// Type definitions for the exposed API
export interface ElectronAPI {
  openFile: () => Promise<{ filePath: string; data: ArrayBuffer } | null>;
  saveFile: (data: ArrayBuffer) => Promise<boolean>;
  platform: NodeJS.Platform;
  isElectron: boolean;
}

declare global {
  interface Window {
    electron?: ElectronAPI;
  }
}
