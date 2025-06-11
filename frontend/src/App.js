import React, { useState } from 'react';
import './App.css';
import {
  Header,
  SimXAvatar,
  SimXAdmin,
  FeaturesSection,
  Footer
} from './components';

function App() {
  const [avatarActive, setAvatarActive] = useState(false);
  const [adminVisible, setAdminVisible] = useState(false);

  return (
    <div className="App min-h-screen bg-white">
      <Header />
      
      {/* Main SimX Section - Now Center Stage */}
      <SimXAvatar 
        isActive={avatarActive}
        onToggle={() => setAvatarActive(!avatarActive)}
        showAdmin={adminVisible}
        onAdminToggle={() => setAdminVisible(!adminVisible)}
      />
      
      <FeaturesSection />
      <Footer />
      
      {/* SimX Admin Dashboard */}
      <SimXAdmin 
        isVisible={adminVisible}
        onClose={() => setAdminVisible(false)}
      />
    </div>
  );
}

export default App;