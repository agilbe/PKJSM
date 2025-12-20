import React from 'react';
import styled from '@emotion/styled';
import { useAppStore } from '@/store/appStore';
import { colors } from '@/styles/global';

const OverviewContainer = styled.div`
  max-width: 600px;
`;

const Title = styled.h2`
  margin-bottom: 1.5rem;
  color: ${colors.primary};
`;

const OverviewGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const InfoRow = styled.div`
  display: flex;
  padding: 0.5rem;
  background-color: ${colors.rowBackground};
  border-radius: 4px;
`;

const Label = styled.span`
  font-weight: 600;
  width: 150px;
  color: ${colors.textSecondary};
`;

const Value = styled.span`
  color: ${colors.text};
`;

export const SaveOverview: React.FC = () => {
  const { saveFile, isFileLoaded } = useAppStore();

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
      <Title>Save File Overview</Title>
      <OverviewGrid>
        <InfoRow>
          <Label>File Name:</Label>
          <Value>{fileName}</Value>
        </InfoRow>
        <InfoRow>
          <Label>Game:</Label>
          <Value>{metadata.game}</Value>
        </InfoRow>
        <InfoRow>
          <Label>Trainer Name:</Label>
          <Value>{metadata.trainerName}</Value>
        </InfoRow>
        <InfoRow>
          <Label>Trainer ID:</Label>
          <Value>{metadata.trainerId}</Value>
        </InfoRow>
        <InfoRow>
          <Label>Play Time:</Label>
          <Value>{metadata.playTime}</Value>
        </InfoRow>
        <InfoRow>
          <Label>Badges:</Label>
          <Value>{metadata.badges}</Value>
        </InfoRow>
        <InfoRow>
          <Label>Pokedex:</Label>
          <Value>
            {metadata.pokedexCaught} caught / {metadata.pokedexSeen} seen
          </Value>
        </InfoRow>
      </OverviewGrid>
    </OverviewContainer>
  );
};
