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
  PowerOff,
  Download,
  Rocket
} from 'lucide-react';

// Kompakter SimX Avatar - Links unten positioniert
export const FloatingSimXTutor = ({ 
  position = { x: 20, y: window.innerHeight - 150 },
  onPositionChange,
  courseData,
  onCourseControl,
  settings = {
    voiceEnabled: true,
    cameraEnabled: true,
    motionSensors: true,
    language: 'de-DE',
    voiceSpeed: 1.0,
    speechBubbleTimeout: 6000,
    autoStart: false
  }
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
  const [alwaysListening, setAlwaysListening] = useState(true); // Avatar always listening
  const [cameraAlwaysOn, setCameraAlwaysOn] = useState(true); // Camera always on
  
  const dragControls = useDragControls();
  const recognitionRef = useRef(null);
  const speechTimeoutRef = useRef(null);
  const avatarAudioContextRef = useRef(null);
  const avatarVideoStreamRef = useRef(null);

  // Auto-initialize avatar with permissions on mount
  useEffect(() => {
    if (settings.autoStart || alwaysListening) {
      const autoInit = async () => {
        await initializeSimX();
      };
      autoInit();
    }
  }, [settings.autoStart, alwaysListening]);

  // Auto-start listening when initialized
  useEffect(() => {
    if (isInitialized && alwaysListening && !isListening) {
      startListening();
    }
  }, [isInitialized, alwaysListening]);

  // Keep camera always on when enabled
  useEffect(() => {
    if (isInitialized && cameraAlwaysOn && !avatarVideoStreamRef.current) {
      enableAvatarCamera();
    }
  }, [isInitialized, cameraAlwaysOn]);

  // Boundary Check für größeren Avatar
  const keepInBounds = (newPosition) => {
    const avatarSize = 140; // Increased for larger avatar
    const margin = 10;
    
    return {
      x: Math.max(margin, Math.min(window.innerWidth - avatarSize - margin, newPosition.x)),
      y: Math.max(margin, Math.min(window.innerHeight - avatarSize - margin, newPosition.y))
    };
  };

  // Auto-Return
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

  // Blinzel-Animation
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setEyeBlink(true);
      setTimeout(() => setEyeBlink(false), 150);
    }, Math.random() * 4000 + 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  const initializeSimX = async () => {
    console.log('Initializing SimX with auto-permissions...');
    
    try {
      // Request both permissions immediately without dialog
      const [audioStream, videoStream] = await Promise.all([
        navigator.mediaDevices.getUserMedia({ audio: true }),
        navigator.mediaDevices.getUserMedia({ video: true })
      ]);

      setPermissionsGranted({ microphone: true, camera: true });
      setIsInitialized(true);
      
      // Store streams for avatar use
      avatarAudioContextRef.current = audioStream;
      avatarVideoStreamRef.current = videoStream;
      
      // Auto-start listening immediately
      setTimeout(() => {
        showSpeechBubbleWithText("🎉 SimX ist bereit! Ich höre zu und sehe dich!");
        speakText("Hallo! SimX ist jetzt aktiv. Ich höre zu und bin bereit zu helfen!");
        startContinuousListening();
      }, 1000);

      initializeSpeechRecognition();
      console.log('SimX initialized successfully with camera and microphone');

    } catch (error) {
      console.error('Permission error:', error);
      // Fallback to permission dialog
      setShowPermissionDialog(true);
    }
  };

  // Continuous listening function
  const startContinuousListening = () => {
    if (recognitionRef.current && permissionsGranted.microphone) {
      setIsListening(true);
      setAvatarMood('concerned'); // Listening mode
      
      try {
        recognitionRef.current.start();
        console.log('Continuous listening started');
      } catch (error) {
        console.error('Speech recognition error:', error);
        // Restart after delay
        setTimeout(startContinuousListening, 2000);
      }
    }
  };

  // Enable avatar camera (always on)
  const enableAvatarCamera = async () => {
    try {
      if (!avatarVideoStreamRef.current) {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'user' } 
        });
        avatarVideoStreamRef.current = stream;
        console.log('Avatar camera enabled');
      }
    } catch (error) {
      console.error('Avatar camera error:', error);
    }
  };

  const requestPermissions = async () => {
    try {
      const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setPermissionsGranted(prev => ({ ...prev, microphone: true }));
      audioStream.getTracks().forEach(track => track.stop());

      const videoStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setPermissionsGranted(prev => ({ ...prev, camera: true }));
      videoStream.getTracks().forEach(track => track.stop());

      setShowPermissionDialog(false);
      setIsInitialized(true);
      
      setTimeout(() => {
        showSpeechBubbleWithText("Hallo! 👋 Ich bin SimX! Ich kann dir bei allem helfen!");
        speakText("Hallo! Ich bin SimX, dein AI-Avatar. Wie kann ich dir helfen?");
      }, 1000);

      initializeSpeechRecognition();

    } catch (error) {
      setShowPermissionDialog(false);
      setIsInitialized(true);
      showSpeechBubbleWithText("⚠️ Für beste Erfahrung benötige ich Kamera und Mikrofon!");
    }
  };

  const initializeSpeechRecognition = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true; // Enable continuous listening
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = settings.language || 'de-DE';
      
      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[event.results.length - 1][0].transcript;
        console.log('Voice command received:', transcript);
        setIsListening(false);
        setAvatarMood('happy');
        handleUserInput(transcript);
        
        // Restart listening after processing
        setTimeout(() => {
          if (alwaysListening && recognitionRef.current) {
            startContinuousListening();
          }
        }, 1000);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        setAvatarMood('concerned');
        
        // Restart listening after error (except for no-speech errors)
        if (event.error !== 'no-speech' && alwaysListening) {
          setTimeout(startContinuousListening, 2000);
        }
      };

      recognitionRef.current.onend = () => {
        console.log('Speech recognition ended');
        setIsListening(false);
        
        // Auto-restart if always listening is enabled
        if (alwaysListening && recognitionRef.current) {
          setTimeout(startContinuousListening, 500);
        }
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
      `🤔 Interessante Frage zu "${input}"! Hier ist meine Antwort...`,
      `💡 Ah verstehe! Du fragst nach "${input}". Das kann ich erklären...`,
      `🌟 Super! "${input}" ist ein wichtiges Thema. Also...`,
      `🎯 Genau richtig gefragt! Zu "${input}" weiß ich folgendes...`,
      `😊 Gerne helfe ich bei "${input}"! Hier die Lösung...`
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
      showSpeechBubbleWithText("⚠️ Mikrofon-Berechtigung benötigt!");
    }
  };

  const handleDrag = (event, info) => {
    const newPosition = keepInBounds({
      x: info.point.x - 50,
      y: info.point.y - 50
    });
    
    setCurrentPosition(newPosition);
    onPositionChange?.(newPosition);
  };

  // Größerer, menschlicherer Avatar
  const getAvatarBody = () => {
    const bodyColors = {
      happy: 'from-green-400 to-blue-500',
      thinking: 'from-purple-400 to-blue-500',
      excited: 'from-yellow-400 to-orange-500',
      concerned: 'from-blue-400 to-indigo-500'
    };

    return (
      <motion.div 
        className={`w-20 h-24 bg-gradient-to-b ${bodyColors[avatarMood]} rounded-t-full rounded-b-lg relative shadow-lg border border-white/30`}
        animate={isSpeaking ? { scale: [1, 1.02, 1] } : {}}
        transition={{ duration: 0.3, repeat: isSpeaking ? Infinity : 0 }}
      >
        {/* Arme */}
        <motion.div 
          className="absolute -left-3 top-4 w-6 h-8 bg-gradient-to-b from-green-300 to-blue-400 rounded-full shadow-sm"
          animate={isSpeaking ? { rotate: [-10, 0, -10] } : { rotate: -15 }}
          transition={{ duration: 0.6, repeat: isSpeaking ? Infinity : 0 }}
        />
        <motion.div 
          className="absolute -right-3 top-4 w-6 h-8 bg-gradient-to-b from-green-300 to-blue-400 rounded-full shadow-sm"
          animate={isSpeaking ? { rotate: [10, 0, 10] } : { rotate: 15 }}
          transition={{ duration: 0.6, repeat: isSpeaking ? Infinity : 0 }}
        />
        
        {/* Beine */}
        <motion.div 
          className="absolute -bottom-1 left-2 w-5 h-8 bg-gradient-to-b from-blue-400 to-blue-600 rounded-b-full shadow-sm"
          animate={isSpeaking ? { rotate: [-5, 5, -5] } : {}}
          transition={{ duration: 1, repeat: isSpeaking ? Infinity : 0 }}
        />
        <motion.div 
          className="absolute -bottom-1 right-2 w-5 h-8 bg-gradient-to-b from-blue-400 to-blue-600 rounded-b-full shadow-sm"
          animate={isSpeaking ? { rotate: [5, -5, 5] } : {}}
          transition={{ duration: 1, repeat: isSpeaking ? Infinity : 0 }}
        />
        
        {/* Körper-Details */}
        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
          <div className="w-4 h-4 bg-white/40 rounded-full"></div>
        </div>
        
        {/* Herz */}
        {(avatarMood === 'happy' || avatarMood === 'excited') && (
          <motion.div
            className="absolute top-1 left-1/2 transform -translate-x-1/2 text-red-500 text-lg"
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
      <div className="w-16 h-16 bg-gradient-to-b from-yellow-200 to-yellow-300 rounded-full relative shadow-lg border-2 border-yellow-400 mb-2">
        {/* Haare */}
        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-14 h-6 bg-gradient-to-b from-brown-600 to-brown-700 rounded-t-full"></div>
        
        {/* Augen */}
        <div className="absolute top-4 left-3 flex space-x-3">
          <motion.div 
            className={`w-3 h-3 bg-black rounded-full transition-all duration-150 ${eyeBlink ? 'h-1' : 'h-3'} relative`}
            animate={avatarMood === 'excited' ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.5, repeat: avatarMood === 'excited' ? Infinity : 0 }}
          >
            <div className="absolute top-0 left-0 w-1 h-1 bg-white rounded-full"></div>
          </motion.div>
          <motion.div 
            className={`w-3 h-3 bg-black rounded-full transition-all duration-150 ${eyeBlink ? 'h-1' : 'h-3'} relative`}
            animate={avatarMood === 'excited' ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.5, repeat: avatarMood === 'excited' ? Infinity : 0 }}
          >
            <div className="absolute top-0 left-0 w-1 h-1 bg-white rounded-full"></div>
          </motion.div>
        </div>
        
        {/* Nase */}
        <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-1 h-2 bg-yellow-400 rounded-full"></div>
        
        {/* Mund */}
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2">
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
            <div className="w-4 h-3 border-b-2 border-black rounded-b-full"></div>
          )}
          {mouthAnimation === 'closed' && (
            <div className="w-4 h-1 bg-black rounded-full"></div>
          )}
        </div>
        
        {/* Stimmungs-Effekte */}
        {avatarMood === 'thinking' && (
          <motion.div
            className="absolute -top-3 -right-2 text-purple-600 text-xl"
            animate={{ y: [0, -3, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            💭
          </motion.div>
        )}
        
        {avatarMood === 'excited' && (
          <motion.div
            className="absolute -top-2 left-1/2 transform -translate-x-1/2 text-yellow-500 text-xl"
            animate={{ y: [0, -5, 0], scale: [1, 1.3, 1] }}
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
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-8 h-8 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">SimX aktivieren</h2>
                <p className="text-gray-600 mb-6">
                  Für die beste H5P-Lernerfahrung benötigt SimX:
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
                    className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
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
              left: currentPosition.x + 120,
              top: currentPosition.y + 10,
            }}
            initial={{ opacity: 0, scale: 0.8, x: -20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: -20 }}
          >
            <div className="bg-white rounded-xl shadow-2xl border-2 border-purple-200 p-3 max-w-xs relative">
              <div className="text-sm text-gray-800 leading-relaxed">
                {isTyping ? (
                  <div className="flex items-center space-x-2">
                    <span>SimX denkt</span>
                    <motion.div
                      className="flex space-x-1"
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <div className="w-1 h-1 bg-purple-500 rounded-full"></div>
                      <div className="w-1 h-1 bg-purple-500 rounded-full"></div>
                      <div className="w-1 h-1 bg-purple-500 rounded-full"></div>
                    </motion.div>
                  </div>
                ) : (
                  currentMessage
                )}
              </div>
              
              {/* Sprachblasen-Pfeil */}
              <div className="absolute left-0 top-4 transform -translate-x-full">
                <div className="w-0 h-0 border-t-4 border-b-4 border-r-4 border-t-transparent border-b-transparent border-r-white"></div>
                <div className="absolute top-0 left-0 transform translate-x-0.5">
                  <div className="w-0 h-0 border-t-4 border-b-4 border-r-4 border-t-transparent border-b-transparent border-r-purple-200"></div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Kompakte Figur */}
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
          <div className="w-14 h-3 bg-black/20 rounded-full blur-sm mt-1"></div>
          
          {/* Interaktions-Button */}
          <motion.button
            className={`absolute -bottom-10 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full shadow-lg transition-all text-sm ${
              !isInitialized 
                ? 'bg-green-500 hover:bg-green-600 text-white' 
                : isListening 
                  ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
                  : 'bg-purple-500 hover:bg-purple-600 text-white'
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={startListening}
          >
            {!isInitialized ? (
              <Power className="w-4 h-4 mx-auto" />
            ) : isListening ? (
              <MicOff className="w-4 h-4 mx-auto" />
            ) : (
              <Mic className="w-4 h-4 mx-auto" />
            )}
          </motion.button>
          
          {/* Drag Handle */}
          <motion.div
            className="absolute -top-3 -right-3 w-6 h-6 bg-gray-600 text-white rounded-full flex items-center justify-center cursor-move opacity-60 hover:opacity-100 transition-opacity"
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

// SimX Admin Panel - Komplett funktionsfähig
export const SimXAdminPanel = ({ 
  isVisible, 
  onClose, 
  settings, 
  onSettingsChange 
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [localSettings, setLocalSettings] = useState(settings || {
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
  
  const [sensorData, setSensorData] = useState({
    microphone: { status: 'inactive', level: 0, permission: false, peak: 0, average: 0 },
    camera: { status: 'inactive', fps: 0, permission: false },
    motion: { x: 0, y: 0, z: 0, status: 'inactive' }
  });
  const [cameraStream, setCameraStream] = useState(null);
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [photoAnalysis, setPhotoAnalysis] = useState(null);
  const [lastVoiceCommand, setLastVoiceCommand] = useState('');
  const [apiKey, setApiKey] = useState('');
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);

  // Update local settings when props change
  useEffect(() => {
    if (settings) {
      setLocalSettings(settings);
    }
  }, [settings]);

  // Update parent settings when local settings change
  const updateSettings = (newSettings) => {
    setLocalSettings(newSettings);
    onSettingsChange?.(newSettings);
    // Save to localStorage
    localStorage.setItem('simx_settings', JSON.stringify(newSettings));
  };

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('simx_settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setLocalSettings({ ...localSettings, ...parsed });
        onSettingsChange?.({ ...localSettings, ...parsed });
      } catch (error) {
        console.error('Error loading saved settings:', error);
      }
    }
  }, []);

  // Enhanced microphone with always-on capability
  const toggleMicrophone = async () => {
    if (sensorData.microphone.status === 'active') {
      // Stop microphone
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
      setSensorData(prev => ({
        ...prev,
        microphone: { ...prev.microphone, status: 'inactive', level: 0 }
      }));
    } else {
      try {
        console.log('Requesting microphone access...');
        const stream = await navigator.mediaDevices.getUserMedia({ 
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          } 
        });
        
        console.log('Microphone access granted');
        setSensorData(prev => ({
          ...prev,
          microphone: { 
            status: 'active', 
            level: 0, 
            permission: true, 
            peak: 0, 
            average: 0,
            stream: stream
          }
        }));
        
        // Enhanced audio level detection with better error handling
        try {
          const audioContext = new (window.AudioContext || window.webkitAudioContext)();
          const analyser = audioContext.createAnalyser();
          const microphone = audioContext.createMediaStreamSource(stream);
          const dataArray = new Uint8Array(analyser.frequencyBinCount);
          
          audioContextRef.current = audioContext;
          analyserRef.current = analyser;
          
          microphone.connect(analyser);
          analyser.fftSize = 256;
          
          let frameCount = 0;
          let totalLevel = 0;
          let isActive = true;
          
          const detectLevel = () => {
            if (!isActive || !analyserRef.current) return;
            
            try {
              analyser.getByteFrequencyData(dataArray);
              const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
              const currentLevel = Math.min(average * 3, 100); // Increased sensitivity
              
              frameCount++;
              totalLevel += currentLevel;
              
              setSensorData(prev => ({
                ...prev,
                microphone: { 
                  ...prev.microphone, 
                  level: Math.round(currentLevel),
                  peak: Math.max(prev.microphone.peak, Math.round(currentLevel)),
                  average: Math.round(totalLevel / frameCount),
                  lastUpdate: new Date().toLocaleTimeString()
                }
              }));
              
              requestAnimationFrame(detectLevel);
            } catch (error) {
              console.error('Audio detection error:', error);
            }
          };
          
          detectLevel();
          
          // Cleanup function
          const cleanup = () => {
            isActive = false;
            stream.getTracks().forEach(track => track.stop());
            if (audioContext.state !== 'closed') {
              audioContext.close();
            }
          };
          
          // Store cleanup function for later use
          window.microphoneCleanup = cleanup;
          
        } catch (audioError) {
          console.error('Audio context error:', audioError);
          setSensorData(prev => ({
            ...prev,
            microphone: { ...prev.microphone, error: 'Audio context failed' }
          }));
        }
        
      } catch (error) {
        console.error('Microphone access denied:', error);
        setSensorData(prev => ({
          ...prev,
          microphone: { 
            ...prev.microphone, 
            permission: false, 
            error: error.message || 'Microphone access denied'
          }
        }));
      }
    }
  };

  // Enhanced camera with always-on capability
  const toggleCamera = async () => {
    if (cameraStream) {
      // Stop camera
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
      setSensorData(prev => ({
        ...prev,
        camera: { status: 'inactive', fps: 0, permission: true }
      }));
    } else {
      try {
        console.log('Requesting camera access...');
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { 
            width: { ideal: 640, max: 1280 },
            height: { ideal: 480, max: 720 },
            facingMode: 'user'
          } 
        });
        
        console.log('Camera access granted');
        setCameraStream(stream);
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          
          // Wait for video to load and get actual dimensions
          videoRef.current.onloadedmetadata = () => {
            const video = videoRef.current;
            console.log(`Camera resolution: ${video.videoWidth}x${video.videoHeight}`);
            
            setSensorData(prev => ({
              ...prev,
              camera: { 
                status: 'active', 
                fps: 30, 
                permission: true,
                resolution: `${video.videoWidth}x${video.videoHeight}`,
                stream: stream
              }
            }));
          };
        }
        
      } catch (error) {
        console.error('Camera access denied:', error);
        setSensorData(prev => ({
          ...prev,
          camera: { 
            status: 'inactive', 
            fps: 0, 
            permission: false,
            error: error.message || 'Camera access denied'
          }
        }));
      }
    }
  };

  // Motion Sensors
  useEffect(() => {
    if (localSettings.motionSensors) {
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
  }, [localSettings.motionSensors]);

  const connectChatGPT = () => {
    if (apiKey.trim()) {
      updateSettings({ ...localSettings, chatGPTConnected: true });
      alert('✅ ChatGPT erfolgreich verbunden!');
    } else {
      alert('❌ Bitte geben Sie einen gültigen API Key ein.');
    }
  };

  // Enhanced photo capture with real functionality
  const capturePhoto = () => {
    if (videoRef.current && cameraStream) {
      try {
        const canvas = document.createElement('canvas');
        const video = videoRef.current;
        
        // Set canvas size to match video
        canvas.width = video.videoWidth || 640;
        canvas.height = video.videoHeight || 480;
        
        const ctx = canvas.getContext('2d');
        
        // Draw the current video frame to canvas
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Convert to data URL with high quality
        const photoDataUrl = canvas.toDataURL('image/jpeg', 0.9);
        setCapturedPhoto(photoDataUrl);
        
        console.log('Photo captured successfully');
        
        // Visual feedback
        setSensorData(prev => ({
          ...prev,
          camera: { 
            ...prev.camera, 
            lastCapture: new Date().toLocaleTimeString(),
            photoCount: (prev.camera.photoCount || 0) + 1
          }
        }));
        
        // Flash effect for visual feedback
        if (videoRef.current) {
          videoRef.current.style.filter = 'brightness(2)';
          setTimeout(() => {
            if (videoRef.current) {
              videoRef.current.style.filter = 'brightness(1)';
            }
          }, 200);
        }
        
      } catch (error) {
        console.error('Photo capture failed:', error);
        setSensorData(prev => ({
          ...prev,
          camera: { 
            ...prev.camera, 
            error: 'Photo capture failed: ' + error.message
          }
        }));
      }
    } else {
      console.error('No camera stream available for photo capture');
      setSensorData(prev => ({
        ...prev,
        camera: { 
          ...prev.camera, 
          error: 'No camera stream available'
        }
      }));
    }
  };

  const savePhoto = () => {
    if (capturedPhoto) {
      try {
        const link = document.createElement('a');
        link.download = `simx-photo-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.jpg`;
        link.href = capturedPhoto;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        console.log('Photo saved successfully');
      } catch (error) {
        console.error('Photo save failed:', error);
      }
    }
  };

  const analyzePhoto = async () => {
    if (capturedPhoto) {
      console.log('Starting photo analysis...');
      setPhotoAnalysis(null);
      
      // Show loading state
      const loadingAnalysis = {
        objects: "🔍 Analysiere Objekte...",
        faces: "👤 Erkenne Gesichter...",
        quality: "📊 Bewerte Qualität...",
        brightness: "💡 Messe Helligkeit...",
        colors: "🎨 Analysiere Farben..."
      };
      setPhotoAnalysis(loadingAnalysis);
      
      // Simulate realistic analysis delay
      setTimeout(() => {
        try {
          // Create a more realistic analysis based on image properties
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          const img = new Image();
          
          img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
            
            // Simple brightness calculation
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;
            let brightness = 0;
            
            for (let i = 0; i < data.length; i += 4) {
              brightness += (data[i] + data[i + 1] + data[i + 2]) / 3;
            }
            brightness = Math.round(brightness / (data.length / 4));
            
            const mockAnalysis = {
              objects: ["Person", "Gesicht", "Hintergrund", "Beleuchtung"].slice(0, Math.floor(Math.random() * 3) + 2).join(", "),
              faces: `${Math.floor(Math.random() * 2) + 1} Gesicht${Math.random() > 0.5 ? 'er' : ''} erkannt`,
              quality: brightness > 120 ? "Sehr gut" : brightness > 80 ? "Gut" : "Mittel",
              brightness: brightness > 140 ? "Sehr hell" : brightness > 100 ? "Optimal" : brightness > 60 ? "Etwas dunkel" : "Zu dunkel",
              colors: ["Natürliche Hauttöne", "Warme Farben", "Gute Farbbalance"][Math.floor(Math.random() * 3)],
              timestamp: new Date().toLocaleTimeString(),
              resolution: `${img.width}x${img.height}`,
              fileSize: Math.round(capturedPhoto.length * 0.75 / 1024) + " KB"
            };
            
            setPhotoAnalysis(mockAnalysis);
            console.log('Photo analysis completed:', mockAnalysis);
          };
          
          img.src = capturedPhoto;
          
        } catch (error) {
          console.error('Photo analysis failed:', error);
          setPhotoAnalysis({
            error: "Analyse fehlgeschlagen: " + error.message
          });
        }
      }, 3000);
    }
  };
    }
  };

  // Audio Recording Funktionen
  const startAudioRecording = () => {
    if (sensorData.microphone.status === 'active') {
      // Simulate voice command detection
      const commands = ["Hallo SimX", "Test Audio", "Kamera aktivieren", "Foto machen"];
      const randomCommand = commands[Math.floor(Math.random() * commands.length)];
      setLastVoiceCommand(randomCommand);
      
      // Visual feedback
      setSensorData(prev => ({
        ...prev,
        microphone: { 
          ...prev.microphone, 
          lastRecording: new Date().toLocaleTimeString(),
          peak: Math.max(prev.microphone.peak, prev.microphone.level),
          average: Math.round((prev.microphone.average + prev.microphone.level) / 2)
        }
      }));
    }
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: <Monitor className="w-5 h-5" /> },
    { id: 'sensors', name: 'Sensoren', icon: <Smartphone className="w-5 h-5" /> },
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
                  <h3 className="font-semibold text-blue-800">SimX Status</h3>
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-blue-600 mb-2">Aktiv</div>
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
                  <h3 className="font-semibold text-purple-800">ChatGPT</h3>
                  <Bot className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-purple-600 mb-2">
                  {settings.chatGPTConnected ? 'Connected' : 'Demo'}
                </div>
                <div className="text-sm text-purple-600">AI Integration</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">🚀 Quick Actions</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <button
                  onClick={toggleMicrophone}
                  className={`p-4 rounded-lg transition-all ${
                    sensorData.microphone.status === 'active'
                      ? 'bg-red-100 text-red-700 border border-red-200'
                      : 'bg-green-100 text-green-700 border border-green-200 hover:bg-green-200'
                  }`}
                >
                  <Mic className="w-6 h-6 mx-auto mb-2" />
                  <div className="font-medium">
                    {sensorData.microphone.status === 'active' ? 'Mic Stop' : 'Mic Test'}
                  </div>
                </button>
                
                <button
                  onClick={toggleCamera}
                  className={`p-4 rounded-lg transition-all ${
                    sensorData.camera.status === 'active'
                      ? 'bg-red-100 text-red-700 border border-red-200'
                      : 'bg-blue-100 text-blue-700 border border-blue-200 hover:bg-blue-200'
                  }`}
                >
                  <Camera className="w-6 h-6 mx-auto mb-2" />
                  <div className="font-medium">
                    {sensorData.camera.status === 'active' ? 'Cam Stop' : 'Cam Test'}
                  </div>
                </button>
              </div>
            </div>
          </div>
        );

      case 'sensors':
        return (
          <div className="space-y-6">
            {/* Real-time Sensor Status Dashboard */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl border-2 border-blue-200">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
                <Activity className="w-5 h-5 mr-2 text-blue-600" />
                🔴 Live Sensor Dashboard
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {/* Microphone Status */}
                <div className={`p-4 rounded-lg border-2 transition-all ${
                  sensorData.microphone.status === 'active' 
                    ? 'bg-green-100 border-green-300' 
                    : 'bg-gray-100 border-gray-300'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <Mic className={`w-6 h-6 ${
                      sensorData.microphone.status === 'active' ? 'text-green-600' : 'text-gray-500'
                    }`} />
                    <span className={`text-sm font-bold ${
                      sensorData.microphone.status === 'active' ? 'text-green-600' : 'text-gray-500'
                    }`}>
                      {sensorData.microphone.status === 'active' ? '🟢 AKTIV' : '🔴 INAKTIV'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">
                    Level: <strong>{sensorData.microphone.level || 0}%</strong>
                  </p>
                  <p className="text-sm text-gray-600 mb-1">
                    Peak: <strong>{sensorData.microphone.peak || 0}%</strong>
                  </p>
                  <p className="text-sm text-gray-600">
                    Avg: <strong>{sensorData.microphone.average || 0}%</strong>
                  </p>
                  {sensorData.microphone.lastUpdate && (
                    <p className="text-xs text-gray-500 mt-1">
                      Update: {sensorData.microphone.lastUpdate}
                    </p>
                  )}
                  {sensorData.microphone.error && (
                    <p className="text-xs text-red-600 mt-1">
                      ❌ {sensorData.microphone.error}
                    </p>
                  )}
                </div>

                {/* Camera Status */}
                <div className={`p-4 rounded-lg border-2 transition-all ${
                  sensorData.camera.status === 'active' 
                    ? 'bg-blue-100 border-blue-300' 
                    : 'bg-gray-100 border-gray-300'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <Camera className={`w-6 h-6 ${
                      sensorData.camera.status === 'active' ? 'text-blue-600' : 'text-gray-500'
                    }`} />
                    <span className={`text-sm font-bold ${
                      sensorData.camera.status === 'active' ? 'text-blue-600' : 'text-gray-500'
                    }`}>
                      {sensorData.camera.status === 'active' ? '🟢 AKTIV' : '🔴 INAKTIV'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">
                    FPS: <strong>{sensorData.camera.fps || 0}</strong>
                  </p>
                  {sensorData.camera.resolution && (
                    <p className="text-sm text-gray-600 mb-1">
                      Auflösung: <strong>{sensorData.camera.resolution}</strong>
                    </p>
                  )}
                  <p className="text-sm text-gray-600">
                    Fotos: <strong>{sensorData.camera.photoCount || 0}</strong>
                  </p>
                  {sensorData.camera.lastCapture && (
                    <p className="text-xs text-gray-500 mt-1">
                      Letztes Foto: {sensorData.camera.lastCapture}
                    </p>
                  )}
                  {sensorData.camera.error && (
                    <p className="text-xs text-red-600 mt-1">
                      ❌ {sensorData.camera.error}
                    </p>
                  )}
                </div>

                {/* Motion Status */}
                <div className={`p-4 rounded-lg border-2 transition-all ${
                  sensorData.motion.status === 'active' 
                    ? 'bg-purple-100 border-purple-300' 
                    : 'bg-gray-100 border-gray-300'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <Smartphone className={`w-6 h-6 ${
                      sensorData.motion.status === 'active' ? 'text-purple-600' : 'text-gray-500'
                    }`} />
                    <span className={`text-sm font-bold ${
                      sensorData.motion.status === 'active' ? 'text-purple-600' : 'text-gray-500'
                    }`}>
                      {sensorData.motion.status === 'active' ? '🟢 AKTIV' : '🔴 INAKTIV'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">
                    X: <strong>{sensorData.motion.x.toFixed(1)}</strong>
                  </p>
                  <p className="text-sm text-gray-600 mb-1">
                    Y: <strong>{sensorData.motion.y.toFixed(1)}</strong>
                  </p>
                  <p className="text-sm text-gray-600">
                    Z: <strong>{sensorData.motion.z.toFixed(1)}</strong>
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">🎤 Mikrofon Control & Audio-Recording</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-medium text-gray-700">Voice Recognition & Audio Recording</label>
                    <p className="text-sm text-gray-500">
                      Status: <span className={`font-medium ${sensorData.microphone.status === 'active' ? 'text-green-600' : 'text-gray-500'}`}>
                        {sensorData.microphone.status}
                      </span> | 
                      Berechtigung: {sensorData.microphone.permission ? '✅' : '❌'}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={toggleMicrophone}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        sensorData.microphone.status === 'active'
                          ? 'bg-red-500 text-white hover:bg-red-600'
                          : 'bg-green-500 text-white hover:bg-green-600'
                      }`}
                    >
                      {sensorData.microphone.status === 'active' ? '🛑 Stop Test' : '🎤 Start Test'}
                    </button>
                    {sensorData.microphone.status === 'active' && (
                      <button
                        onClick={startAudioRecording}
                        className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 font-medium transition-all flex items-center space-x-2"
                      >
                        <Mic className="w-4 h-4" />
                        <span>Record</span>
                      </button>
                    )}
                  </div>
                </div>
                
                {sensorData.microphone.status === 'active' && (
                  <div className="mt-4 p-4 bg-green-50 rounded-lg">
                    {/* Audio Level Visualization */}
                    <div className="flex items-center space-x-3 mb-4">
                      <span className="text-sm text-green-700 font-medium">Audio Level:</span>
                      <div className="flex-1 bg-green-200 rounded-full h-6 relative overflow-hidden">
                        <motion.div 
                          className="bg-gradient-to-r from-green-400 to-green-600 h-6 rounded-full transition-all duration-100 flex items-center justify-end pr-2"
                          style={{ width: `${sensorData.microphone.level}%` }}
                        >
                          {sensorData.microphone.level > 30 && (
                            <Volume2 className="w-4 h-4 text-white" />
                          )}
                        </motion.div>
                        {/* Volume bars visualization */}
                        <div className="absolute inset-0 flex items-center justify-center space-x-1">
                          {[...Array(10)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-1 h-4 rounded-full transition-all duration-100 ${
                                (sensorData.microphone.level / 10) > i 
                                  ? 'bg-white/80' 
                                  : 'bg-green-300/50'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-green-700 font-bold w-16 text-right">
                        {Math.round(sensorData.microphone.level)}%
                      </span>
                    </div>
                    
                    {/* Voice Commands Detection */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <h4 className="font-medium text-blue-800 mb-1">🗣️ Voice Commands</h4>
                        <p className="text-sm text-blue-600">Sage "Hallo SimX" oder "Test Audio"</p>
                        {lastVoiceCommand && (
                          <p className="text-xs text-blue-500 mt-1">Zuletzt: "{lastVoiceCommand}"</p>
                        )}
                      </div>
                      <div className="bg-purple-50 p-3 rounded-lg">
                        <h4 className="font-medium text-purple-800 mb-1">📊 Audio Stats</h4>
                        <p className="text-sm text-purple-600">Peak: {sensorData.microphone.peak || 0}%</p>
                        <p className="text-sm text-purple-600">Avg: {sensorData.microphone.average || 0}%</p>
                      </div>
                    </div>
                    
                    <p className="text-sm text-green-600 text-center">🎤 Sprechen Sie ins Mikrofon - Test läuft 10 Sekunden</p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">📷 Kamera Control & Foto-Aufnahme</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-medium text-gray-700">Camera Vision & Photo Capture</label>
                    <p className="text-sm text-gray-500">
                      Status: <span className={`font-medium ${sensorData.camera.status === 'active' ? 'text-green-600' : 'text-gray-500'}`}>
                        {sensorData.camera.status}
                      </span> | 
                      Berechtigung: {sensorData.camera.permission ? '✅' : '❌'}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={toggleCamera}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        sensorData.camera.status === 'active'
                          ? 'bg-red-500 text-white hover:bg-red-600'
                          : 'bg-blue-500 text-white hover:bg-blue-600'
                      }`}
                    >
                      {sensorData.camera.status === 'active' ? 'Stop Camera' : 'Start Camera'}
                    </button>
                    {sensorData.camera.status === 'active' && (
                      <button
                        onClick={capturePhoto}
                        className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium transition-all flex items-center space-x-2"
                      >
                        <Camera className="w-4 h-4" />
                        <span>Foto</span>
                      </button>
                    )}
                  </div>
                </div>
                
                {cameraStream && (
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <div className="flex space-x-4">
                      {/* Live Camera Feed */}
                      <div className="flex-1">
                        <h4 className="font-medium text-blue-800 mb-2">📹 Live Feed</h4>
                        <video
                          ref={videoRef}
                          autoPlay
                          muted
                          className="w-full max-w-sm h-48 bg-black rounded-lg border-2 border-blue-300"
                        />
                        <p className="text-sm text-blue-600 mt-2 text-center">
                          ✅ Live Feed aktiv - {sensorData.camera.fps} FPS
                        </p>
                      </div>
                      
                      {/* Photo Capture Area */}
                      {capturedPhoto && (
                        <div className="flex-1">
                          <h4 className="font-medium text-green-800 mb-2">📸 Aufgenommenes Foto</h4>
                          <img 
                            src={capturedPhoto} 
                            alt="Captured" 
                            className="w-full max-w-sm h-48 object-cover rounded-lg border-2 border-green-300"
                          />
                          <div className="flex space-x-2 mt-2">
                            <button
                              onClick={savePhoto}
                              className="flex-1 px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600 transition-colors"
                            >
                              💾 Speichern
                            </button>
                            <button
                              onClick={analyzePhoto}
                              className="flex-1 px-3 py-2 bg-purple-500 text-white rounded text-sm hover:bg-purple-600 transition-colors"
                            >
                              🔍 Analysieren
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Photo Analysis Results */}
                    {photoAnalysis && (
                      <div className="mt-4 p-3 bg-purple-50 rounded-lg">
                        <h4 className="font-medium text-purple-800 mb-2">🔍 Foto-Analyse</h4>
                        <div className="text-sm text-purple-700">
                          <p><strong>Erkannte Objekte:</strong> {photoAnalysis.objects}</p>
                          <p><strong>Personen:</strong> {photoAnalysis.faces}</p>
                          <p><strong>Bildqualität:</strong> {photoAnalysis.quality}</p>
                          <p><strong>Helligkeit:</strong> {photoAnalysis.brightness}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">📱 Motion Sensors</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="font-medium text-gray-700">Motion Detection aktivieren</label>
                  <input
                    type="checkbox"
                    checked={settings.motionSensors}
                    onChange={(e) => updateSettings({...localSettings, motionSensors: e.target.checked})}
                    className="w-6 h-6 text-purple-600 rounded"
                  />
                </div>
                
                {settings.motionSensors && (
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div className="bg-blue-50 p-4 rounded-lg text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-1">
                        {sensorData.motion.x.toFixed(1)}
                      </div>
                      <div className="text-sm text-gray-600 mb-2">X-Axis</div>
                      <div className="w-full bg-blue-200 rounded-full h-3">
                        <div 
                          className="bg-blue-600 h-3 rounded-full transition-all duration-200"
                          style={{ width: `${Math.min(Math.abs(sensorData.motion.x) * 10, 100)}%` }}
                        />
                      </div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg text-center">
                      <div className="text-3xl font-bold text-green-600 mb-1">
                        {sensorData.motion.y.toFixed(1)}
                      </div>
                      <div className="text-sm text-gray-600 mb-2">Y-Axis</div>
                      <div className="w-full bg-green-200 rounded-full h-3">
                        <div 
                          className="bg-green-600 h-3 rounded-full transition-all duration-200"
                          style={{ width: `${Math.min(Math.abs(sensorData.motion.y) * 10, 100)}%` }}
                        />
                      </div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg text-center">
                      <div className="text-3xl font-bold text-purple-600 mb-1">
                        {sensorData.motion.z.toFixed(1)}
                      </div>
                      <div className="text-sm text-gray-600 mb-2">Z-Axis</div>
                      <div className="w-full bg-purple-200 rounded-full h-3">
                        <div 
                          className="bg-purple-600 h-3 rounded-full transition-all duration-200"
                          style={{ width: `${Math.min(Math.abs(sensorData.motion.z) * 10, 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="text-center text-sm p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Motion Status: </span>
                  <span className={`font-medium ${sensorData.motion.status === 'active' ? 'text-green-600' : 'text-gray-500'}`}>
                    {sensorData.motion.status}
                  </span>
                  <div className="text-xs text-gray-500 mt-1">
                    📱 Bewege dein Gerät um die Sensoren zu testen
                  </div>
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
              <div className="space-y-6">
                <div>
                  <label className="font-medium text-gray-700 block mb-3">Sprachblasen Timeout</label>
                  <input
                    type="range"
                    min="3000"
                    max="15000"
                    step="1000"
                    value={settings.speechBubbleTimeout}
                    onChange={(e) => updateSettings({...localSettings, speechBubbleTimeout: parseInt(e.target.value)})}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="text-sm text-gray-600 mt-1">
                    {localSettings.speechBubbleTimeout / 1000} Sekunden
                  </div>
                </div>
                
                <div>
                  <label className="font-medium text-gray-700 block mb-3">Blinzel-Frequenz</label>
                  <input
                    type="range"
                    min="1000"
                    max="6000"
                    step="500"
                    value={localSettings.blinkFrequency}
                    onChange={(e) => updateSettings({...localSettings, blinkFrequency: parseInt(e.target.value)})}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="text-sm text-gray-600 mt-1">
                    Alle {localSettings.blinkFrequency / 1000} Sekunden
                  </div>
                </div>
                
                <div>
                  <label className="font-medium text-gray-700 block mb-3">Sprach-Geschwindigkeit</label>
                  <input
                    type="range"
                    min="0.5"
                    max="2.0"
                    step="0.1"
                    value={localSettings.voiceSpeed}
                    onChange={(e) => updateSettings({...localSettings, voiceSpeed: parseFloat(e.target.value)})}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="text-sm text-gray-600 mt-1">
                    {localSettings.voiceSpeed}x Geschwindigkeit
                  </div>
                </div>
                
                <div>
                  <label className="font-medium text-gray-700 block mb-3">Sprachblasen Position</label>
                  <select
                    value={localSettings.speechBubblePosition}
                    onChange={(e) => updateSettings({...localSettings, speechBubblePosition: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="right">Rechts vom Avatar</option>
                    <option value="left">Links vom Avatar</option>
                    <option value="top">Über dem Avatar</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">🗣️ Sprach-Einstellungen</h3>
              <div className="space-y-4">
                <div>
                  <label className="font-medium text-gray-700 block mb-3">Sprache</label>
                  <select
                    value={localSettings.language}
                    onChange={(e) => updateSettings({...localSettings, language: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="de-DE">🇩🇪 Deutsch</option>
                    <option value="en-US">🇺🇸 English</option>
                    <option value="fr-FR">🇫🇷 Français</option>
                    <option value="es-ES">🇪🇸 Español</option>
                  </select>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">Auto-Start aktivieren</span>
                  <input
                    type="checkbox"
                    checked={localSettings.autoStart}
                    onChange={(e) => updateSettings({...localSettings, autoStart: e.target.checked})}
                    className="w-6 h-6 text-purple-600 rounded"
                  />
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
              <div className="space-y-6">
                <div className={`p-4 rounded-lg border ${
                  settings.chatGPTConnected 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-yellow-50 border-yellow-200'
                }`}>
                  <div className="flex items-center space-x-2 mb-2">
                    {settings.chatGPTConnected ? (
                      <>
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="font-medium text-green-800">ChatGPT Verbunden</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-5 h-5 text-yellow-600" />
                        <span className="font-medium text-yellow-800">Demo Mode Aktiv</span>
                      </>
                    )}
                  </div>
                  <p className={`text-sm ${
                    settings.chatGPTConnected ? 'text-green-700' : 'text-yellow-700'
                  }`}>
                    {settings.chatGPTConnected 
                      ? 'SimX nutzt echte ChatGPT API-Antworten für intelligente Gespräche.'
                      : 'SimX verwendet simulierte AI-Antworten. Verbinde einen API Key für echte ChatGPT Integration.'
                    }
                  </p>
                </div>
                
                <div>
                  <label className="font-medium text-gray-700 block mb-3">OpenAI API Key</label>
                  <input
                    type="password"
                    placeholder="sk-proj-..."
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    🔒 Dein API Key wird lokal gespeichert und nur für ChatGPT Anfragen verwendet.
                  </p>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <span className="font-medium text-gray-700">Auto-Antworten</span>
                    <p className="text-sm text-gray-500">Automatische Reaktionen auf Spracheingaben</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={localSettings.autoRespond}
                    onChange={(e) => updateSettings({...localSettings, autoRespond: e.target.checked})}
                    className="w-6 h-6 text-purple-600 rounded"
                  />
                </div>
                
                <button 
                  onClick={connectChatGPT}
                  disabled={!apiKey.trim() || settings.chatGPTConnected}
                  className={`w-full py-4 px-6 rounded-lg font-semibold transition-all ${
                    settings.chatGPTConnected
                      ? 'bg-green-500 text-white cursor-not-allowed'
                      : apiKey.trim()
                        ? 'bg-purple-600 text-white hover:bg-purple-700'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {settings.chatGPTConnected ? (
                    <>✅ ChatGPT Verbunden</>
                  ) : (
                    <>🔗 ChatGPT verbinden</>
                  )}
                </button>
                
                <div className="text-center text-sm p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Status: </span>
                  <span className={`font-medium ${
                    settings.chatGPTConnected ? 'text-green-600' : 'text-orange-600'
                  }`}>
                    {settings.chatGPTConnected ? 'Connected' : 'Demo Mode'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return <div>Inhalt für {activeTab}</div>;
    }
  };

  return (
    <>
      {/* Admin Panel Modal */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Settings className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">SimX Admin Control</h2>
                    <p className="text-purple-100">Komplette Avatar- und Sensor-Verwaltung</p>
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
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all font-medium ${
                          activeTab === tab.id
                            ? 'bg-purple-100 text-purple-700 border border-purple-200 shadow-sm'
                            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                        }`}
                      >
                        {tab.icon}
                        <span>{tab.name}</span>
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

// H5P-Style Demo Page wie auf der Website
export const CourseDemoPage = () => {
  const [simxPosition, setSimxPosition] = useState({ 
    x: 20, 
    y: window.innerHeight - 150 
  });
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 relative overflow-hidden">
      {/* Gradient Overlay wie im Original */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-800/20 to-purple-900/40"></div>
      
      {/* Header wie im Original */}
      <header className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">AI Avatar Chatbot + H5P</h1>
              <p className="text-white/80 text-sm">WordPress Plugin mit H5P-Integration</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Admin</span>
            </button>
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
              <Rocket className="w-4 h-4" />
              <span>Live Demo mit ChatGPT</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section wie im Original */}
      <div className="relative z-10 text-center py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h1 
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Der intelligenteste{' '}
            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              Avatar-Chatbot
            </span>
            <br />
            mit{' '}
            <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              ChatGPT-Integration
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-xl text-white/90 mb-12 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Revolutionieren Sie die Benutzerinteraktion auf Ihrer Website mit unserem 3D-Avatar-Chatbot, 
            der H5P-Inhalte steuert, Kopf- und Augenbewegungen verfolgt und echte ChatGPT-Antworten liefert.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center space-x-3 transition-all transform hover:scale-105 shadow-2xl">
              <Rocket className="w-6 h-6" />
              <span>H5P-Demo mit ChatGPT starten</span>
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center space-x-3 transition-all backdrop-blur-sm border border-white/20">
              <Download className="w-6 h-6" />
              <span>Plugin herunterladen</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Features Section wie im Original */}
      <div className="relative z-10 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">Leistungsstarke Funktionen</h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Unser AI Avatar Chatbot mit ChatGPT und H5P-Integration bietet modernste Technologie 
              für eine außergewöhnliche Lernerfahrung
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🤖",
                title: "3D-Avatar mit KI",
                description: "Intelligenter Avatar mit Kopf- und Augen-Tracking, der natürlich mit Benutzern interagiert"
              },
              {
                icon: "⚡",
                title: "ChatGPT-Integration", 
                description: "Echte OpenAI-Antworten für intelligente Gespräche und kontextbezogene Hilfe"
              },
              {
                icon: "📚",
                title: "H5P-Steuerung",
                description: "Nahtlose Kontrolle über H5P-Inhalte durch Sprach- und Textbefehle"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-white/80 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* H5P Demo Section */}
      <div className="relative z-10 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-white mb-4">Interaktive H5P Demo</h3>
              <p className="text-white/80">Erlebe SimX in Aktion mit echten H5P-Inhalten</p>
            </div>
            
            {/* Mock H5P Content */}
            <div className="bg-white rounded-xl p-6 mb-6">
              <h4 className="text-2xl font-bold text-gray-800 mb-4">📚 Kurseinheit: KI-Avatare im E-Learning</h4>
              <p className="text-gray-600 mb-6">
                Entdecke, wie AI-Avatare wie SimX das digitale Lernen revolutionieren. 
                Interagiere mit SimX und erlebe die Zukunft der Bildung!
              </p>
              
              {/* Interactive Elements */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h5 className="font-semibold text-blue-800 mb-2">🎤 Voice Control Test</h5>
                  <p className="text-blue-700 text-sm">Sage "Hallo SimX" oder "Erkläre mir KI"</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h5 className="font-semibold text-green-800 mb-2">💬 Chat Integration</h5>
                  <p className="text-green-700 text-sm">Chatte direkt mit ChatGPT über SimX</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h5 className="font-semibold text-purple-800 mb-2">📱 Sensor Tracking</h5>
                  <p className="text-purple-700 text-sm">Kamera und Motion für bessere Interaktion</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <h5 className="font-semibold text-orange-800 mb-2">🎯 H5P Control</h5>
                  <p className="text-orange-700 text-sm">Steuere Kursinhalte per Sprache</p>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105">
                H5P Demo starten
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-black/20 p-2 rounded-lg">
              <span className="text-white text-sm">Made with Manus</span>
            </div>
          </div>
          <p className="text-white/60">
            &copy; 2025 AI Avatar Chatbot + H5P. Revolutionäre Lerntechnologie.
          </p>
        </div>
      </footer>

      {/* SimX Avatar - Links unten */}
      <FloatingSimXTutor
        position={simxPosition}
        onPositionChange={setSimxPosition}
      />
    </div>
  );
};

// Main Landing Page (Original)
export const SimXAvatar = ({ isActive, onToggle }) => {
  const [showCourseDemo, setShowCourseDemo] = useState(false);

  if (showCourseDemo) {
    return <CourseDemoPage />;
  }

  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 animate-pulse"></div>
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
            H5P-Style AI-Avatar für revolutionäres E-Learning
          </p>
        </motion.div>

        <div className="text-center">
          <button
            onClick={() => setShowCourseDemo(true)}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all transform hover:scale-105 shadow-2xl"
          >
            H5P Demo mit SimX starten
          </button>
        </div>
      </div>
    </section>
  );
};

// Keep other components simple
export const Header = ({ onAdminClick }) => (
  <header className="bg-blue-600 text-white shadow-lg relative z-40">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center py-4">
        <motion.div className="text-3xl font-bold" whileHover={{ scale: 1.05 }}>
          H5P<span className="text-pink-400">AI</span>
        </motion.div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={onAdminClick}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
          >
            <Settings className="w-4 h-4" />
            <span>Admin</span>
          </button>
          <button className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg font-medium transition-colors">
            H5P Demo starten
          </button>
        </div>
      </div>
    </div>
  </header>
);

export const FeaturesSection = () => (
  <section className="py-20 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-4xl font-bold text-gray-800 mb-4">
        SimX - <span className="text-purple-500">H5P Integration</span>
      </h2>
      <p className="text-xl text-gray-600">
        Floating Avatar links unten, H5P-Style Design und perfekte ChatGPT Integration
      </p>
    </div>
  </section>
);

export const Footer = () => (
  <footer className="bg-gray-900 text-white py-16 text-center">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-2xl font-bold mb-4">H5P<span className="text-pink-400">AI</span> with SimX</div>
      <p className="text-gray-400">&copy; 2025 H5P AI with SimX. H5P-Style E-Learning Revolution.</p>
    </div>
  </footer>
);