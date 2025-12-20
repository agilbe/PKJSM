import styled from '@emotion/styled';
import { Global } from '@emotion/react';
import { useAppStore } from '@/store/appStore';
import { Header } from '@/components/Header';
import { WelcomeView } from '@/views/WelcomeView';
import { EditorView } from '@/views/EditorView';
import { globalStyles } from '@/styles/global';
import { useTheme } from '@/hooks/useTheme';

const AppContainer = styled.div<{ colors: ReturnType<typeof useTheme> }>`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: ${(props) => props.colors.background};
  color: ${(props) => props.colors.text};
`;

const Main = styled.main`
  flex: 1;
  overflow: hidden;
`;

const PkApp = () => {
  const { isFileLoaded } = useAppStore();
  const colors = useTheme();

  return (
    <>
      <Global styles={globalStyles} />
      <AppContainer colors={colors}>
        <Header />
        <Main>
          {!isFileLoaded ? <WelcomeView /> : <EditorView />}
        </Main>
      </AppContainer>
    </>
  );
}

export default PkApp;
