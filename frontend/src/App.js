import React, { useState } from 'react';
import './App.css';
import {
  Header,
  HeroSection,
  InteractiveDemo,
  FeaturesSection,
  ContentTypesSection,
  AICapabilitiesSection,
  Footer,
  AIAvatar
} from './components';

function App() {
  const [avatarActive, setAvatarActive] = useState(false);

  return (
    <div className="App min-h-screen bg-white">
      <Header />
      <HeroSection />
      <InteractiveDemo />
      <FeaturesSection />
      <ContentTypesSection />
      <AICapabilitiesSection />
      <Footer />
      
      {/* AI Avatar - Always present but expandable */}
      <AIAvatar 
        isActive={avatarActive}
        onToggle={() => setAvatarActive(!avatarActive)}
      />
    </div>
  );
}

export default App;