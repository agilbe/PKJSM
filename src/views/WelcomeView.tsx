import React from 'react';
import styled from '@emotion/styled';
import { FileUpload } from '@/components/FileUpload';
import { colors } from '@/styles/global';

const WelcomeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  gap: 2rem;
`;

const Title = styled.h2`
  font-size: 2rem;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: ${colors.textSecondary};
`;

export const WelcomeView: React.FC = () => {
  return (
    <WelcomeContainer>
      <Title>Welcome to PKJSM</Title>
      <Subtitle>Pokemon Save File Editor</Subtitle>
      <FileUpload />
    </WelcomeContainer>
  );
};
