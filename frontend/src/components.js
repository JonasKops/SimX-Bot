import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useDragControls } from 'framer-motion';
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
  Gauge,
  ArrowLeft,
  ArrowRight,
  SkipBack,
  SkipForward,
  Home,
  Bookmark,
  CheckCircle,
  AlertCircle,
  Move,
  Minimize2,
  Maximize2,
  Lightbulb,
  Target,
  Award,
  Clock,
  TrendingUp,
  Heart,
  Coffee,
  Smile,
  ThumbsUp,
  HelpCircle,
  Compass,
  Gift,
  Send,
  MicOff,
  CameraOff,
  User,
  Bot
} from 'lucide-react';

// Sprechende SimX Figur mit Sprachblasen
export const FloatingSimXTutor = ({ 
  position = { x: window.innerWidth - 150, y: 100 },
  onPositionChange,
  courseData,
  onCourseControl
}) => {
  const [currentPosition, setCurrentPosition] = useState(position);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [currentMessage, setCurrentMessage] = useState('');
  const [showSpeechBubble, setShowSpeechBubble] = useState(false);
  const [avatarMood, setAvatarMood] = useState('happy'); // happy, thinking, excited, concerned
  const [isTyping, setIsTyping] = useState(false);
  const [eyeBlink, setEyeBlink] = useState(false);
  const [mouthAnimation, setMouthAnimation] = useState('closed'); // closed, talking, smiling
  
  const dragControls = useDragControls();
  const recognitionRef = useRef(null);
  const speechTimeoutRef = useRef(null);

  // Bessere Boundary-Kontrolle
  const keepInBounds = (newPosition) => {
    const avatarSize = 120; // Größe der Figur
    const margin = 10;
    
    return {
      x: Math.max(margin, Math.min(window.innerWidth - avatarSize - margin, newPosition.x)),
      y: Math.max(margin, Math.min(window.innerHeight - avatarSize - margin, newPosition.y))
    };
  };

  // Auto-Return wenn außerhalb des Bildschirms
  useEffect(() => {
    const checkPosition = () => {
      const correctedPosition = keepInBounds(currentPosition);
      if (correctedPosition.x !== currentPosition.x || correctedPosition.y !== currentPosition.y) {
        setCurrentPosition(correctedPosition);
        onPositionChange?.(correctedPosition);
      }
    };

    const interval = setInterval(checkPosition, 1000);
    window.addEventListener('resize', checkPosition);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', checkPosition);
    };
  }, [currentPosition, onPositionChange]);

  // Augen-Blinzel Animation
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setEyeBlink(true);
      setTimeout(() => setEyeBlink(false), 150);
    }, Math.random() * 3000 + 2000); // Alle 2-5 Sekunden

    return () => clearInterval(blinkInterval);
  }, []);

  // Speech Recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'de-DE';
      
      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setIsListening(false);
        handleUserInput(transcript);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };
    }
  }, []);

  const handleUserInput = (input) => {
    showSpeechBubbleWithText(`Du hast gesagt: "${input}"`);
    
    // Simulate ChatGPT response
    setTimeout(() => {
      generateAIResponse(input);
    }, 1500);
  };

  const generateAIResponse = (input) => {
    setIsTyping(true);
    setAvatarMood('thinking');
    
    const responses = [
      "Das ist eine sehr interessante Frage! 🤔 Lass mich dir das erklären...",
      "Ah, verstehe! 😊 Hier ist was ich dazu weiß...",
      "Super Frage! 🌟 Das kann ich dir gerne beantworten...",
      "Genau das wollte ich auch ansprechen! 💡 Also...",
      "Das freut mich, dass du fragst! 🎯 Die Antwort ist..."
    ];
    
    const response = responses[Math.floor(Math.random() * responses.length)];
    
    setTimeout(() => {
      setIsTyping(false);
      setAvatarMood('happy');
      showSpeechBubbleWithText(response);
      speakText(response);
    }, 2000);
  };

  const showSpeechBubbleWithText = (text) => {
    setCurrentMessage(text);
    setShowSpeechBubble(true);
    
    // Auto-hide nach 6 Sekunden
    if (speechTimeoutRef.current) clearTimeout(speechTimeoutRef.current);
    speechTimeoutRef.current = setTimeout(() => {
      setShowSpeechBubble(false);
    }, 6000);
  };

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      setIsSpeaking(true);
      setMouthAnimation('talking');
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 1.0;
      utterance.pitch = 1.1;
      
      utterance.onend = () => {
        setIsSpeaking(false);
        setMouthAnimation('smiling');
        setTimeout(() => setMouthAnimation('closed'), 1000);
      };
      
      speechSynthesis.speak(utterance);
    }
  };

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setIsListening(true);
      setAvatarMood('concerned');
      recognitionRef.current.start();
    }
  };

  const handleDrag = (event, info) => {
    const newPosition = keepInBounds({
      x: info.point.x - 60, // Center the avatar
      y: info.point.y - 60
    });
    
    setCurrentPosition(newPosition);
    onPositionChange?.(newPosition);
  };

  // Avatar Körper basierend auf Stimmung
  const getAvatarBody = () => {
    const bodyColor = avatarMood === 'thinking' ? 'from-purple-400 to-blue-500' :
                     avatarMood === 'excited' ? 'from-yellow-400 to-orange-500' :
                     avatarMood === 'concerned' ? 'from-blue-400 to-indigo-500' :
                     'from-green-400 to-blue-500'; // happy

    return (
      <div className={`w-16 h-20 bg-gradient-to-b ${bodyColor} rounded-t-full rounded-b-lg relative shadow-lg`}>
        {/* Arme */}
        <div className="absolute -left-3 top-4 w-6 h-8 bg-gradient-to-b from-green-300 to-blue-400 rounded-full transform -rotate-12"></div>
        <div className="absolute -right-3 top-4 w-6 h-8 bg-gradient-to-b from-green-300 to-blue-400 rounded-full transform rotate-12"></div>
        
        {/* Beine */}
        <div className="absolute -bottom-4 left-2 w-5 h-8 bg-gradient-to-b from-blue-400 to-blue-600 rounded-b-full"></div>
        <div className="absolute -bottom-4 right-2 w-5 h-8 bg-gradient-to-b from-blue-400 to-blue-600 rounded-b-full"></div>
      </div>
    );
  };

  // Avatar Kopf mit Gesichtsausdrücken
  const getAvatarHead = () => {
    return (
      <div className="w-14 h-14 bg-gradient-to-b from-yellow-200 to-yellow-300 rounded-full relative shadow-lg border-2 border-yellow-400 mb-1">
        {/* Augen */}
        <div className="absolute top-4 left-3 flex space-x-2">
          <div className={`w-2 h-2 bg-black rounded-full transition-all duration-150 ${eyeBlink ? 'h-0.5' : 'h-2'}`}></div>
          <div className={`w-2 h-2 bg-black rounded-full transition-all duration-150 ${eyeBlink ? 'h-0.5' : 'h-2'}`}></div>
        </div>
        
        {/* Mund */}
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2">
          {mouthAnimation === 'talking' && (
            <motion.div
              className="w-3 h-2 bg-red-500 rounded-full"
              animate={{ scaleY: [1, 1.5, 1, 0.5, 1] }}
              transition={{ duration: 0.3, repeat: Infinity }}
            />
          )}
          {mouthAnimation === 'smiling' && (
            <div className="w-4 h-2 border-b-2 border-black rounded-b-full"></div>
          )}
          {mouthAnimation === 'closed' && (
            <div className="w-3 h-0.5 bg-black rounded-full"></div>
          )}
        </div>
        
        {/* Stimmungs-Indikatoren */}
        {avatarMood === 'thinking' && (
          <div className="absolute -top-2 -right-1">
            <motion.div
              className="w-3 h-3 bg-purple-500 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </div>
        )}
        
        {avatarMood === 'excited' && (
          <div className="absolute -top-1 left-1/2 transform -translate-x-1/2">
            <motion.div
              className="text-yellow-500 text-lg"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              ✨
            </motion.div>
          </div>
        )}
        
        {isListening && (
          <div className="absolute -top-2 -left-2">
            <motion.div
              className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              <Mic className="w-2 h-2 text-white" />
            </motion.div>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Sprachblase */}
      <AnimatePresence>
        {showSpeechBubble && (
          <motion.div
            className="fixed z-50 pointer-events-none"
            style={{
              left: currentPosition.x - 100,
              top: currentPosition.y - 80,
            }}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
          >
            <div className="bg-white rounded-xl shadow-2xl border-2 border-blue-200 p-4 max-w-xs relative">
              <div className="text-sm text-gray-800">
                {isTyping ? (
                  <div className="flex items-center space-x-1">
                    <span>SimX denkt</span>
                    <motion.div
                      className="flex space-x-1"
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                      <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                      <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                    </motion.div>
                  </div>
                ) : (
                  currentMessage
                )}
              </div>
              
              {/* Sprachblasen-Pfeil */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
                <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white"></div>
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-0.5">
                  <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-blue-200"></div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hauptfigur */}
      <motion.div
        className="fixed z-40 cursor-pointer select-none"
        style={{
          left: currentPosition.x,
          top: currentPosition.y,
        }}
        drag
        dragControls={dragControls}
        dragMomentum={false}
        onDrag={handleDrag}
        whileDrag={{ scale: 1.1, zIndex: 1000 }}
        whileHover={{ scale: 1.05 }}
      >
        <div className="relative flex flex-col items-center">
          {/* Kopf */}
          {getAvatarHead()}
          
          {/* Körper */}
          {getAvatarBody()}
          
          {/* Schatten */}
          <div className="w-12 h-3 bg-black/20 rounded-full blur-sm mt-2"></div>
          
          {/* Interaktions-Button */}
          <motion.button
            className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={startListening}
          >
            <MessageCircle className="w-4 h-4 mx-auto" />
          </motion.button>
          
          {/* Drag Handle */}
          <motion.div
            className="absolute -top-2 -right-2 w-6 h-6 bg-gray-600 text-white rounded-full flex items-center justify-center cursor-move opacity-70 hover:opacity-100"
            whileHover={{ scale: 1.2 }}
            onPointerDown={(e) => {
              e.stopPropagation();
              dragControls.start(e);
            }}
          >
            <Move className="w-3 h-3" />
          </motion.div>
        </div>
      </motion.div>
    </>
  );
};

// Admin Panel mit Sensor-Controls
export const SimXAdminPanel = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [settings, setSettings] = useState({
    voiceEnabled: true,
    cameraEnabled: true,
    motionSensors: true,
    chatGPTConnected: false,
    autoRespond: true,
    voiceSpeed: 1.0,
    language: 'de-DE',
    speechBubbleTimeout: 6000,
    avatarMood: 'auto',
    blinkFrequency: 3000
  });
  const [sensorData, setSensorData] = useState({
    microphone: { status: 'inactive', level: 0 },
    camera: { status: 'inactive', fps: 0 },
    motion: { x: 0, y: 0, z: 0, status: 'inactive' }
  });
  const [cameraStream, setCameraStream] = useState(null);
  const videoRef = useRef(null);

  // Mikrofon-Test
  const toggleMicrophone = async () => {
    if (settings.voiceEnabled && sensorData.microphone.status === 'inactive') {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        setSensorData(prev => ({
          ...prev,
          microphone: { status: 'active', level: 75 }
        }));
        
        // Microphone level simulation
        const interval = setInterval(() => {
          setSensorData(prev => ({
            ...prev,
            microphone: { ...prev.microphone, level: Math.random() * 100 }
          }));
        }, 100);
        
        setTimeout(() => {
          clearInterval(interval);
          stream.getTracks().forEach(track => track.stop());
          setSensorData(prev => ({
            ...prev,
            microphone: { status: 'inactive', level: 0 }
          }));
        }, 5000);
      } catch (error) {
        console.log('Microphone access denied');
      }
    }
  };

  // Kamera-Test
  const toggleCamera = async () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
      setSensorData(prev => ({
        ...prev,
        camera: { status: 'inactive', fps: 0 }
      }));
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setCameraStream(stream);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setSensorData(prev => ({
          ...prev,
          camera: { status: 'active', fps: 30 }
        }));
      } catch (error) {
        console.log('Camera access denied');
      }
    }
  };

  // Motion Sensors
  useEffect(() => {
    if (settings.motionSensors) {
      const handleMotion = (event) => {
        setSensorData(prev => ({
          ...prev,
          motion: {
            x: event.accelerationIncludingGravity?.x || 0,
            y: event.accelerationIncludingGravity?.y || 0,
            z: event.accelerationIncludingGravity?.z || 0,
            status: 'active'
          }
        }));
      };

      if (window.DeviceMotionEvent) {
        window.addEventListener('devicemotion', handleMotion);
        return () => window.removeEventListener('devicemotion', handleMotion);
      }
    }
  }, [settings.motionSensors]);

  const tabs = [
    { id: 'overview', name: 'Overview', icon: <Monitor className="w-5 h-5" /> },
    { id: 'sensors', name: 'Sensors', icon: <Smartphone className="w-5 h-5" /> },
    { id: 'avatar', name: 'Avatar', icon: <User className="w-5 h-5" /> },
    { id: 'chatgpt', name: 'ChatGPT', icon: <Bot className="w-5 h-5" /> },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-blue-800">SimX Figur</h3>
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-blue-600 mb-2">Active</div>
                <div className="text-sm text-blue-600">Sprechende Figur bereit</div>
              </div>
              
              <div className="bg-green-50 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-green-800">Sensoren</h3>
                  <Smartphone className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-green-600 mb-2">
                  {Object.values(sensorData).filter(s => s.status === 'active').length}/3
                </div>
                <div className="text-sm text-green-600">Aktive Sensoren</div>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-purple-800">Sprachblasen</h3>
                  <MessageCircle className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-purple-600 mb-2">Demo</div>
                <div className="text-sm text-purple-600">Speech Bubbles aktiv</div>
              </div>
            </div>
          </div>
        );

      case 'sensors':
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">🎤 Mikrofon Control</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-medium text-gray-700">Voice Recognition</label>
                    <p className="text-sm text-gray-500">Status: {sensorData.microphone.status}</p>
                  </div>
                  <button
                    onClick={toggleMicrophone}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      sensorData.microphone.status === 'active'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    {sensorData.microphone.status === 'active' ? 'Stop Test' : 'Test Mic'}
                  </button>
                </div>
                
                {sensorData.microphone.status === 'active' && (
                  <div className="mt-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">Level:</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full transition-all duration-100"
                          style={{ width: `${sensorData.microphone.level}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600">{Math.round(sensorData.microphone.level)}%</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">📷 Kamera Control</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-medium text-gray-700">Camera Vision</label>
                    <p className="text-sm text-gray-500">Status: {sensorData.camera.status}</p>
                  </div>
                  <button
                    onClick={toggleCamera}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      sensorData.camera.status === 'active'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    {sensorData.camera.status === 'active' ? 'Stop Camera' : 'Start Camera'}
                  </button>
                </div>
                
                {cameraStream && (
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    className="w-full h-32 bg-black rounded-lg"
                  />
                )}
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">📱 Motion Sensors</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-600">{sensorData.motion.x.toFixed(1)}</div>
                  <div className="text-sm text-gray-600">X-Axis</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-600">{sensorData.motion.y.toFixed(1)}</div>
                  <div className="text-sm text-gray-600">Y-Axis</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-purple-600">{sensorData.motion.z.toFixed(1)}</div>
                  <div className="text-sm text-gray-600">Z-Axis</div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'avatar':
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">🎭 Avatar Einstellungen</h3>
              <div className="space-y-4">
                <div>
                  <label className="font-medium text-gray-700 block mb-2">Sprachblasen Timeout</label>
                  <input
                    type="range"
                    min="3000"
                    max="10000"
                    step="1000"
                    value={settings.speechBubbleTimeout}
                    onChange={(e) => setSettings({...settings, speechBubbleTimeout: parseInt(e.target.value)})}
                    className="w-full"
                  />
                  <div className="text-sm text-gray-600">{settings.speechBubbleTimeout / 1000} Sekunden</div>
                </div>
                
                <div>
                  <label className="font-medium text-gray-700 block mb-2">Blinzel-Frequenz</label>
                  <input
                    type="range"
                    min="1000"
                    max="5000"
                    step="500"
                    value={settings.blinkFrequency}
                    onChange={(e) => setSettings({...settings, blinkFrequency: parseInt(e.target.value)})}
                    className="w-full"
                  />
                  <div className="text-sm text-gray-600">{settings.blinkFrequency / 1000} Sekunden</div>
                </div>
                
                <div>
                  <label className="font-medium text-gray-700 block mb-2">Avatar Stimmung</label>
                  <select
                    value={settings.avatarMood}
                    onChange={(e) => setSettings({...settings, avatarMood: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="auto">Automatisch</option>
                    <option value="happy">😊 Fröhlich</option>
                    <option value="thinking">🤔 Nachdenklich</option>
                    <option value="excited">🤩 Aufgeregt</option>
                    <option value="concerned">😟 Besorgt</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        );

      case 'chatgpt':
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">🤖 ChatGPT Integration</h3>
              <div className="space-y-4">
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <AlertCircle className="w-5 h-5 text-yellow-600" />
                    <span className="font-medium text-yellow-800">Demo Mode</span>
                  </div>
                  <p className="text-sm text-yellow-700">
                    SimX verwendet derzeit simulierte Antworten. Für echte ChatGPT Integration 
                    benötigst du einen OpenAI API Key.
                  </p>
                </div>
                
                <div>
                  <label className="font-medium text-gray-700 block mb-2">OpenAI API Key</label>
                  <input
                    type="password"
                    placeholder="sk-..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Dein API Key wird sicher gespeichert und nur für ChatGPT Anfragen verwendet.
                  </p>
                </div>
                
                <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                  ChatGPT verbinden
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return <div>Content for {activeTab}</div>;
    }
  };

  return (
    <>
      {/* Admin Toggle Button */}
      <motion.button
        className="fixed bottom-6 left-6 z-40 bg-gray-800 text-white p-3 rounded-full shadow-xl hover:bg-gray-700 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsVisible(!isVisible)}
      >
        <Settings className="w-6 h-6" />
      </motion.button>

      {/* Admin Panel */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">SimX Figur Control</h2>
                    <p className="text-gray-300">Sprechende Figur & Sensor Management</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsVisible(false)}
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
    </>
  );
};

// Enhanced Course Demo Page
export const CourseDemoPage = () => {
  const [simxPosition, setSimxPosition] = useState({ 
    x: Math.min(window.innerWidth - 150, window.innerWidth * 0.85), 
    y: 100 
  });
  const [currentSlide, setCurrentSlide] = useState(1);
  const [courseProgress, setCourseProgress] = useState(25);
  
  const courseData = {
    title: "Sprechende KI-Figuren im E-Learning",
    totalSlides: 4,
    currentSlide: currentSlide,
    progress: courseProgress
  };

  const slides = [
    {
      id: 1,
      title: "🎭 Willkommen zur SimX Figur!",
      content: "SimX ist jetzt eine sprechende Figur mit Sprachblasen! Keine störenden Chat-Panels mehr - alles clean und intuitiv.",
      type: "intro"
    },
    {
      id: 2,
      title: "💬 Sprachblasen-Interface",
      content: "SimX spricht über Sprachblasen mit dir. Klicke auf den blauen Button unter SimX und sprich mit ihm!",
      type: "content"
    },
    {
      id: 3,
      title: "⚙️ Sensor Controls im Admin",
      content: "Kamera, Mikrofon und Motion-Sensoren sind jetzt im Admin-Panel (links unten). Die Figur bleibt dadurch kompakt und sauber.",
      type: "content"
    },
    {
      id: 4,
      title: "🎯 Teste alle Features!",
      content: "Probiere: Voice mit SimX, Admin-Panel öffnen, Kamera/Mic testen, und schaue wie SimX auf dich reagiert!",
      type: "interactive"
    }
  ];

  const handleCourseControl = (action, data) => {
    switch (action) {
      case 'nextSlide':
        if (currentSlide < slides.length) {
          setCurrentSlide(prev => prev + 1);
          setCourseProgress(prev => Math.min(prev + 25, 100));
        }
        break;
      case 'prevSlide':
        if (currentSlide > 1) {
          setCurrentSlide(prev => prev - 1);
        }
        break;
    }
  };

  const currentSlideData = slides[currentSlide - 1];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 relative">
      {/* Course Header */}
      <div className="bg-white shadow-lg border-b">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{courseData.title}</h1>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>Slide {currentSlide} von {courseData.totalSlides}</span>
                  <span>•</span>
                  <span>Sprechende Figur mit Sprachblasen</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="text-right">
                <div className="text-sm text-gray-600">Fortschritt</div>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <motion.div 
                      className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full"
                      style={{ width: `${courseProgress}%` }}
                      initial={{ width: 0 }}
                      animate={{ width: `${courseProgress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <span className="text-sm font-bold text-gray-800">{Math.round(courseProgress)}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <motion.div
          key={currentSlide}
          className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center">
            <motion.h2 
              className="text-4xl font-bold text-gray-800 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {currentSlideData.title}
            </motion.h2>
            
            <motion.div
              className="prose prose-xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                {currentSlideData.content}
              </p>
            </motion.div>

            {/* Interactive Elements */}
            {currentSlideData.type === 'interactive' && (
              <motion.div
                className="mt-8 p-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-200"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
              >
                <h3 className="text-lg font-semibold text-purple-800 mb-4">🎮 Jetzt ausprobieren:</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-800 mb-2">🎭 Mit SimX sprechen</h4>
                    <p className="text-sm text-gray-600">Klicke den blauen Button unter SimX → Sprich!</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-800 mb-2">⚙️ Admin Panel</h4>
                    <p className="text-sm text-gray-600">Links unten → Alle Sensor-Controls</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-800 mb-2">🎯 Drag & Drop</h4>
                    <p className="text-sm text-gray-600">SimX bleibt immer im Bildschirm</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-800 mb-2">💬 Sprachblasen</h4>
                    <p className="text-sm text-gray-600">Automatische Antworten mit Emojis</p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Navigation */}
        <motion.div
          className="flex justify-between items-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <button
            onClick={() => handleCourseControl('prevSlide')}
            disabled={currentSlide === 1}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
              currentSlide === 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 shadow-sm'
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Zurück</span>
          </button>

          <div className="text-center">
            <p className="text-gray-500 text-sm">
              🎭 <strong>Tipp:</strong> SimX ist eine sprechende Figur - probiere alle Features!
            </p>
          </div>

          <button
            onClick={() => handleCourseControl('nextSlide')}
            disabled={currentSlide === slides.length}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
              currentSlide === slides.length
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
            }`}
          >
            <span>Weiter</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>

      {/* Floating SimX Figur */}
      <FloatingSimXTutor
        position={simxPosition}
        onPositionChange={setSimxPosition}
        courseData={courseData}
        onCourseControl={handleCourseControl}
      />

      {/* Admin Panel */}
      <SimXAdminPanel />
    </div>
  );
};

// Main SimX Avatar (Landing Page) - Aktualisiert
export const SimXAvatar = ({ isActive, onToggle }) => {
  const [showCourseDemo, setShowCourseDemo] = useState(false);

  if (showCourseDemo) {
    return <CourseDemoPage />;
  }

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
            Sprechende KI-Figur mit Sprachblasen und intelligenter Sensor-Integration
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
              <motion.div
                className="w-64 h-64 mx-auto bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full flex items-center justify-center text-white text-6xl cursor-pointer relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onToggle}
              >
                {/* Vereinfachte Figur Preview */}
                <div className="relative">
                  {/* Kopf */}
                  <div className="w-20 h-20 bg-gradient-to-b from-yellow-200 to-yellow-300 rounded-full relative border-2 border-yellow-400">
                    {/* Augen */}
                    <div className="absolute top-6 left-6 flex space-x-3">
                      <div className="w-3 h-3 bg-black rounded-full"></div>
                      <div className="w-3 h-3 bg-black rounded-full"></div>
                    </div>
                    {/* Mund */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                      <div className="w-6 h-3 border-b-2 border-black rounded-b-full"></div>
                    </div>
                  </div>
                  
                  {/* Körper */}
                  <div className="w-16 h-20 bg-gradient-to-b from-green-400 to-blue-500 rounded-t-full rounded-b-lg mx-auto mt-2 relative">
                    {/* Arme */}
                    <div className="absolute -left-4 top-4 w-6 h-8 bg-gradient-to-b from-green-300 to-blue-400 rounded-full transform -rotate-12"></div>
                    <div className="absolute -right-4 top-4 w-6 h-8 bg-gradient-to-b from-green-300 to-blue-400 rounded-full transform rotate-12"></div>
                  </div>
                </div>
                
                <motion.div
                  className="absolute inset-0 rounded-full border-4 border-pink-400"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
              </motion.div>

              <div className="text-center mt-6">
                <h2 className="text-3xl font-bold text-white mb-2">SimX</h2>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
                  <span className="text-gray-300">Sprechende KI-Figur</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <button
                  onClick={() => setShowCourseDemo(true)}
                  className="p-4 rounded-xl bg-green-500/20 border-green-400 text-green-300 border hover:bg-green-500/30 transition-all"
                >
                  <User className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-sm">Figur testen</div>
                </button>
                
                <button className="p-4 rounded-xl bg-purple-500/20 border-purple-400 text-purple-300 border hover:bg-purple-500/30 transition-all">
                  <MessageCircle className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-sm">Sprachblasen</div>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Features */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <User className="w-8 h-8 mr-3 text-yellow-400" />
                Sprechende Figur
              </h3>
              <p className="text-gray-300 mb-4">
                SimX ist jetzt eine echte Figur mit Kopf, Körper und Gesichtsausdrücken. Keine störenden Panels mehr!
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-black/30 p-2 rounded text-center text-xs">
                  <span className="text-yellow-400">😊 Gesichter</span>
                </div>
                <div className="bg-black/30 p-2 rounded text-center text-xs">
                  <span className="text-green-400">👁️ Blinzeln</span>
                </div>
                <div className="bg-black/30 p-2 rounded text-center text-xs">
                  <span className="text-blue-400">💬 Sprechen</span>
                </div>
                <div className="bg-black/30 p-2 rounded text-center text-xs">
                  <span className="text-pink-400">🎭 Stimmung</span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <MessageCircle className="w-8 h-8 mr-3 text-blue-400" />
                Sprachblasen Interface
              </h3>
              <p className="text-gray-300 mb-4">
                Saubere Sprachblasen statt überladener Chat-Panels. SimX spricht natürlich mit dir!
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Settings className="w-8 h-8 mr-3 text-purple-400" />
                Sensor Controls im Admin
              </h3>
              <p className="text-gray-300">
                Kamera, Mikrofon und Motion-Sensoren sind ins Admin-Panel ausgelagert. Figur bleibt kompakt!
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Keep other existing components
export const Header = () => (
  <header className="bg-blue-600 text-white shadow-lg relative z-40">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center py-4">
        <motion.div className="text-3xl font-bold" whileHover={{ scale: 1.05 }}>
          H5P<span className="text-pink-400">AI</span>
        </motion.div>
        <nav className="hidden md:flex space-x-8">
          <a href="#" className="hover:text-pink-300 transition-colors">Figur</a>
          <a href="#" className="hover:text-pink-300 transition-colors">Sprachblasen</a>
          <a href="#" className="hover:text-pink-300 transition-colors">Demo</a>
        </nav>
        <button className="bg-pink-500 hover:bg-pink-600 px-4 py-2 rounded-lg font-medium transition-colors">
          SimX Figur testen
        </button>
      </div>
    </div>
  </header>
);

export const FeaturesSection = () => (
  <section className="py-20 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          SimX - <span className="text-pink-500">Sprechende Figur</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Echte Figur mit Sprachblasen, Sensor-Controls im Admin und perfekte Boundary-Kontrolle
        </p>
      </motion.div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { icon: <User className="w-12 h-12" />, title: "Echte Figur", desc: "Kopf, Körper, Gesichtsausdrücke" },
          { icon: <MessageCircle className="w-12 h-12" />, title: "Sprachblasen", desc: "Sauberes Interface ohne Panels" },
          { icon: <Smartphone className="w-12 h-12" />, title: "Smart Sensors", desc: "Alle Controls im Admin-Panel" }
        ].map((feature, index) => (
          <motion.div key={index} className="bg-white rounded-xl shadow-lg p-6" whileHover={{ y: -10 }}>
            <div className="text-blue-600 mb-4">{feature.icon}</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export const Footer = () => (
  <footer className="bg-gray-900 text-white py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="text-2xl font-bold mb-4">H5P<span className="text-pink-400">AI</span> with SimX</div>
      <p className="text-gray-400 max-w-2xl mx-auto mb-8">
        Sprechende KI-Figur mit Sprachblasen, intelligenter Boundary-Kontrolle und 
        Sensor-Management im separaten Admin-Panel.
      </p>
      <div className="border-t border-gray-800 pt-8 text-gray-400">
        <p>&copy; 2025 H5P AI with SimX. Sprechende Figur für intelligentes E-Learning.</p>
      </div>
    </div>
  </footer>
);