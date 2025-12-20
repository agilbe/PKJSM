import React from 'react';
import styled from '@emotion/styled';
import { useAppStore } from '@/store/appStore';
import { useTheme } from '@/hooks/useTheme';

const OverviewContainer = styled.div`
  max-width: 600px;
`;

const Title = styled.h2<{ colors: ReturnType<typeof useTheme> }>`
  margin-bottom: 1.5rem;
  color: ${(props) => props.colors.primary};
`;

const OverviewGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const InfoRow = styled.div<{ colors: ReturnType<typeof useTheme> }>`
  display: flex;
  padding: 0.5rem;
  background-color: ${(props) => props.colors.rowBackground};
  border-radius: 4px;
`;

const Label = styled.span<{ colors: ReturnType<typeof useTheme> }>`
  font-weight: 600;
  width: 150px;
  color: ${(props) => props.colors.textSecondary};
`;

const Value = styled.span<{ colors: ReturnType<typeof useTheme> }>`
  color: ${(props) => props.colors.text};
`;

export const SaveOverview: React.FC = () => {
  const { saveFile, isFileLoaded } = useAppStore();
  const colors = useTheme();

  if (!isFileLoaded || !saveFile) {
    return (
      <OverviewContainer>
        <p>No save file loaded</p>
      </OverviewContainer>
    );
  }

  const { metadata, fileName } = saveFile;

  return (
    <OverviewContainer>
      <Title colors={colors}>Save File Overview</Title>
      <OverviewGrid>
        <InfoRow colors={colors}>
          <Label colors={colors}>File Name:</Label>
          <Value colors={colors}>{fileName}</Value>
        </InfoRow>
        <InfoRow colors={colors}>
          <Label colors={colors}>Game:</Label>
          <Value colors={colors}>{metadata.game}</Value>
        </InfoRow>
        <InfoRow colors={colors}>
          <Label colors={colors}>Trainer Name:</Label>
          <Value colors={colors}>{metadata.trainerName}</Value>
        </InfoRow>
        <InfoRow colors={colors}>
          <Label colors={colors}>Trainer ID:</Label>
          <Value colors={colors}>{metadata.trainerId}</Value>
        </InfoRow>
        <InfoRow colors={colors}>
          <Label colors={colors}>Play Time:</Label>
          <Value colors={colors}>{metadata.playTime}</Value>
        </InfoRow>
        <InfoRow colors={colors}>
          <Label colors={colors}>Badges:</Label>
          <Value colors={colors}>{metadata.badges}</Value>
        </InfoRow>
        <InfoRow colors={colors}>
          <Label colors={colors}>Pokedex:</Label>
          <Value colors={colors}>
            {metadata.pokedexCaught} caught / {metadata.pokedexSeen} seen
          </Value>
        </InfoRow>
      </OverviewGrid>
    </OverviewContainer>
  );
};
