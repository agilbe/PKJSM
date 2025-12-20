import React from 'react';
import styled from '@emotion/styled';
import { Global } from '@emotion/react';
import { useAppStore } from '@/store/appStore';
import { Header } from '@/components/Header';
import { WelcomeView } from '@/views/WelcomeView';
import { EditorView } from '@/views/EditorView';
import { globalStyles, colors } from '@/styles/global';

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: ${colors.background};
  color: ${colors.text};
`;

const Main = styled.main`
  flex: 1;
  overflow: hidden;
`;

function App() {
  const { isFileLoaded } = useAppStore();

  return (
    <>
      <Global styles={globalStyles} />
      <AppContainer>
        <Header />
        <Main>
          {!isFileLoaded ? <WelcomeView /> : <EditorView />}
        </Main>
      </AppContainer>
    </>
  );
}

export default App;
