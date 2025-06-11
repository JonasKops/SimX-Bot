import React, { useState } from 'react';
import './App.css';
import {
  Header,
  SimXAvatar,
  FeaturesSection,
  Footer,
  SimXAdminPanel,
  FloatingSimXTutor
} from './components';

function App() {
  const [avatarActive, setAvatarActive] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [simxPosition, setSimxPosition] = useState({ 
    x: 20, 
    y: window.innerHeight - 200 
  });

  // Admin Panel Settings State
  const [adminSettings, setAdminSettings] = useState({
    voiceEnabled: true,
    cameraEnabled: true,
    motionSensors: true,
    chatGPTConnected: false,
    autoRespond: true,
    voiceSpeed: 1.0,
    language: 'de-DE',
    speechBubbleTimeout: 6000,
    avatarMood: 'auto',
    blinkFrequency: 3000,
    speechBubblePosition: 'right',
    autoStart: false
  });

  return (
    <div className="App min-h-screen bg-white">
      <Header onAdminClick={() => setShowAdminPanel(true)} />
      
      {/* Main SimX Section - Kompakt und optimiert */}
      <SimXAvatar 
        isActive={avatarActive}
        onToggle={() => setAvatarActive(!avatarActive)}
      />
      
      <FeaturesSection />
      <Footer />

      {/* Floating SimX Avatar - Interactive */}
      <FloatingSimXTutor
        position={simxPosition}
        onPositionChange={setSimxPosition}
        settings={adminSettings}
      />

      {/* Admin Panel */}
      {showAdminPanel && (
        <SimXAdminPanel
          isVisible={showAdminPanel}
          onClose={() => setShowAdminPanel(false)}
          settings={adminSettings}
          onSettingsChange={setAdminSettings}
        />
      )}
    </div>
  );
}

export default App;