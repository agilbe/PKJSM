import React from 'react';
import { SaveOverview } from '@/components/SaveOverview';
import './EditorView.css';

export const EditorView: React.FC = () => {
  return (
    <div className="editor-view">
      <nav className="sidebar">
        <h3>Editor</h3>
        <ul>
          <li>Overview</li>
          <li>Trainer Info</li>
          <li>Pokemon Party</li>
          <li>Pokemon PC</li>
          <li>Items</li>
          <li>Pokedex</li>
        </ul>
      </nav>
      <div className="content">
        <SaveOverview />
      </div>
    </div>
  );
};
