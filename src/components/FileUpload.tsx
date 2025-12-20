import React from 'react';
import { useAppStore } from '@/store/appStore';
import { openSaveFile } from '@/utils/platform';
import { parseSaveFile } from '@/utils/saveParser';

export const FileUpload: React.FC = () => {
  const { loadSaveFile } = useAppStore();
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleFileOpen = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await openSaveFile();
      if (!result) {
        setIsLoading(false);
        return;
      }

      const metadata = parseSaveFile(result.data);

      loadSaveFile({
        fileName: result.fileName,
        filePath: result.filePath,
        data: result.data,
        metadata,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load file');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="file-upload">
      <button onClick={handleFileOpen} disabled={isLoading}>
        {isLoading ? 'Loading...' : 'Open Save File'}
      </button>
      {error && <div className="error">{error}</div>}
    </div>
  );
};
