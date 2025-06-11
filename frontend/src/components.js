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
  CameraOff
} from 'lucide-react';

// Kompakter Floating SimX Avatar
export const FloatingSimXTutor = ({ 
  position = { x: window.innerWidth - 120, y: 100 },
  onPositionChange,
  courseData,
  onCourseControl
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [currentPosition, setCurrentPosition] = useState(position);
  const [motionData, setMotionData] = useState({ x: 0, y: 0, z: 0 });
  const [chatMessages, setChatMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [recognizedSpeech, setRecognizedSpeech] = useState('');
  const [isConnectedToGPT, setIsConnectedToGPT] = useState(false);
  
  const dragControls = useDragControls();
  const videoRef = useRef(null);
  const recognitionRef = useRef(null);
  const chatEndRef = useRef(null);

  // ChatGPT Integration (Mock for demo - you'll need real API key)
  const sendToChatGPT = async (message) => {
    setIsSpeaking(true);
    
    // Mock ChatGPT response for demo
    const mockResponses = [
      "Das ist eine sehr gute Frage! Als dein AI-Tutor erkläre ich dir gerne...",
      "Interessant! Lass uns das Schritt für Schritt durchgehen...",
      "Perfekt! Du zeigst großes Interesse am Lernen. Hier ist meine Antwort...",
      "Das verstehe ich gut. Viele Lernende fragen sich das auch...",
      "Excellent question! Let me help you understand this concept better..."
    ];
    
    const response = mockResponses[Math.floor(Math.random() * mockResponses.length)];
    
    // Simulate API delay
    setTimeout(() => {
      addMessage('simx', response);
      setIsSpeaking(false);
      
      // Text-to-Speech
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(response);
        utterance.lang = 'de-DE';
        utterance.rate = 1.0;
        speechSynthesis.speak(utterance);
      }
    }, 1500);
  };

  // Initialize Speech Recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'de-DE';
      
      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setRecognizedSpeech(transcript);
        addMessage('user', transcript);
        sendToChatGPT(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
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

  const addMessage = (sender, message) => {
    const newMessage = {
      id: Date.now(),
      sender,
      message,
      timestamp: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages(prev => [...prev, newMessage]);
    setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const toggleVoice = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      if (recognitionRef.current) {
        recognitionRef.current.start();
        setIsListening(true);
      }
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
        console.log('Camera access denied');
      }
    }
  };

  const sendMessage = () => {
    if (inputMessage.trim()) {
      addMessage('user', inputMessage);
      sendToChatGPT(inputMessage);
      setInputMessage('');
    }
  };

  const handleDrag = (event, info) => {
    const newPosition = {
      x: Math.max(0, Math.min(window.innerWidth - 80, info.point.x)),
      y: Math.max(0, Math.min(window.innerHeight - 80, info.point.y))
    };
    setCurrentPosition(newPosition);
    onPositionChange?.(newPosition);
  };

  return (
    <motion.div
      className="fixed z-50 select-none"
      style={{
        left: currentPosition.x,
        top: currentPosition.y,
      }}
      drag
      dragControls={dragControls}
      dragMomentum={false}
      onDrag={handleDrag}
      whileDrag={{ scale: 1.1, zIndex: 1000 }}
    >
      <div className="relative">
        {/* Kompakter Avatar */}
        <motion.div
          className={`bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white cursor-pointer relative shadow-2xl ${
            isExpanded ? 'w-12 h-12' : 'w-16 h-16'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={isSpeaking ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 0.5, repeat: isSpeaking ? Infinity : 0 }}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <Brain className={`${isExpanded ? 'w-6 h-6' : 'w-8 h-8'} ${isSpeaking ? 'animate-pulse' : ''}`} />
          
          {/* Status Indicators */}
          <div className="absolute -top-1 -right-1 flex space-x-1">
            {isListening && (
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse">
                <Mic className="w-2 h-2 text-white" />
              </div>
            )}
            {cameraActive && (
              <div className="w-3 h-3 bg-green-500 rounded-full">
                <Camera className="w-2 h-2 text-white" />
              </div>
            )}
          </div>

          {/* Drag Handle */}
          <motion.div
            className="absolute -bottom-1 -right-1 w-4 h-4 bg-gray-800 rounded-full flex items-center justify-center cursor-move"
            whileHover={{ scale: 1.2 }}
            onPointerDown={(e) => dragControls.start(e)}
          >
            <Move className="w-2 h-2 text-white" />
          </motion.div>
        </motion.div>

        {/* Expanded Chat Panel */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              className="absolute bottom-full right-0 mb-4 bg-white rounded-xl shadow-2xl border border-gray-200 w-80"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ type: "spring", duration: 0.3 }}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-t-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Brain className="w-5 h-5" />
                    <div>
                      <h3 className="font-bold text-sm">SimX Tutor</h3>
                      <p className="text-xs opacity-90">
                        {isConnectedToGPT ? '🔗 Connected to ChatGPT' : '🤖 AI Tutor active'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsExpanded(false)}
                    className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <Minimize2 className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Sensor Controls */}
              <div className="p-3 border-b border-gray-200">
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={toggleVoice}
                    className={`flex flex-col items-center space-y-1 p-2 rounded-lg text-xs transition-all ${
                      isListening 
                        ? 'bg-red-100 text-red-700 border border-red-200' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    <span>{isListening ? 'Stop' : 'Voice'}</span>
                  </button>
                  
                  <button
                    onClick={toggleCamera}
                    className={`flex flex-col items-center space-y-1 p-2 rounded-lg text-xs transition-all ${
                      cameraActive 
                        ? 'bg-green-100 text-green-700 border border-green-200' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {cameraActive ? <CameraOff className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
                    <span>{cameraActive ? 'Stop' : 'Vision'}</span>
                  </button>
                  
                  <div className="flex flex-col items-center space-y-1 p-2 bg-blue-100 text-blue-700 rounded-lg text-xs">
                    <Smartphone className="w-4 h-4" />
                    <span>Motion</span>
                  </div>
                </div>
                
                {/* Motion Data */}
                <div className="mt-2 grid grid-cols-3 gap-1 text-xs">
                  <div className="bg-gray-50 p-1 rounded text-center">
                    <div className="text-gray-500">X</div>
                    <div className="font-mono text-gray-800">{motionData.x.toFixed(1)}</div>
                  </div>
                  <div className="bg-gray-50 p-1 rounded text-center">
                    <div className="text-gray-500">Y</div>
                    <div className="font-mono text-gray-800">{motionData.y.toFixed(1)}</div>
                  </div>
                  <div className="bg-gray-50 p-1 rounded text-center">
                    <div className="text-gray-500">Z</div>
                    <div className="font-mono text-gray-800">{motionData.z.toFixed(1)}</div>
                  </div>
                </div>

                {/* Camera Feed */}
                {cameraActive && (
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    className="w-full h-20 bg-black rounded-lg mt-2"
                  />
                )}
              </div>

              {/* Chat Area */}
              <div className="h-48 overflow-y-auto p-3 space-y-2">
                {chatMessages.length === 0 ? (
                  <div className="text-center text-gray-500 text-sm py-8">
                    <Brain className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                    <p>Hallo! Ich bin SimX.</p>
                    <p className="text-xs">Frag mich alles zum Kurs!</p>
                  </div>
                ) : (
                  chatMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] p-2 rounded-lg text-sm ${
                          msg.sender === 'user'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        <div>{msg.message}</div>
                        <div className={`text-xs mt-1 ${
                          msg.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                        }`}>
                          {msg.timestamp}
                        </div>
                      </div>
                    </div>
                  ))
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-3 border-t border-gray-200">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Frag SimX..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isSpeaking}
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!inputMessage.trim() || isSpeaking}
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                
                {isSpeaking && (
                  <div className="flex items-center space-x-2 mt-2 text-sm text-gray-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span>SimX denkt nach...</span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

// Separates Admin Panel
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
    language: 'de-DE'
  });

  const tabs = [
    { id: 'overview', name: 'Overview', icon: <Monitor className="w-5 h-5" /> },
    { id: 'sensors', name: 'Sensors', icon: <Smartphone className="w-5 h-5" /> },
    { id: 'ai-config', name: 'AI Config', icon: <Brain className="w-5 h-5" /> },
    { id: 'integration', name: 'ChatGPT', icon: <MessageCircle className="w-5 h-5" /> },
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
                  <Activity className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-blue-600 mb-2">Active</div>
                <div className="text-sm text-blue-600">Floating Tutor bereit</div>
              </div>
              
              <div className="bg-green-50 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-green-800">Sensors</h3>
                  <Smartphone className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-green-600 mb-2">
                  {Object.values(settings).filter(Boolean).length}
                </div>
                <div className="text-sm text-green-600">Features aktiv</div>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-purple-800">ChatGPT</h3>
                  <MessageCircle className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-purple-600 mb-2">
                  {settings.chatGPTConnected ? 'Connected' : 'Demo'}
                </div>
                <div className="text-sm text-purple-600">AI Integration</div>
              </div>
            </div>
          </div>
        );

      case 'sensors':
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">Sensor Configuration</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-medium text-gray-700">Voice Recognition</label>
                    <p className="text-sm text-gray-500">Mikrofon für Sprachbefehle</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.voiceEnabled}
                    onChange={(e) => setSettings({...settings, voiceEnabled: e.target.checked})}
                    className="w-5 h-5 text-blue-600"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-medium text-gray-700">Camera Vision</label>
                    <p className="text-sm text-gray-500">Kamera für Gesichtserkennung</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.cameraEnabled}
                    onChange={(e) => setSettings({...settings, cameraEnabled: e.target.checked})}
                    className="w-5 h-5 text-blue-600"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-medium text-gray-700">Motion Sensors</label>
                    <p className="text-sm text-gray-500">Accelerometer, Gyroscope</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.motionSensors}
                    onChange={(e) => setSettings({...settings, motionSensors: e.target.checked})}
                    className="w-5 h-5 text-blue-600"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'integration':
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">ChatGPT Integration</h3>
              <div className="space-y-4">
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <AlertCircle className="w-5 h-5 text-yellow-600" />
                    <span className="font-medium text-yellow-800">Demo Mode</span>
                  </div>
                  <p className="text-sm text-yellow-700">
                    Derzeit läuft SimX im Demo-Modus mit simulierten Antworten. 
                    Für echte ChatGPT Integration benötigst du einen API Key.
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
              className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Settings className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">SimX Admin Panel</h2>
                    <p className="text-gray-300">Konfiguration & Einstellungen</p>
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
  const [simxPosition, setSimxPosition] = useState({ x: window.innerWidth - 120, y: 100 });
  const [currentSlide, setCurrentSlide] = useState(1);
  const [courseProgress, setCourseProgress] = useState(12.5);
  
  const courseData = {
    title: "KI-gestütztes Lernen mit SimX",
    totalSlides: 8,
    currentSlide: currentSlide,
    progress: courseProgress
  };

  const slides = [
    {
      id: 1,
      title: "🎯 Willkommen zu SimX!",
      content: "Heute lernst du, wie KI-Avatare beim Lernen helfen. Ich bin SimX - dein persönlicher AI-Tutor mit ChatGPT Integration!",
      type: "intro"
    },
    {
      id: 2,
      title: "🤖 ChatGPT Integration",
      content: "SimX nutzt ChatGPT für intelligente Antworten. Frag mich alles zu diesem Kurs - ich kann dir mit KI-Power antworten!",
      type: "content"
    },
    {
      id: 3,
      title: "📱 Sensor Integration",
      content: "SimX nutzt dein Mikrofon, Kamera und Motion-Sensoren für eine immersive Lernerfahrung. Alles in Echtzeit!",
      type: "content"
    },
    {
      id: 4,
      title: "🎤 Probiere es aus!",
      content: "Klicke auf SimX und teste: Voice Commands, Chat mit ChatGPT, Kamera-Feed und Motion-Sensoren!",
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
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{courseData.title}</h1>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>Slide {currentSlide} von {courseData.totalSlides}</span>
                  <span>•</span>
                  <span>ChatGPT Integration</span>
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
      <div className="max-w-5xl mx-auto px-6 py-8">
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
                    <h4 className="font-semibold text-gray-800 mb-2">🎤 Voice Chat</h4>
                    <p className="text-sm text-gray-600">Klicke auf SimX → Voice → Sprich mit ChatGPT</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-800 mb-2">📱 Sensoren</h4>
                    <p className="text-sm text-gray-600">Kamera, Motion-Daten in Echtzeit</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-800 mb-2">💬 Text Chat</h4>
                    <p className="text-sm text-gray-600">Schreibe mit ChatGPT über den Kurs</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-800 mb-2">⚙️ Admin</h4>
                    <p className="text-sm text-gray-600">Links unten → Einstellungen & API</p>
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
              💡 <strong>Tipp:</strong> SimX ist rechts oben - probiere alle Features!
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

      {/* Floating SimX */}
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
            Kompakter AI-Tutor mit ChatGPT, Kamera, Voice & Motion-Sensoren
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
                className="w-64 h-64 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-6xl cursor-pointer relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onToggle}
              >
                <Brain className="w-24 h-24" />
                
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
                  <span className="text-gray-300">Kompakter AI-Tutor</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <button
                  onClick={() => setShowCourseDemo(true)}
                  className="p-4 rounded-xl bg-green-500/20 border-green-400 text-green-300 border hover:bg-green-500/30 transition-all"
                >
                  <BookOpen className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-sm">Demo starten</div>
                </button>
                
                <button className="p-4 rounded-xl bg-purple-500/20 border-purple-400 text-purple-300 border hover:bg-purple-500/30 transition-all">
                  <MessageCircle className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-sm">ChatGPT</div>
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
                <MessageCircle className="w-8 h-8 mr-3 text-green-400" />
                ChatGPT Integration
              </h3>
              <p className="text-gray-300 mb-4">
                Echte KI-Antworten direkt in SimX. Frag alles zum Kurs!
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Smartphone className="w-8 h-8 mr-3 text-blue-400" />
                Vollständige Sensor-Integration
              </h3>
              <p className="text-gray-300 mb-4">
                Voice, Kamera, Motion - alles in einem kompakten floating Avatar.
              </p>
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-black/30 p-2 rounded text-center text-xs">
                  <span className="text-red-400">🎤 Voice</span>
                </div>
                <div className="bg-black/30 p-2 rounded text-center text-xs">
                  <span className="text-green-400">📷 Vision</span>
                </div>
                <div className="bg-black/30 p-2 rounded text-center text-xs">
                  <span className="text-blue-400">📱 Motion</span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Target className="w-8 h-8 mr-3 text-pink-400" />
                Kompakt & Handlich
              </h3>
              <p className="text-gray-300">
                Kleiner Avatar, alle Features. Admin-Panel ausgelagert für bessere UX.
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
          <a href="#" className="hover:text-pink-300 transition-colors">Features</a>
          <a href="#" className="hover:text-pink-300 transition-colors">Demo</a>
          <a href="#" className="hover:text-pink-300 transition-colors">ChatGPT</a>
        </nav>
        <button className="bg-pink-500 hover:bg-pink-600 px-4 py-2 rounded-lg font-medium transition-colors">
          SimX testen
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
          SimX - <span className="text-pink-500">Kompakt & Mächtig</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Alle Features in einem handlichen floating Avatar mit separatem Admin-Panel
        </p>
      </motion.div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { icon: <MessageCircle className="w-12 h-12" />, title: "ChatGPT Power", desc: "Echte KI direkt integriert" },
          { icon: <Smartphone className="w-12 h-12" />, title: "All Sensors", desc: "Voice, Kamera, Motion" },
          { icon: <Settings className="w-12 h-12" />, title: "Smart Admin", desc: "Separate Konfiguration" }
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
        Kompakter AI-Tutor mit ChatGPT Integration, vollständiger Sensor-Unterstützung und separatem Admin-Panel.
      </p>
      <div className="border-t border-gray-800 pt-8 text-gray-400">
        <p>&copy; 2025 H5P AI with SimX. Compact, powerful, intelligent tutoring.</p>
      </div>
    </div>
  </footer>
);