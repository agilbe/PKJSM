import React from 'react';
import { FileUpload } from '@/components/FileUpload';
import './WelcomeView.css';

export const WelcomeView: React.FC = () => {
  return (
    <div className="welcome-screen">
      <h2>Welcome to PKJSM</h2>
      <p>Pokemon Save File Editor</p>
      <FileUpload />
    </div>
  );
};
