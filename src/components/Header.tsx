import React from 'react';
import styled from '@emotion/styled';
import { useAppStore } from '@/store/appStore';
import { saveSaveFile } from '@/utils/platform';
import { colors } from '@/styles/global';

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: ${colors.surface};
  border-bottom: 1px solid ${colors.border};
`;

const Title = styled.h1`
  font-size: 1.5rem;
  color: ${colors.primary};
`;

const HeaderActions = styled.div`
  display: flex;
  gap: 0.5rem;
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
    <HeaderContainer>
      <Title>PKJSM</Title>
      {saveFile && (
        <HeaderActions>
          <Button onClick={handleSave} disabled={!isDirty}>
            Save {isDirty && '*'}
          </Button>
          <Button onClick={handleClose}>Close File</Button>
        </HeaderActions>
      )}
    </HeaderContainer>
  );
};
