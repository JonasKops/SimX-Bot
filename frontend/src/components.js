import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mic, 
  Camera, 
  Smartphone, 
  Brain, 
  Play, 
  Pause, 
  Volume2, 
  Eye, 
  Hand, 
  Zap,
  ChevronDown,
  Star,
  Users,
  BookOpen,
  Video,
  MessageCircle,
  Settings,
  Menu,
  X,
  BarChart3,
  Cpu,
  Database,
  Monitor,
  Sliders,
  Activity,
  Shield,
  Waves,
  Fingerprint,
  Headphones,
  Gauge
} from 'lucide-react';

// Main SimX Avatar Component - Now Centered and Prominent
export const SimXAvatar = ({ isActive, onToggle, showAdmin, onAdminToggle }) => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [motionData, setMotionData] = useState({ x: 0, y: 0, z: 0 });
  const [recognizedSpeech, setRecognizedSpeech] = useState('');
  const [aiPersonality, setAiPersonality] = useState('friendly');
  const [learningMode, setLearningMode] = useState('adaptive');
  const [emotionalState, setEmotionalState] = useState('happy');
  const videoRef = useRef(null);
  const recognitionRef = useRef(null);

  // Initialize Speech Recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      
      recognitionRef.current.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map(result => result[0])
          .map(result => result.transcript)
          .join('');
        setRecognizedSpeech(transcript);
        
        if (event.results[event.results.length - 1].isFinal) {
          handleSimXResponse(transcript);
        }
      };
    }
  }, []);

  // Device Motion API
  useEffect(() => {
    const handleMotion = (event) => {
      setMotionData({
        x: event.accelerationIncludingGravity?.x || 0,
        y: event.accelerationIncludingGravity?.y || 0,
        z: event.accelerationIncludingGravity?.z || 0
      });
    };

    if (window.DeviceMotionEvent) {
      window.addEventListener('devicemotion', handleMotion);
      return () => window.removeEventListener('devicemotion', handleMotion);
    }
  }, []);

  const handleSimXResponse = (text) => {
    const responses = {
      friendly: [
        "Hallo! Ich bin SimX, dein persönlicher Lern-Assistent. Wie kann ich dir heute helfen?",
        "Das ist eine super Frage! Lass mich dir dabei helfen, das zu verstehen.",
        "Ich sehe, dass du sehr engagiert bist. Das gefällt mir!",
        "Deine Gesten zeigen mir, dass du bereit zum Lernen bist. Perfekt!"
      ],
      professional: [
        "SimX hier. Analysiere deine Anfrage und bereite optimierte Lerninhalte vor.",
        "Basierend auf deinen Sensordaten empfehle ich folgendes Lernmodul.",
        "Deine Lernmuster wurden erfasst. Initiiere angepassten Unterricht.",
        "Erkenne erhöhte Aufmerksamkeit. Starte erweiterte Lernsession."
      ],
      playful: [
        "Hey! SimX hier! 🎉 Bereit für ein spannendes Lernabenteuer?",
        "Wow, deine Bewegungen sind cool! Lass uns zusammen lernen!",
        "SimX ist ready to rock! Was möchtest du heute entdecken?",
        "Deine Energie ist ansteckend! Zeit für interaktives Lernen!"
      ]
    };
    
    const personalityResponses = responses[aiPersonality] || responses.friendly;
    const randomResponse = personalityResponses[Math.floor(Math.random() * personalityResponses.length)];
    
    if ('speechSynthesis' in window) {
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(randomResponse);
      utterance.rate = aiPersonality === 'professional' ? 0.9 : 1.1;
      utterance.pitch = aiPersonality === 'playful' ? 1.2 : 1.0;
      utterance.onend = () => setIsSpeaking(false);
      speechSynthesis.speak(utterance);
    }
  };

  const toggleVoice = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const toggleCamera = async () => {
    if (cameraActive) {
      const stream = videoRef.current?.srcObject;
      stream?.getTracks().forEach(track => track.stop());
      setCameraActive(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setCameraActive(true);
        }
      } catch (error) {
        console.log('Camera access denied or not available');
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 animate-pulse"></div>
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl font-bold text-white mb-4">
            Meet <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">SimX</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Dein intelligenter AI-Avatar mit fortschrittlichen Sensor-Fähigkeiten
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* SimX Avatar Display */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
              {/* Main Avatar */}
              <motion.div
                className="w-64 h-64 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-6xl cursor-pointer relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={isSpeaking ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 0.5, repeat: isSpeaking ? Infinity : 0 }}
                onClick={onToggle}
              >
                <Brain className={`w-24 h-24 ${isSpeaking ? 'animate-pulse' : ''}`} />
                
                {/* Status Ring */}
                <motion.div
                  className="absolute inset-0 rounded-full border-4 border-pink-400"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Sensor Indicators */}
                <div className="absolute -top-4 -right-4 flex flex-col space-y-2">
                  {isListening && (
                    <motion.div
                      className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    >
                      <Mic className="w-3 h-3" />
                    </motion.div>
                  )}
                  {cameraActive && (
                    <motion.div
                      className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <Camera className="w-3 h-3" />
                    </motion.div>
                  )}
                </div>
              </motion.div>

              {/* Avatar Name and Status */}
              <div className="text-center mt-6">
                <h2 className="text-3xl font-bold text-white mb-2">SimX</h2>
                <div className="flex items-center justify-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${isSpeaking ? 'bg-green-400 animate-pulse' : 'bg-blue-400'}`}></div>
                  <span className="text-gray-300">
                    {isSpeaking ? 'Spricht...' : isListening ? 'Hört zu...' : 'Bereit für Interaktion'}
                  </span>
                </div>
              </div>

              {/* Quick Controls */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                <button
                  onClick={toggleVoice}
                  className={`p-4 rounded-xl transition-all ${
                    isListening 
                      ? 'bg-red-500/20 border-red-400 text-red-300' 
                      : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                  } border`}
                >
                  <Mic className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-sm">Voice</div>
                </button>
                
                <button
                  onClick={toggleCamera}
                  className={`p-4 rounded-xl transition-all ${
                    cameraActive 
                      ? 'bg-green-500/20 border-green-400 text-green-300' 
                      : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                  } border`}
                >
                  <Camera className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-sm">Vision</div>
                </button>
                
                <button
                  onClick={onAdminToggle}
                  className="p-4 rounded-xl bg-pink-500/20 border-pink-400 text-pink-300 border hover:bg-pink-500/30 transition-all"
                >
                  <Settings className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-sm">Admin</div>
                </button>
              </div>
            </div>
          </motion.div>

          {/* SimX Capabilities */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Eye className="w-8 h-8 mr-3 text-blue-400" />
                Visual Intelligence
              </h3>
              <p className="text-gray-300 mb-4">
                SimX nutzt Computer Vision für Gesichtserkennung, Emotionsanalyse und Gestenerkennung.
              </p>
              {cameraActive && (
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  className="w-full h-32 bg-black rounded-lg"
                />
              )}
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Headphones className="w-8 h-8 mr-3 text-pink-400" />
                Audio Processing
              </h3>
              <p className="text-gray-300 mb-4">
                Erweiterte Spracherkennung mit natürlicher Sprachverarbeitung und KI-Antworten.
              </p>
              {recognizedSpeech && (
                <div className="bg-black/30 p-3 rounded-lg">
                  <p className="text-sm text-gray-300">Erkannt: "{recognizedSpeech}"</p>
                </div>
              )}
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Smartphone className="w-8 h-8 mr-3 text-purple-400" />
                Sensor Integration
              </h3>
              <p className="text-gray-300 mb-4">
                Vollzugriff auf iPhone-Sensoren für immersive Lernerfahrungen.
              </p>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="bg-black/30 p-2 rounded text-center">
                  <div className="text-purple-400 font-bold">X: {motionData.x.toFixed(1)}</div>
                </div>
                <div className="bg-black/30 p-2 rounded text-center">
                  <div className="text-pink-400 font-bold">Y: {motionData.y.toFixed(1)}</div>
                </div>
                <div className="bg-black/30 p-2 rounded text-center">
                  <div className="text-blue-400 font-bold">Z: {motionData.z.toFixed(1)}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// SimX Admin Dashboard
export const SimXAdmin = ({ isVisible, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [aiSettings, setAiSettings] = useState({
    personality: 'friendly',
    learningMode: 'adaptive',
    voiceSpeed: 1.0,
    responseTime: 'fast',
    emotionalIntelligence: true,
    gestureRecognition: true,
    motionSensitivity: 0.7
  });

  const tabs = [
    { id: 'overview', name: 'Overview', icon: <Monitor className="w-5 h-5" /> },
    { id: 'ai-config', name: 'AI Config', icon: <Brain className="w-5 h-5" /> },
    { id: 'sensors', name: 'Sensors', icon: <Smartphone className="w-5 h-5" /> },
    { id: 'analytics', name: 'Analytics', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'security', name: 'Security', icon: <Shield className="w-5 h-5" /> }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-blue-800">System Status</h3>
                  <Activity className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-blue-600 mb-2">Aktiv</div>
                <div className="text-sm text-blue-600">Alle Systeme funktional</div>
              </div>
              
              <div className="bg-green-50 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-green-800">Lernsessions</h3>
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-green-600 mb-2">1,247</div>
                <div className="text-sm text-green-600">+12% diese Woche</div>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-purple-800">AI Accuracy</h3>
                  <Cpu className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-purple-600 mb-2">98.7%</div>
                <div className="text-sm text-purple-600">Erkennungsrate</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">SimX Aktivität (Letzte 24h)</h3>
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <BarChart3 className="w-12 h-12 mx-auto mb-2" />
                  <p>Echtzeit-Analytics Dashboard</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'ai-config':
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">AI Persönlichkeit</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {['friendly', 'professional', 'playful'].map((personality) => (
                  <button
                    key={personality}
                    onClick={() => setAiSettings({...aiSettings, personality})}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      aiSettings.personality === personality
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-semibold capitalize">{personality}</div>
                    <div className="text-sm text-gray-600 mt-1">
                      {personality === 'friendly' && 'Warm und einladend'}
                      {personality === 'professional' && 'Sachlich und präzise'}
                      {personality === 'playful' && 'Energetisch und spielerisch'}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">Lernmodus</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="font-medium text-gray-700">Adaptives Lernen</label>
                  <input
                    type="checkbox"
                    checked={aiSettings.emotionalIntelligence}
                    onChange={(e) => setAiSettings({...aiSettings, emotionalIntelligence: e.target.checked})}
                    className="w-5 h-5 text-blue-600"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <label className="font-medium text-gray-700">Gestenerkennung</label>
                  <input
                    type="checkbox"
                    checked={aiSettings.gestureRecognition}
                    onChange={(e) => setAiSettings({...aiSettings, gestureRecognition: e.target.checked})}
                    className="w-5 h-5 text-blue-600"
                  />
                </div>
                <div>
                  <label className="font-medium text-gray-700 block mb-2">Sprachgeschwindigkeit</label>
                  <input
                    type="range"
                    min="0.5"
                    max="2.0"
                    step="0.1"
                    value={aiSettings.voiceSpeed}
                    onChange={(e) => setAiSettings({...aiSettings, voiceSpeed: parseFloat(e.target.value)})}
                    className="w-full"
                  />
                  <div className="text-sm text-gray-600">{aiSettings.voiceSpeed}x</div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'sensors':
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">Sensor Konfiguration</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-700">Camera Settings</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Gesichtserkennung</span>
                      <input type="checkbox" defaultChecked className="w-4 h-4" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Emotionsanalyse</span>
                      <input type="checkbox" defaultChecked className="w-4 h-4" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Gestenerkennung</span>
                      <input type="checkbox" defaultChecked className="w-4 h-4" />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-700">Motion Sensors</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-gray-600 block mb-1">Bewegungsempfindlichkeit</label>
                      <input
                        type="range"
                        min="0.1"
                        max="1.0"
                        step="0.1"
                        value={aiSettings.motionSensitivity}
                        onChange={(e) => setAiSettings({...aiSettings, motionSensitivity: parseFloat(e.target.value)})}
                        className="w-full"
                      />
                      <div className="text-xs text-gray-500">{(aiSettings.motionSensitivity * 100).toFixed(0)}%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">Live Sensor Data</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <Camera className="w-5 h-5 text-blue-600 mr-2" />
                    <span className="font-medium text-blue-800">Kamera</span>
                  </div>
                  <div className="text-sm text-blue-600">Status: Aktiv</div>
                  <div className="text-sm text-blue-600">FPS: 30</div>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <Mic className="w-5 h-5 text-green-600 mr-2" />
                    <span className="font-medium text-green-800">Audio</span>
                  </div>
                  <div className="text-sm text-green-600">Status: Aktiv</div>
                  <div className="text-sm text-green-600">Level: 65dB</div>
                </div>
                
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <Smartphone className="w-5 h-5 text-purple-600 mr-2" />
                    <span className="font-medium text-purple-800">Motion</span>
                  </div>
                  <div className="text-sm text-purple-600">Status: Aktiv</div>
                  <div className="text-sm text-purple-600">Rate: 60Hz</div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border">
                <h3 className="font-semibold text-gray-800 mb-4">Interaktion Analytics</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Voice Commands</span>
                    <span className="font-bold text-blue-600">2,847</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Gesture Interactions</span>
                    <span className="font-bold text-green-600">1,923</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Motion Events</span>
                    <span className="font-bold text-purple-600">5,671</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-xl border">
                <h3 className="font-semibold text-gray-800 mb-4">Lernerfolg</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Completion Rate</span>
                    <span className="font-bold text-green-600">94.2%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Avg. Session Time</span>
                    <span className="font-bold text-blue-600">18m 32s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">User Satisfaction</span>
                    <span className="font-bold text-purple-600">4.8/5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'security':
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">Datenschutz & Sicherheit</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center">
                    <Shield className="w-5 h-5 text-green-600 mr-3" />
                    <span className="font-medium text-green-800">End-to-End Verschlüsselung</span>
                  </div>
                  <div className="text-green-600 font-bold">Aktiv</div>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center">
                    <Fingerprint className="w-5 h-5 text-blue-600 mr-3" />
                    <span className="font-medium text-blue-800">Biometrische Authentifizierung</span>
                  </div>
                  <div className="text-blue-600 font-bold">Aktiv</div>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                  <div className="flex items-center">
                    <Database className="w-5 h-5 text-purple-600 mr-3" />
                    <span className="font-medium text-purple-800">Lokale Datenverarbeitung</span>
                  </div>
                  <div className="text-purple-600 font-bold">Aktiv</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">Berechtigungen</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Kamera-Zugriff</span>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Mikrofon-Zugriff</span>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Motion-Sensoren</span>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Speicher-Zugriff</span>
                  <input type="checkbox" className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">SimX Admin Dashboard</h2>
                  <p className="text-blue-100">Erweiterte AI-Avatar Verwaltung</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex">
              {/* Sidebar */}
              <div className="w-64 bg-gray-50 border-r">
                <nav className="p-4 space-y-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                        activeTab === tab.id
                          ? 'bg-blue-100 text-blue-700 border border-blue-200'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {tab.icon}
                      <span className="font-medium">{tab.name}</span>
                    </button>
                  ))}
                </nav>
              </div>

              {/* Content */}
              <div className="flex-1 p-6 overflow-y-auto max-h-[calc(90vh-5rem)]">
                {renderTabContent()}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Header Component
export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-blue-600 text-white shadow-lg relative z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <motion.div
              className="text-3xl font-bold"
              whileHover={{ scale: 1.05 }}
            >
              H5P
              <span className="text-pink-400">AI</span>
            </motion.div>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#examples" className="hover:text-pink-300 transition-colors">Examples & downloads</a>
            <a href="#documentation" className="hover:text-pink-300 transition-colors">Documentation</a>
            <a href="#goals" className="hover:text-pink-300 transition-colors">Goals & roadmap</a>
            <a href="#forum" className="hover:text-pink-300 transition-colors">Forum</a>
            <a href="#login" className="hover:text-pink-300 transition-colors">Log in</a>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="bg-pink-500 hover:bg-pink-600 px-4 py-2 rounded-lg font-medium transition-colors">
              Create free account
            </button>
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="md:hidden py-4"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="flex flex-col space-y-4">
                <a href="#examples" className="hover:text-pink-300 transition-colors">Examples & downloads</a>
                <a href="#documentation" className="hover:text-pink-300 transition-colors">Documentation</a>
                <a href="#goals" className="hover:text-pink-300 transition-colors">Goals & roadmap</a>
                <a href="#forum" className="hover:text-pink-300 transition-colors">Forum</a>
                <a href="#login" className="hover:text-pink-300 transition-colors">Log in</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

// Features Section (Simplified)
export const FeaturesSection = () => {
  const features = [
    {
      icon: <BookOpen className="w-12 h-12" />,
      title: "AI-Enhanced Courses",
      description: "SimX führt durch interaktive Kurse mit personalisiertem Feedback",
      image: "https://images.pexels.com/photos/5212697/pexels-photo-5212697.jpeg"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Collaborative Learning",
      description: "Teile Lernerfahrungen mit SimX als intelligenten Moderator",
      image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f"
    },
    {
      icon: <Settings className="w-12 h-12" />,
      title: "Advanced Analytics",
      description: "SimX analysiert Lernverhalten und optimiert kontinuierlich",
      image: "https://images.pexels.com/photos/9017747/pexels-photo-9017747.jpeg"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Powered by <span className="text-pink-500">SimX</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Erlebe die Zukunft des Lernens mit SimX - deinem intelligenten AI-Avatar Partner
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-blue-400">
                  {feature.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {feature.description}
                </p>
                <button className="text-blue-600 font-semibold hover:text-blue-800 transition-colors">
                  Mit SimX starten →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer Component
export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-bold mb-4">
              H5P<span className="text-pink-400">AI</span>
            </div>
            <p className="text-gray-400 mb-4">
              Die Zukunft des interaktiven Lernens mit SimX - deinem AI-Avatar Partner.
            </p>
            <div className="flex space-x-4">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold">f</span>
              </div>
              <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold">t</span>
              </div>
              <div className="w-8 h-8 bg-blue-800 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold">in</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">SimX Features</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">AI Content Creator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Voice Interaction</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gesture Recognition</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sensor Integration</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">SimX Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tutorials</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Community Forum</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About SimX</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Ethics</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2025 H5P AI with SimX. Powered by advanced AI and sensor technology.</p>
        </div>
      </div>
    </footer>
  );
};