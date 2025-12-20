// Platform abstraction for file operations
// Works in both Electron and browser environments

export const isElectron = (): boolean => {
  return window.electron?.isElectron ?? false;
};

export const openSaveFile = async (): Promise<{
  fileName: string;
  filePath?: string;
  data: ArrayBuffer;
} | null> => {
  if (isElectron() && window.electron) {
    // Electron: use native file dialog
    const result = await window.electron.openFile();
    if (!result) return null;
    return {
      fileName: result.filePath.split('/').pop() || 'save.sav',
      filePath: result.filePath,
      data: result.data,
    };
  } else {
    // Browser: use file input
    return new Promise((resolve) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.sav,.gba,.nds,.3ds';

      input.onchange = async (e) => {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (!file) {
          resolve(null);
          return;
        }

        const data = await file.arrayBuffer();
        resolve({
          fileName: file.name,
          data,
        });
      };

      input.click();
    });
  }
};

export const saveSaveFile = async (
  fileName: string,
  data: ArrayBuffer
): Promise<boolean> => {
  if (isElectron() && window.electron) {
    // Electron: use native save dialog
    return await window.electron.saveFile(data);
  } else {
    // Browser: trigger download
    const blob = new Blob([data]);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
    return true;
  }
};
