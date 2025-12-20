import React from 'react';
import styled from '@emotion/styled';
import { useAppStore } from '@/store/appStore';
import { openSaveFile } from '@/utils/platform';
import { parseSaveFile } from '@/utils/saveParser';
import { colors } from '@/styles/global';

const FileUploadContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`;

const Button = styled.button<{ disabled?: boolean }>`
  padding: 0.5rem 1rem;
  background-color: ${colors.primary};
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.2s;

  &:hover:not(:disabled) {
    background-color: ${colors.primaryHover};
  }

  &:disabled {
    background-color: ${colors.border};
    color: ${colors.textSecondary};
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled.div`
  color: ${colors.error};
  padding: 0.5rem;
  background-color: ${colors.errorBackground};
  border-radius: 4px;
  margin-top: 0.5rem;
`;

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
    <FileUploadContainer>
      <Button onClick={handleFileOpen} disabled={isLoading}>
        {isLoading ? 'Loading...' : 'Open Save File'}
      </Button>
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </FileUploadContainer>
  );
};
