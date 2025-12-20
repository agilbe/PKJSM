import React from 'react';
import styled from '@emotion/styled';
import { useAppStore } from '@/store/appStore';
import { saveSaveFile } from '@/utils/platform';
import { useTheme } from '@/hooks/useTheme';
import { themes, ThemeName } from '@/styles/themes';

const HeaderContainer = styled.header<{ colors: ReturnType<typeof useTheme> }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: ${(props) => props.colors.surface};
  border-bottom: 1px solid ${(props) => props.colors.border};
`;

const Title = styled.h1<{ colors: ReturnType<typeof useTheme> }>`
  font-size: 1.5rem;
  color: ${(props) => props.colors.primary};
`;

const HeaderActions = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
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

const ThemeSelect = styled.select<{ colors: ReturnType<typeof useTheme> }>`
  padding: 0.5rem;
  background-color: ${(props) => props.colors.surface};
  color: ${(props) => props.colors.text};
  border: 1px solid ${(props) => props.colors.border};
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;

  &:hover {
    border-color: ${(props) => props.colors.primary};
  }
`;

export const Header: React.FC = () => {
  const { saveFile, isDirty, clearSaveFile, markClean, themeName, setTheme } = useAppStore();
  const colors = useTheme();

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

  const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTheme(e.target.value as ThemeName);
  };

  return (
    <HeaderContainer colors={colors}>
      <Title colors={colors}>PKJSM</Title>
      <HeaderActions>
        {saveFile && (
          <>
            <Button colors={colors} onClick={handleClose}>
              Close File
            </Button>
            <Button colors={colors} onClick={handleSave} disabled={!isDirty}>
              Save {isDirty && '*'}
            </Button>
          </>
        )}
        <ThemeSelect colors={colors} value={themeName} onChange={handleThemeChange}>
          {Object.entries(themes).map(([key, theme]) => (
            <option key={key} value={key}>
              {theme.name}
            </option>
          ))}
        </ThemeSelect>
      </HeaderActions>
    </HeaderContainer>
  );
};
