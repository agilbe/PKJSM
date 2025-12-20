import React from 'react';
import styled from '@emotion/styled';
import { useAppStore } from '@/store/appStore';
import { openSaveFile } from '@/utils/platform';
import { parseSaveFile } from '@/utils/saveParser';
import { useTheme } from '@/hooks/useTheme';

const FileUploadContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`;

const Button = styled.button<{ disabled?: boolean; colors: ReturnType<typeof useTheme> }>`
  padding: 0.5rem 1rem;
  background-color: ${(props) => props.colors.primary};
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.2s;

  &:hover:not(:disabled) {
    background-color: ${(props) => props.colors.primaryHover};
  }

  &:disabled {
    background-color: ${(props) => props.colors.border};
    color: ${(props) => props.colors.textSecondary};
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled.div<{ colors: ReturnType<typeof useTheme> }>`
  color: ${(props) => props.colors.error};
  padding: 0.5rem;
  background-color: ${(props) => props.colors.errorBackground};
  border-radius: 4px;
  margin-top: 0.5rem;
`;

export const FileUpload: React.FC = () => {
  const { loadSaveFile } = useAppStore();
  const colors = useTheme();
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
      <Button colors={colors} onClick={handleFileOpen} disabled={isLoading}>
        {isLoading ? 'Loading...' : 'Open Save File'}
      </Button>
      {error && <ErrorMessage colors={colors}>{error}</ErrorMessage>}
    </FileUploadContainer>
  );
};
