import React from 'react';
import { useAppStore } from '@/store/appStore';
import { Header } from '@/components/Header';
import { WelcomeView } from '@/views/WelcomeView';
import { EditorView } from '@/views/EditorView';
import './App.css';

function App() {
  const { isFileLoaded } = useAppStore();

  return (
    <div className="app">
      <Header />
      <main className="app-main">
        {!isFileLoaded ? <WelcomeView /> : <EditorView />}
      </main>
    </div>
  );
}

export default App;
