import React, { useState } from 'react';
import './App.css';
import {
  Header,
  SimXAvatar,
  FeaturesSection,
  Footer
} from './components';

function App() {
  const [avatarActive, setAvatarActive] = useState(false);

  return (
    <div className="App min-h-screen bg-white">
      <Header />
      
      {/* Main SimX Section - Kompakt und optimiert */}
      <SimXAvatar 
        isActive={avatarActive}
        onToggle={() => setAvatarActive(!avatarActive)}
      />
      
      <FeaturesSection />
      <Footer />
    </div>
  );
}

export default App;