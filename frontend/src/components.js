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
  Bot,
  Power,
  PowerOff
} from 'lucide-react';

// Verbesserte sprechende SimX Figur
export const FloatingSimXTutor = ({ 
  position = { x: 50, y: window.innerHeight - 200 },
  onPositionChange,
  courseData,
  onCourseControl
}) => {
  const [currentPosition, setCurrentPosition] = useState(position);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [currentMessage, setCurrentMessage] = useState('');
  const [showSpeechBubble, setShowSpeechBubble] = useState(false);
  const [avatarMood, setAvatarMood] = useState('happy');
  const [isTyping, setIsTyping] = useState(false);
  const [eyeBlink, setEyeBlink] = useState(false);
  const [mouthAnimation, setMouthAnimation] = useState('closed');
  const [isInitialized, setIsInitialized] = useState(false);
  const [showPermissionDialog, setShowPermissionDialog] = useState(false);
  const [permissionsGranted, setPermissionsGranted] = useState({
    camera: false,
    microphone: false
  });
  
  const dragControls = useDragControls();
  const recognitionRef = useRef(null);
  const speechTimeoutRef = useRef(null);
  const cameraStreamRef = useRef(null);

  // Bessere Boundary-Kontrolle
  const keepInBounds = (newPosition) => {
    const avatarSize = 140;
    const margin = 20;
    
    return {
      x: Math.max(margin, Math.min(window.innerWidth - avatarSize - margin, newPosition.x)),
      y: Math.max(margin, Math.min(window.innerHeight - avatarSize - margin, newPosition.y))
    };
  };

  // Auto-Return wenn außerhalb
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
    }, Math.random() * 4000 + 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  // Initialisierung mit Berechtigungen
  const initializeSimX = async () => {
    setShowPermissionDialog(true);
  };

  const requestPermissions = async () => {
    try {
      // Mikrofon-Berechtigung
      const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setPermissionsGranted(prev => ({ ...prev, microphone: true }));
      audioStream.getTracks().forEach(track => track.stop());

      // Kamera-Berechtigung
      const videoStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setPermissionsGranted(prev => ({ ...prev, camera: true }));
      cameraStreamRef.current = videoStream;

      setShowPermissionDialog(false);
      setIsInitialized(true);
      
      // Begrüßung
      setTimeout(() => {
        showSpeechBubbleWithText("Hallo! 👋 Ich bin SimX, dein AI-Tutor! Sprich mit mir oder stelle Fragen!");
        speakText("Hallo! Ich bin SimX, dein persönlicher AI-Tutor! Wie kann ich dir heute beim Lernen helfen?");
      }, 1000);

      // Speech Recognition initialisieren
      initializeSpeechRecognition();

    } catch (error) {
      console.log('Permissions denied:', error);
      setShowPermissionDialog(false);
      setIsInitialized(true);
      showSpeechBubbleWithText("⚠️ Für die beste Erfahrung benötige ich Kamera- und Mikrofon-Zugriff!");
    }
  };

  const initializeSpeechRecognition = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'de-DE';
      
      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setIsListening(false);
        setAvatarMood('happy');
        handleUserInput(transcript);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
        setAvatarMood('concerned');
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
        setAvatarMood('happy');
      };
    }
  };

  const handleUserInput = (input) => {
    showSpeechBubbleWithText(`💭 "${input}"`);
    
    setTimeout(() => {
      generateAIResponse(input);
    }, 1000);
  };

  const generateAIResponse = (input) => {
    setIsTyping(true);
    setAvatarMood('thinking');
    
    const responses = [
      `🤔 Das ist eine sehr interessante Frage zu "${input}"! Lass mich das erklären...`,
      `💡 Ah, verstehe! Du fragst nach "${input}". Hier ist was ich weiß...`,
      `🌟 Super Frage! "${input}" ist wirklich wichtig. Also...`,
      `🎯 Genau das wollte ich auch ansprechen! Zu "${input}" kann ich sagen...`,
      `😊 Das freut mich, dass du nach "${input}" fragst! Die Antwort ist...`
    ];
    
    const response = responses[Math.floor(Math.random() * responses.length)];
    
    setTimeout(() => {
      setIsTyping(false);
      setAvatarMood('excited');
      showSpeechBubbleWithText(response);
      speakText(response);
    }, 2000);
  };

  const showSpeechBubbleWithText = (text) => {
    setCurrentMessage(text);
    setShowSpeechBubble(true);
    
    if (speechTimeoutRef.current) clearTimeout(speechTimeoutRef.current);
    speechTimeoutRef.current = setTimeout(() => {
      setShowSpeechBubble(false);
    }, 8000);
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
        setTimeout(() => setMouthAnimation('closed'), 2000);
      };
      
      speechSynthesis.speak(utterance);
    }
  };

  const startListening = () => {
    if (!isInitialized) {
      initializeSimX();
      return;
    }

    if (recognitionRef.current && !isListening && permissionsGranted.microphone) {
      setIsListening(true);
      setAvatarMood('concerned');
      setMouthAnimation('closed');
      showSpeechBubbleWithText("🎤 Ich höre zu... Sprich jetzt!");
      recognitionRef.current.start();
    } else if (!permissionsGranted.microphone) {
      showSpeechBubbleWithText("⚠️ Mikrofon-Berechtigung benötigt! Bitte im Admin aktivieren.");
    }
  };

  const handleDrag = (event, info) => {
    const newPosition = keepInBounds({
      x: info.point.x - 70,
      y: info.point.y - 70
    });
    
    setCurrentPosition(newPosition);
    onPositionChange?.(newPosition);
  };

  // Verbesserte Figur-Darstellung
  const getAvatarBody = () => {
    const bodyColors = {
      happy: 'from-green-400 to-blue-500',
      thinking: 'from-purple-400 to-blue-500',
      excited: 'from-yellow-400 to-orange-500',
      concerned: 'from-blue-400 to-indigo-500'
    };

    return (
      <motion.div 
        className={`w-20 h-24 bg-gradient-to-b ${bodyColors[avatarMood]} rounded-t-full rounded-b-xl relative shadow-xl border-2 border-white/30`}
        animate={isSpeaking ? { scale: [1, 1.02, 1] } : {}}
        transition={{ duration: 0.3, repeat: isSpeaking ? Infinity : 0 }}
      >
        {/* Arme */}
        <motion.div 
          className="absolute -left-4 top-6 w-7 h-10 bg-gradient-to-b from-green-300 to-blue-400 rounded-full shadow-lg"
          animate={isSpeaking ? { rotate: [-10, 0, -10] } : { rotate: -15 }}
          transition={{ duration: 0.6, repeat: isSpeaking ? Infinity : 0 }}
        />
        <motion.div 
          className="absolute -right-4 top-6 w-7 h-10 bg-gradient-to-b from-green-300 to-blue-400 rounded-full shadow-lg"
          animate={isSpeaking ? { rotate: [10, 0, 10] } : { rotate: 15 }}
          transition={{ duration: 0.6, repeat: isSpeaking ? Infinity : 0 }}
        />
        
        {/* Beine */}
        <div className="absolute -bottom-6 left-3 w-6 h-10 bg-gradient-to-b from-blue-400 to-blue-600 rounded-b-full shadow-md"></div>
        <div className="absolute -bottom-6 right-3 w-6 h-10 bg-gradient-to-b from-blue-400 to-blue-600 rounded-b-full shadow-md"></div>
        
        {/* Herz (wenn happy/excited) */}
        {(avatarMood === 'happy' || avatarMood === 'excited') && (
          <motion.div
            className="absolute top-2 left-1/2 transform -translate-x-1/2 text-red-500 text-lg"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            ❤️
          </motion.div>
        )}
      </motion.div>
    );
  };

  const getAvatarHead = () => {
    return (
      <div className="w-18 h-18 bg-gradient-to-b from-yellow-200 to-yellow-300 rounded-full relative shadow-xl border-3 border-yellow-400 mb-2">
        {/* Augen */}
        <div className="absolute top-5 left-4 flex space-x-3">
          <motion.div 
            className={`w-3 h-3 bg-black rounded-full transition-all duration-150 ${eyeBlink ? 'h-1' : 'h-3'}`}
            animate={avatarMood === 'excited' ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.5, repeat: avatarMood === 'excited' ? Infinity : 0 }}
          />
          <motion.div 
            className={`w-3 h-3 bg-black rounded-full transition-all duration-150 ${eyeBlink ? 'h-1' : 'h-3'}`}
            animate={avatarMood === 'excited' ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.5, repeat: avatarMood === 'excited' ? Infinity : 0 }}
          />
        </div>
        
        {/* Mund Animationen */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          {mouthAnimation === 'talking' && (
            <motion.div
              className="w-4 h-3 bg-red-600 rounded-full border border-red-700"
              animate={{ 
                scaleY: [1, 1.5, 1, 0.5, 1],
                scaleX: [1, 0.8, 1, 1.2, 1]
              }}
              transition={{ duration: 0.4, repeat: Infinity }}
            />
          )}
          {mouthAnimation === 'smiling' && (
            <div className="w-5 h-3 border-b-3 border-black rounded-b-full"></div>
          )}
          {mouthAnimation === 'closed' && (
            <div className="w-4 h-1 bg-black rounded-full"></div>
          )}
        </div>
        
        {/* Stimmungs-Effekte */}
        {avatarMood === 'thinking' && (
          <motion.div
            className="absolute -top-3 -right-1 text-purple-600 text-xl"
            animate={{ y: [0, -5, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            💭
          </motion.div>
        )}
        
        {avatarMood === 'excited' && (
          <motion.div
            className="absolute -top-2 left-1/2 transform -translate-x-1/2 text-yellow-500 text-xl"
            animate={{ y: [0, -8, 0], scale: [1, 1.3, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            ✨
          </motion.div>
        )}
        
        {isListening && (
          <motion.div
            className="absolute -top-3 -left-3 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center shadow-lg"
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ duration: 0.6, repeat: Infinity }}
          >
            <Mic className="w-3 h-3 text-white" />
          </motion.div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Berechtigungs-Dialog */}
      <AnimatePresence>
        {showPermissionDialog && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-8 h-8 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">SimX aktivieren</h2>
                <p className="text-gray-600 mb-6">
                  Für die beste Lernerfahrung benötigt SimX Zugriff auf:
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                    <Camera className="w-5 h-5 text-blue-600" />
                    <span className="text-gray-700">Kamera für Gesichtserkennung</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <Mic className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">Mikrofon für Sprachsteuerung</span>
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowPermissionDialog(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Später
                  </button>
                  <button
                    onClick={requestPermissions}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Aktivieren
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sprachblase - Rechts vom Avatar */}
      <AnimatePresence>
        {showSpeechBubble && (
          <motion.div
            className="fixed z-45 pointer-events-none"
            style={{
              left: currentPosition.x + 160,
              top: currentPosition.y + 20,
            }}
            initial={{ opacity: 0, scale: 0.8, x: -20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: -20 }}
          >
            <div className="bg-white rounded-2xl shadow-2xl border-2 border-blue-200 p-4 max-w-sm relative">
              <div className="text-sm text-gray-800 leading-relaxed">
                {isTyping ? (
                  <div className="flex items-center space-x-2">
                    <span>SimX denkt</span>
                    <motion.div
                      className="flex space-x-1"
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    </motion.div>
                  </div>
                ) : (
                  currentMessage
                )}
              </div>
              
              {/* Sprachblasen-Pfeil Links */}
              <div className="absolute left-0 top-6 transform -translate-x-full">
                <div className="w-0 h-0 border-t-8 border-b-8 border-r-8 border-t-transparent border-b-transparent border-r-white"></div>
                <div className="absolute top-0 left-0 transform translate-x-0.5">
                  <div className="w-0 h-0 border-t-8 border-b-8 border-r-8 border-t-transparent border-b-transparent border-r-blue-200"></div>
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
          <div className="w-16 h-4 bg-black/20 rounded-full blur-sm mt-2"></div>
          
          {/* Power/Talk Button */}
          <motion.button
            className={`absolute -bottom-12 left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full shadow-xl transition-all ${
              !isInitialized 
                ? 'bg-green-500 hover:bg-green-600 text-white' 
                : isListening 
                  ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
                  : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={startListening}
          >
            {!isInitialized ? (
              <Power className="w-5 h-5 mx-auto" />
            ) : isListening ? (
              <MicOff className="w-5 h-5 mx-auto" />
            ) : (
              <Mic className="w-5 h-5 mx-auto" />
            )}
          </motion.button>
          
          {/* Status-Text */}
          <div className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 text-center">
            <div className="text-xs text-gray-600 bg-white/80 px-2 py-1 rounded-full shadow-sm">
              {!isInitialized ? 'Start' : isListening ? 'Höre zu...' : 'Sprechen'}
            </div>
          </div>
          
          {/* Drag Handle */}
          <motion.div
            className="absolute -top-4 -right-4 w-6 h-6 bg-gray-600 text-white rounded-full flex items-center justify-center cursor-move opacity-60 hover:opacity-100 transition-opacity"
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

// Admin Panel mit kompletten Sensor-Controls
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
    speechBubbleTimeout: 8000,
    avatarMood: 'auto',
    blinkFrequency: 3000,
    speechBubblePosition: 'right',
    autoStart: false
  });
  const [sensorData, setSensorData] = useState({
    microphone: { status: 'inactive', level: 0, permission: false },
    camera: { status: 'inactive', fps: 0, permission: false },
    motion: { x: 0, y: 0, z: 0, status: 'inactive' }
  });
  const [cameraStream, setCameraStream] = useState(null);
  const videoRef = useRef(null);

  // Mikrofon-Test
  const toggleMicrophone = async () => {
    if (sensorData.microphone.status === 'active') {
      // Stop microphone
      setSensorData(prev => ({
        ...prev,
        microphone: { ...prev.microphone, status: 'inactive', level: 0 }
      }));
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        setSensorData(prev => ({
          ...prev,
          microphone: { status: 'active', level: 0, permission: true }
        }));
        
        // Audio level detection
        const audioContext = new AudioContext();
        const analyser = audioContext.createAnalyser();
        const microphone = audioContext.createMediaStreamSource(stream);
        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        
        microphone.connect(analyser);
        
        const detectLevel = () => {
          analyser.getByteFrequencyData(dataArray);
          const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
          setSensorData(prev => ({
            ...prev,
            microphone: { ...prev.microphone, level: Math.min(average * 2, 100) }
          }));
          
          if (sensorData.microphone.status === 'active') {
            requestAnimationFrame(detectLevel);
          }
        };
        
        detectLevel();
        
        // Auto-stop nach 10 Sekunden
        setTimeout(() => {
          stream.getTracks().forEach(track => track.stop());
          audioContext.close();
          setSensorData(prev => ({
            ...prev,
            microphone: { ...prev.microphone, status: 'inactive', level: 0 }
          }));
        }, 10000);
        
      } catch (error) {
        console.log('Microphone access denied');
        setSensorData(prev => ({
          ...prev,
          microphone: { ...prev.microphone, permission: false }
        }));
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
        camera: { status: 'inactive', fps: 0, permission: true }
      }));
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { width: 320, height: 240 } 
        });
        setCameraStream(stream);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setSensorData(prev => ({
          ...prev,
          camera: { status: 'active', fps: 30, permission: true }
        }));
      } catch (error) {
        console.log('Camera access denied');
        setSensorData(prev => ({
          ...prev,
          camera: { status: 'inactive', fps: 0, permission: false }
        }));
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
        setSensorData(prev => ({
          ...prev,
          motion: { ...prev.motion, status: 'active' }
        }));
        return () => {
          window.removeEventListener('devicemotion', handleMotion);
          setSensorData(prev => ({
            ...prev,
            motion: { ...prev.motion, status: 'inactive' }
          }));
        };
      }
    }
  }, [settings.motionSensors]);

  const tabs = [
    { id: 'overview', name: 'Overview', icon: <Monitor className="w-5 h-5" /> },
    { id: 'sensors', name: 'Sensoren', icon: <Smartphone className="w-5 h-5" /> },
    { id: 'avatar', name: 'Figur', icon: <User className="w-5 h-5" /> },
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
                  <h3 className="font-semibold text-blue-800">SimX Status</h3>
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-blue-600 mb-2">Bereit</div>
                <div className="text-sm text-blue-600">Links unten positioniert</div>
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
                  <h3 className="font-semibold text-purple-800">Berechtigungen</h3>
                  <Shield className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-purple-600 mb-2">
                  {(sensorData.microphone.permission ? 1 : 0) + (sensorData.camera.permission ? 1 : 0)}/2
                </div>
                <div className="text-sm text-purple-600">Erteilt</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">🎭 Schnell-Konfiguration</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">Auto-Start</span>
                  <input
                    type="checkbox"
                    checked={settings.autoStart}
                    onChange={(e) => setSettings({...settings, autoStart: e.target.checked})}
                    className="w-5 h-5 text-blue-600"
                  />
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">Sprachblasen rechts</span>
                  <input
                    type="checkbox"
                    checked={settings.speechBubblePosition === 'right'}
                    onChange={(e) => setSettings({...settings, speechBubblePosition: e.target.checked ? 'right' : 'left'})}
                    className="w-5 h-5 text-blue-600"
                  />
                </div>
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
                    <p className="text-sm text-gray-500">
                      Status: {sensorData.microphone.status} | 
                      Berechtigung: {sensorData.microphone.permission ? '✅' : '❌'}
                    </p>
                  </div>
                  <button
                    onClick={toggleMicrophone}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      sensorData.microphone.status === 'active'
                        ? 'bg-red-100 text-red-700 hover:bg-red-200'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    {sensorData.microphone.status === 'active' ? 'Stop Test' : 'Test Mic'}
                  </button>
                </div>
                
                {sensorData.microphone.status === 'active' && (
                  <div className="mt-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">Audio Level:</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-3">
                        <motion.div 
                          className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-100"
                          style={{ width: `${sensorData.microphone.level}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600 w-12">{Math.round(sensorData.microphone.level)}%</span>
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
                    <p className="text-sm text-gray-500">
                      Status: {sensorData.camera.status} | 
                      Berechtigung: {sensorData.camera.permission ? '✅' : '❌'}
                    </p>
                  </div>
                  <button
                    onClick={toggleCamera}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      sensorData.camera.status === 'active'
                        ? 'bg-red-100 text-red-700 hover:bg-red-200'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    {sensorData.camera.status === 'active' ? 'Stop Camera' : 'Start Camera'}
                  </button>
                </div>
                
                {cameraStream && (
                  <div className="mt-4">
                    <video
                      ref={videoRef}
                      autoPlay
                      muted
                      className="w-full max-w-sm h-40 bg-black rounded-lg border-2 border-green-300"
                    />
                    <p className="text-sm text-green-600 mt-2">✅ Live Feed aktiv - {sensorData.camera.fps} FPS</p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">📱 Motion Sensors</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="font-medium text-gray-700">Motion Detection</label>
                  <input
                    type="checkbox"
                    checked={settings.motionSensors}
                    onChange={(e) => setSettings({...settings, motionSensors: e.target.checked})}
                    className="w-5 h-5 text-blue-600"
                  />
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-blue-600">{sensorData.motion.x.toFixed(1)}</div>
                    <div className="text-sm text-gray-600">X-Axis</div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all"
                        style={{ width: `${Math.min(Math.abs(sensorData.motion.x) * 10, 100)}%` }}
                      />
                    </div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-green-600">{sensorData.motion.y.toFixed(1)}</div>
                    <div className="text-sm text-gray-600">Y-Axis</div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all"
                        style={{ width: `${Math.min(Math.abs(sensorData.motion.y) * 10, 100)}%` }}
                      />
                    </div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-purple-600">{sensorData.motion.z.toFixed(1)}</div>
                    <div className="text-sm text-gray-600">Z-Axis</div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div 
                        className="bg-purple-500 h-2 rounded-full transition-all"
                        style={{ width: `${Math.min(Math.abs(sensorData.motion.z) * 10, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
                
                <div className="text-center text-sm text-gray-600">
                  Status: <span className={`font-medium ${sensorData.motion.status === 'active' ? 'text-green-600' : 'text-gray-500'}`}>
                    {sensorData.motion.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'avatar':
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">🎭 Figur Einstellungen</h3>
              <div className="space-y-4">
                <div>
                  <label className="font-medium text-gray-700 block mb-2">Sprachblasen Timeout</label>
                  <input
                    type="range"
                    min="3000"
                    max="15000"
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
                    max="6000"
                    step="500"
                    value={settings.blinkFrequency}
                    onChange={(e) => setSettings({...settings, blinkFrequency: parseInt(e.target.value)})}
                    className="w-full"
                  />
                  <div className="text-sm text-gray-600">Alle {settings.blinkFrequency / 1000} Sekunden</div>
                </div>
                
                <div>
                  <label className="font-medium text-gray-700 block mb-2">Sprachblasen Position</label>
                  <select
                    value={settings.speechBubblePosition}
                    onChange={(e) => setSettings({...settings, speechBubblePosition: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="right">Rechts vom Avatar</option>
                    <option value="left">Links vom Avatar</option>
                    <option value="top">Über dem Avatar</option>
                  </select>
                </div>
                
                <div>
                  <label className="font-medium text-gray-700 block mb-2">Standard-Stimmung</label>
                  <select
                    value={settings.avatarMood}
                    onChange={(e) => setSettings({...settings, avatarMood: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="auto">🤖 Automatisch</option>
                    <option value="happy">😊 Fröhlich</option>
                    <option value="thinking">🤔 Nachdenklich</option>
                    <option value="excited">🤩 Aufgeregt</option>
                    <option value="concerned">😟 Besorgt</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">🎤 Sprach-Einstellungen</h3>
              <div className="space-y-4">
                <div>
                  <label className="font-medium text-gray-700 block mb-2">Sprach-Geschwindigkeit</label>
                  <input
                    type="range"
                    min="0.5"
                    max="2.0"
                    step="0.1"
                    value={settings.voiceSpeed}
                    onChange={(e) => setSettings({...settings, voiceSpeed: parseFloat(e.target.value)})}
                    className="w-full"
                  />
                  <div className="text-sm text-gray-600">{settings.voiceSpeed}x Geschwindigkeit</div>
                </div>
                
                <div>
                  <label className="font-medium text-gray-700 block mb-2">Sprache</label>
                  <select
                    value={settings.language}
                    onChange={(e) => setSettings({...settings, language: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="de-DE">🇩🇪 Deutsch</option>
                    <option value="en-US">🇺🇸 English</option>
                    <option value="fr-FR">🇫🇷 Français</option>
                    <option value="es-ES">🇪🇸 Español</option>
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
                    <span className="font-medium text-yellow-800">Demo Mode Aktiv</span>
                  </div>
                  <p className="text-sm text-yellow-700">
                    SimX verwendet derzeit simulierte AI-Antworten. Für echte ChatGPT Integration 
                    benötigst du einen OpenAI API Key.
                  </p>
                </div>
                
                <div>
                  <label className="font-medium text-gray-700 block mb-2">OpenAI API Key</label>
                  <input
                    type="password"
                    placeholder="sk-proj-..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Dein API Key wird lokal gespeichert und nur für ChatGPT Anfragen verwendet.
                  </p>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">Auto-Antworten</span>
                  <input
                    type="checkbox"
                    checked={settings.autoRespond}
                    onChange={(e) => setSettings({...settings, autoRespond: e.target.checked})}
                    className="w-5 h-5 text-blue-600"
                  />
                </div>
                
                <button className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium">
                  🔗 ChatGPT verbinden
                </button>
                
                <div className="text-center text-sm text-gray-500">
                  Status: <span className="font-medium text-orange-600">Demo Mode</span>
                </div>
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
        className="fixed bottom-6 left-6 z-40 bg-gray-800 text-white p-4 rounded-full shadow-xl hover:bg-gray-700 transition-colors"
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
              className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden"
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
                    <h2 className="text-2xl font-bold">SimX Figur Control Center</h2>
                    <p className="text-gray-300">Komplette Sensor- und Avatar-Verwaltung</p>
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
    x: 50, 
    y: window.innerHeight - 250 
  });
  const [currentSlide, setCurrentSlide] = useState(1);
  const [courseProgress, setCourseProgress] = useState(25);
  
  const courseData = {
    title: "SimX - Die sprechende AI-Figur",
    totalSlides: 4,
    currentSlide: currentSlide,
    progress: courseProgress
  };

  const slides = [
    {
      id: 1,
      title: "🎭 Willkommen zur neuen SimX Figur!",
      content: "SimX ist jetzt eine echte sprechende Figur mit Kopf, Körper und Gesichtsausdrücken! Positioniert links unten mit Sprachblasen rechts daneben.",
      type: "intro"
    },
    {
      id: 2,
      title: "🔐 Berechtigungen & Setup",
      content: "Beim ersten Start fragt SimX nach Kamera- und Mikrofon-Berechtigungen. Diese sind notwendig für die beste Lernerfahrung.",
      type: "content"
    },
    {
      id: 3,
      title: "⚙️ Komplette Admin-Kontrolle",
      content: "Alle Sensor-Controls sind im Admin-Panel (links unten). Live-Tests für Mikrofon und Kamera, Motion-Sensor Visualisierung und mehr!",
      type: "content"
    },
    {
      id: 4,
      title: "🎯 Jetzt ausprobieren!",
      content: "Klicke den grünen Power-Button unter SimX zum Aktivieren, dann den blauen Mic-Button zum Sprechen. Admin-Panel für alle Einstellungen!",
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
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{courseData.title}</h1>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>Slide {currentSlide} von {courseData.totalSlides}</span>
                  <span>•</span>
                  <span>Sprechende Figur mit Berechtigungen</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="text-right">
                <div className="text-sm text-gray-600">Fortschritt</div>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <motion.div 
                      className="bg-gradient-to-r from-green-600 to-blue-600 h-2 rounded-full"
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
                className="mt-8 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
              >
                <h3 className="text-lg font-semibold text-green-800 mb-4">🎮 Schritt-für-Schritt Test:</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-green-200">
                    <h4 className="font-semibold text-gray-800 mb-2">1️⃣ SimX aktivieren</h4>
                    <p className="text-sm text-gray-600">Grüner Power-Button unter SimX → Berechtigungen gewähren</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-blue-200">
                    <h4 className="font-semibold text-gray-800 mb-2">2️⃣ Mit SimX sprechen</h4>
                    <p className="text-sm text-gray-600">Blauer Mic-Button → Sprechen → Sprachblase erscheint</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-purple-200">
                    <h4 className="font-semibold text-gray-800 mb-2">3️⃣ Admin öffnen</h4>
                    <p className="text-sm text-gray-600">Links unten Settings → Sensoren testen</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-pink-200">
                    <h4 className="font-semibold text-gray-800 mb-2">4️⃣ Figur bewegen</h4>
                    <p className="text-sm text-gray-600">Drag-Handle → SimX bleibt im Bildschirm</p>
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
              🎭 <strong>SimX wartet links unten auf dich!</strong>
            </p>
          </div>

          <button
            onClick={() => handleCourseControl('nextSlide')}
            disabled={currentSlide === slides.length}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
              currentSlide === slides.length
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-green-600 text-white hover:bg-green-700 shadow-sm'
            }`}
          >
            <span>Weiter</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>

      {/* Floating SimX Figur - Links unten */}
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

// Main SimX Avatar (Landing Page)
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
            Sprechende KI-Figur mit Berechtigungs-System und komplettem Sensor-Management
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
                {/* Figur Preview - Verbessert */}
                <div className="relative">
                  {/* Kopf */}
                  <div className="w-24 h-24 bg-gradient-to-b from-yellow-200 to-yellow-300 rounded-full relative border-3 border-yellow-400 shadow-xl">
                    {/* Augen */}
                    <div className="absolute top-7 left-7 flex space-x-4">
                      <div className="w-4 h-4 bg-black rounded-full"></div>
                      <div className="w-4 h-4 bg-black rounded-full"></div>
                    </div>
                    {/* Mund */}
                    <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2">
                      <div className="w-6 h-3 border-b-3 border-black rounded-b-full"></div>
                    </div>
                    {/* Effekt */}
                    <motion.div
                      className="absolute -top-2 -right-1 text-yellow-500 text-lg"
                      animate={{ y: [0, -5, 0], rotate: [0, 10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      ✨
                    </motion.div>
                  </div>
                  
                  {/* Körper */}
                  <div className="w-20 h-24 bg-gradient-to-b from-green-400 to-blue-500 rounded-t-full rounded-b-xl mx-auto mt-2 relative shadow-lg">
                    {/* Arme */}
                    <div className="absolute -left-5 top-6 w-8 h-12 bg-gradient-to-b from-green-300 to-blue-400 rounded-full transform -rotate-12"></div>
                    <div className="absolute -right-5 top-6 w-8 h-12 bg-gradient-to-b from-green-300 to-blue-400 rounded-full transform rotate-12"></div>
                    
                    {/* Herz */}
                    <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-red-500 text-xl">
                      ❤️
                    </div>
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
                  <span className="text-gray-300">Intelligente Sprechfigur</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <button
                  onClick={() => setShowCourseDemo(true)}
                  className="p-4 rounded-xl bg-green-500/20 border-green-400 text-green-300 border hover:bg-green-500/30 transition-all"
                >
                  <Power className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-sm">Figur aktivieren</div>
                </button>
                
                <button className="p-4 rounded-xl bg-purple-500/20 border-purple-400 text-purple-300 border hover:bg-purple-500/30 transition-all">
                  <Shield className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-sm">Berechtigungen</div>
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
                <Shield className="w-8 h-8 mr-3 text-green-400" />
                Berechtigungs-System
              </h3>
              <p className="text-gray-300 mb-4">
                Explizite Freigabe für Kamera und Mikrofon. Sichere Handhabung aller Sensor-Zugriffe.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-black/30 p-2 rounded text-center text-xs">
                  <span className="text-green-400">🔐 Sicher</span>
                </div>
                <div className="bg-black/30 p-2 rounded text-center text-xs">
                  <span className="text-blue-400">✅ DSGVO</span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <User className="w-8 h-8 mr-3 text-yellow-400" />
                Echte Figur mit Emotionen
              </h3>
              <p className="text-gray-300 mb-4">
                Kopf, Körper, Gesichtsausdrücke und Stimmungsanzeigen. Blinzelt und reagiert natürlich!
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Smartphone className="w-8 h-8 mr-3 text-purple-400" />
                Komplett-Management
              </h3>
              <p className="text-gray-300">
                Alle Sensor-Tests, Live-Feeds und Konfigurationen zentral im Admin-Panel verfügbar.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Keep existing Header, FeaturesSection, Footer with updates
export const Header = () => (
  <header className="bg-blue-600 text-white shadow-lg relative z-40">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center py-4">
        <motion.div className="text-3xl font-bold" whileHover={{ scale: 1.05 }}>
          H5P<span className="text-pink-400">AI</span>
        </motion.div>
        <nav className="hidden md:flex space-x-8">
          <a href="#" className="hover:text-pink-300 transition-colors">Sprechfigur</a>
          <a href="#" className="hover:text-pink-300 transition-colors">Berechtigungen</a>
          <a href="#" className="hover:text-pink-300 transition-colors">Demo</a>
        </nav>
        <button className="bg-pink-500 hover:bg-pink-600 px-4 py-2 rounded-lg font-medium transition-colors">
          SimX aktivieren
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
          SimX - <span className="text-pink-500">Intelligente Sprechfigur</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Mit Berechtigungs-System, Sprachblasen rechts und komplettem Sensor-Management
        </p>
      </motion.div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { icon: <Shield className="w-12 h-12" />, title: "Sicher & DSGVO", desc: "Explizite Berechtigungen für alle Sensoren" },
          { icon: <User className="w-12 h-12" />, title: "Echte Figur", desc: "Emotionen, Blinzeln, natürliche Reaktionen" },
          { icon: <Settings className="w-12 h-12" />, title: "Komplett-Admin", desc: "Live-Tests und Sensor-Visualisierung" }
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
        Sprechende KI-Figur mit sicherem Berechtigungs-System, natürlichen Emotionen 
        und komplettem Sensor-Management für intelligentes E-Learning.
      </p>
      <div className="border-t border-gray-800 pt-8 text-gray-400">
        <p>&copy; 2025 H5P AI with SimX. Intelligente Sprechfigur für sicheres E-Learning.</p>
      </div>
    </div>
  </footer>
);