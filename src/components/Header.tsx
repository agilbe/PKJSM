import React from 'react';
import { useAppStore } from '@/store/appStore';
import { saveSaveFile } from '@/utils/platform';

export const Header: React.FC = () => {
  const { saveFile, isDirty, clearSaveFile, markClean } = useAppStore();

  const handleSave = async () => {
    if (!saveFile) return;

    const success = await saveSaveFile(saveFile.fileName, saveFile.data);
    if (success) {
      markClean();
    }
  };

  const handleClose = () => {
    if (isDirty) {
      const confirm = window.confirm(
        'You have unsaved changes. Are you sure you want to close?'
      );
      if (!confirm) return;
    }
    clearSaveFile();
  };

  return (
    <header className="app-header">
      <h1>PKJSM</h1>
      {saveFile && (
        <div className="header-actions">
          <button onClick={handleSave} disabled={!isDirty}>
            Save {isDirty && '*'}
          </button>
          <button onClick={handleClose}>Close File</button>
        </div>
      )}
    </header>
  );
};
