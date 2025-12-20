import React from 'react';
import { useAppStore } from '@/store/appStore';

export const SaveOverview: React.FC = () => {
  const { saveFile, isFileLoaded } = useAppStore();

  if (!isFileLoaded || !saveFile) {
    return (
      <div className="save-overview">
        <p>No save file loaded</p>
      </div>
    );
  }

  const { metadata, fileName } = saveFile;

  return (
    <div className="save-overview">
      <h2>Save File Overview</h2>
      <div className="overview-grid">
        <div className="info-row">
          <span className="label">File Name:</span>
          <span className="value">{fileName}</span>
        </div>
        <div className="info-row">
          <span className="label">Game:</span>
          <span className="value">{metadata.game}</span>
        </div>
        <div className="info-row">
          <span className="label">Trainer Name:</span>
          <span className="value">{metadata.trainerName}</span>
        </div>
        <div className="info-row">
          <span className="label">Trainer ID:</span>
          <span className="value">{metadata.trainerId}</span>
        </div>
        <div className="info-row">
          <span className="label">Play Time:</span>
          <span className="value">{metadata.playTime}</span>
        </div>
        <div className="info-row">
          <span className="label">Badges:</span>
          <span className="value">{metadata.badges}</span>
        </div>
        <div className="info-row">
          <span className="label">Pokedex:</span>
          <span className="value">
            {metadata.pokedexCaught} caught / {metadata.pokedexSeen} seen
          </span>
        </div>
      </div>
    </div>
  );
};
