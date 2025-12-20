import React from 'react';
import styled from '@emotion/styled';
import { FileUpload } from '@/components/FileUpload';
import { useTheme } from '@/hooks/useTheme';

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

const Subtitle = styled.p<{ colors: ReturnType<typeof useTheme> }>`
  font-size: 1.2rem;
  color: ${(props) => props.colors.textSecondary};
`;

export const WelcomeView: React.FC = () => {
  const colors = useTheme();

  return (
    <WelcomeContainer>
      <Title>Welcome to PKJSM</Title>
      <Subtitle colors={colors}>A JS Pokemon Save Manager</Subtitle>
      <FileUpload />
    </WelcomeContainer>
  );
};
