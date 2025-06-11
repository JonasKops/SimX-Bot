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
  Maximize2
} from 'lucide-react';

// Floating SimX Avatar for Course Control
export const FloatingSimX = ({ 
  position = { x: window.innerWidth - 200, y: window.innerHeight - 200 },
  onPositionChange,
  courseData,
  onCourseControl
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [currentPosition, setCurrentPosition] = useState(position);
  const [isDragging, setIsDragging] = useState(false);
  const [courseProgress, setCourseProgress] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [recognizedSpeech, setRecognizedSpeech] = useState('');
  const [aiPersonality, setAiPersonality] = useState('friendly');
  const [floatingMode, setFloatingMode] = useState('course'); // course, assistant, minimal
  
  const dragControls = useDragControls();
  const videoRef = useRef(null);
  const recognitionRef = useRef(null);

  // Course-specific voice commands
  const courseCommands = {
    'nächste seite': () => handleCourseAction('nextSlide'),
    'vorherige seite': () => handleCourseAction('prevSlide'),
    'zum anfang': () => handleCourseAction('goToStart'),
    'zum ende': () => handleCourseAction('goToEnd'),
    'pause kurs': () => handleCourseAction('pause'),
    'kurs fortsetzen': () => handleCourseAction('resume'),
    'quiz starten': () => handleCourseAction('startQuiz'),
    'hilfe anzeigen': () => handleCourseAction('showHelp'),
    'fortschritt anzeigen': () => handleCourseAction('showProgress'),
    'kurs beenden': () => handleCourseAction('exitCourse'),
    'lesezeichen setzen': () => handleCourseAction('setBookmark'),
    'zum lesezeichen': () => handleCourseAction('goToBookmark'),
  };

  // Initialize Speech Recognition with course commands
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'de-DE';
      
      recognitionRef.current.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map(result => result[0])
          .map(result => result.transcript)
          .join('').toLowerCase();
        
        setRecognizedSpeech(transcript);
        
        if (event.results[event.results.length - 1].isFinal) {
          handleVoiceCommand(transcript);
        }
      };
    }
  }, []);

  const handleVoiceCommand = (command) => {
    // Check for course commands
    for (const [trigger, action] of Object.entries(courseCommands)) {
      if (command.includes(trigger)) {
        action();
        speakResponse(`${trigger} wird ausgeführt.`);
        return;
      }
    }
    
    // General AI response
    speakResponse(generateAIResponse(command));
  };

  const generateAIResponse = (input) => {
    const responses = {
      friendly: [
        `Verstehe! Du fragst nach "${input}". Lass mich dir dabei helfen.`,
        `Das ist eine gute Frage zu "${input}". Hier ist was ich weiß...`,
        `Ah, "${input}" - ein interessantes Thema! Lass uns das zusammen erkunden.`,
        `Du bist auf dem richtigen Weg mit "${input}". Weiter so!`
      ],
      course: [
        `Kurs-Tipp zu "${input}": Schaue dir die nächste Lektion an.`,
        `Basierend auf "${input}" empfehle ich dir das Quiz in Abschnitt 3.`,
        `"${input}" ist wichtig - lass uns das vertiefen.`,
        `Dein Fortschritt bei "${input}": 78% abgeschlossen.`
      ]
    };
    
    const responseSet = responses[floatingMode === 'course' ? 'course' : 'friendly'];
    return responseSet[Math.floor(Math.random() * responseSet.length)];
  };

  const speakResponse = (text) => {
    if ('speechSynthesis' in window) {
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.onend = () => setIsSpeaking(false);
      speechSynthesis.speak(utterance);
    }
  };

  const handleCourseAction = (action) => {
    const actions = {
      nextSlide: () => {
        setCurrentSlide(prev => Math.min(prev + 1, courseData?.totalSlides || 10));
        setCourseProgress(prev => Math.min(prev + 10, 100));
      },
      prevSlide: () => {
        setCurrentSlide(prev => Math.max(prev - 1, 1));
      },
      goToStart: () => {
        setCurrentSlide(1);
        setCourseProgress(0);
      },
      goToEnd: () => {
        setCurrentSlide(courseData?.totalSlides || 10);
        setCourseProgress(100);
      },
      pause: () => {
        // Pause course logic
        console.log('Course paused');
      },
      resume: () => {
        // Resume course logic
        console.log('Course resumed');
      },
      startQuiz: () => {
        console.log('Starting quiz');
      },
      showHelp: () => {
        setIsExpanded(true);
      },
      showProgress: () => {
        speakResponse(`Du bist bei ${courseProgress}% des Kurses. Slide ${currentSlide} von ${courseData?.totalSlides || 10}.`);
      },
      exitCourse: () => {
        console.log('Exiting course');
      },
      setBookmark: () => {
        console.log(`Bookmark set at slide ${currentSlide}`);
        speakResponse(`Lesezeichen gesetzt bei Slide ${currentSlide}.`);
      },
      goToBookmark: () => {
        console.log('Going to bookmark');
      }
    };

    if (actions[action]) {
      actions[action]();
      onCourseControl?.(action, { currentSlide, courseProgress });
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
        console.log('Camera access denied');
      }
    }
  };

  const handleDrag = (event, info) => {
    const newPosition = {
      x: Math.max(0, Math.min(window.innerWidth - 100, info.point.x)),
      y: Math.max(0, Math.min(window.innerHeight - 100, info.point.y))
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
      onDragStart={() => setIsDragging(true)}
      onDragEnd={() => setIsDragging(false)}
      whileDrag={{ scale: 1.1, zIndex: 1000 }}
    >
      <div className="relative">
        {/* Main Avatar */}
        <motion.div
          className={`bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white cursor-pointer relative shadow-2xl ${
            isExpanded ? 'w-16 h-16' : 'w-20 h-20'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={isSpeaking ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 0.5, repeat: isSpeaking ? Infinity : 0 }}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <Brain className={`${isExpanded ? 'w-8 h-8' : 'w-10 h-10'} ${isSpeaking ? 'animate-pulse' : ''}`} />
          
          {/* Status Indicators */}
          <div className="absolute -top-2 -right-2 flex flex-col space-y-1">
            {isListening && (
              <motion.div
                className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
              >
                <Mic className="w-2 h-2" />
              </motion.div>
            )}
            {cameraActive && (
              <motion.div
                className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Camera className="w-2 h-2" />
              </motion.div>
            )}
          </div>

          {/* Course Progress Ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-pink-400"
            style={{
              background: `conic-gradient(from 0deg, #ec4899 ${courseProgress * 3.6}deg, transparent ${courseProgress * 3.6}deg)`
            }}
          />

          {/* Drag Handle */}
          <motion.div
            className="absolute -bottom-1 -right-1 w-5 h-5 bg-gray-800 rounded-full flex items-center justify-center cursor-move"
            whileHover={{ scale: 1.2 }}
            onPointerDown={(e) => dragControls.start(e)}
          >
            <Move className="w-3 h-3 text-white" />
          </motion.div>
        </motion.div>

        {/* Expanded Control Panel */}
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
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Brain className="w-6 h-6" />
                    <div>
                      <h3 className="font-bold">SimX Kurs-Assistent</h3>
                      <p className="text-xs text-blue-100">Slide {currentSlide} • {courseProgress}% abgeschlossen</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsExpanded(false)}
                    className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <Minimize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Course Navigation */}
              <div className="p-4 border-b border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-3">Kurs Navigation</h4>
                <div className="grid grid-cols-4 gap-2">
                  <button
                    onClick={() => handleCourseAction('goToStart')}
                    className="p-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors flex items-center justify-center"
                    title="Zum Anfang"
                  >
                    <SkipBack className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleCourseAction('prevSlide')}
                    className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center"
                    title="Vorherige Seite"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleCourseAction('nextSlide')}
                    className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center"
                    title="Nächste Seite"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleCourseAction('goToEnd')}
                    className="p-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors flex items-center justify-center"
                    title="Zum Ende"
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Voice & Camera Controls */}
              <div className="p-4 border-b border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-3">Interaktion</h4>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={toggleVoice}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition-colors ${
                      isListening 
                        ? 'bg-red-100 text-red-700 border border-red-200' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Mic className="w-4 h-4" />
                    <span className="text-sm">{isListening ? 'Stop' : 'Voice'}</span>
                  </button>
                  
                  <button
                    onClick={toggleCamera}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition-colors ${
                      cameraActive 
                        ? 'bg-green-100 text-green-700 border border-green-200' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Camera className="w-4 h-4" />
                    <span className="text-sm">{cameraActive ? 'Stop' : 'Vision'}</span>
                  </button>
                </div>
                
                {recognizedSpeech && (
                  <div className="mt-3 p-2 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-700">"{recognizedSpeech}"</p>
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <div className="p-4 border-b border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-3">Quick Actions</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => handleCourseAction('startQuiz')}
                    className="w-full flex items-center space-x-2 px-3 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm">Quiz starten</span>
                  </button>
                  <button
                    onClick={() => handleCourseAction('setBookmark')}
                    className="w-full flex items-center space-x-2 px-3 py-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors"
                  >
                    <Bookmark className="w-4 h-4" />
                    <span className="text-sm">Lesezeichen setzen</span>
                  </button>
                  <button
                    onClick={() => handleCourseAction('showProgress')}
                    className="w-full flex items-center space-x-2 px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                  >
                    <BarChart3 className="w-4 h-4" />
                    <span className="text-sm">Fortschritt anzeigen</span>
                  </button>
                </div>
              </div>

              {/* Status */}
              <div className="p-4">
                <div className="flex items-center space-x-2 text-sm">
                  <div className={`w-2 h-2 rounded-full ${isSpeaking ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`} />
                  <span className="text-gray-600">
                    {isSpeaking ? 'SimX spricht...' : isListening ? 'SimX hört zu...' : 'Bereit für Befehle'}
                  </span>
                </div>
                
                {cameraActive && (
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    className="w-full h-20 bg-black rounded-lg mt-3"
                  />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

// Course Demo Page to showcase floating SimX
export const CourseDemoPage = () => {
  const [simxPosition, setSimxPosition] = useState({ x: window.innerWidth - 200, y: 200 });
  const [currentSlide, setCurrentSlide] = useState(1);
  const [courseProgress, setCourseProgress] = useState(0);
  
  const courseData = {
    title: "Einführung in AI-gestütztes Lernen",
    totalSlides: 10,
    currentSlide: currentSlide,
    progress: courseProgress
  };

  const slides = [
    {
      title: "Willkommen zu AI-Learning",
      content: "In diesem Kurs lernst du, wie KI das Lernen revolutioniert.",
      type: "intro"
    },
    {
      title: "Was ist ein AI-Avatar?",
      content: "AI-Avatare sind intelligente digitale Assistenten, die beim Lernen helfen.",
      type: "content"
    },
    {
      title: "SimX Funktionen",
      content: "SimX kann sehen, hören und mit dir interagieren.",
      type: "content"
    },
    {
      title: "Voice Commands",
      content: "Steuere deinen Kurs mit Sprachbefehlen.",
      type: "interactive"
    },
    {
      title: "Quiz Time!",
      content: "Teste dein Wissen mit interaktiven Quizzes.",
      type: "quiz"
    }
  ];

  const handleCourseControl = (action, data) => {
    console.log('Course control:', action, data);
    if (data) {
      setCurrentSlide(data.currentSlide);
      setCourseProgress(data.courseProgress);
    }
  };

  const currentSlideData = slides[currentSlide - 1] || slides[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 relative">
      {/* Course Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{courseData.title}</h1>
              <p className="text-gray-600">Slide {currentSlide} von {courseData.totalSlides}</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${courseProgress}%` }}
                />
              </div>
              <span className="text-sm text-gray-600">{courseProgress}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <motion.div
          key={currentSlide}
          className="bg-white rounded-xl shadow-lg p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center">
            <motion.h2 
              className="text-3xl font-bold text-gray-800 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {currentSlideData.title}
            </motion.h2>
            
            <motion.div
              className="prose prose-lg mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <p className="text-xl text-gray-600 leading-relaxed">
                {currentSlideData.content}
              </p>
            </motion.div>

            {/* Interactive Elements based on slide type */}
            {currentSlideData.type === 'interactive' && (
              <motion.div
                className="mt-8 p-6 bg-blue-50 rounded-lg"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
              >
                <h3 className="text-lg font-semibold text-blue-800 mb-4">Probiere es aus:</h3>
                <p className="text-blue-700">
                  Sage "nächste seite" oder "quiz starten" zu SimX!
                </p>
              </motion.div>
            )}

            {currentSlideData.type === 'quiz' && (
              <motion.div
                className="mt-8 p-6 bg-purple-50 rounded-lg"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
              >
                <h3 className="text-lg font-semibold text-purple-800 mb-4">Quiz Frage:</h3>
                <p className="text-purple-700 mb-4">
                  Welche Sensoren kann SimX nutzen?
                </p>
                <div className="space-y-2">
                  <button className="block w-full p-3 bg-white border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors">
                    A) Nur Mikrofon
                  </button>
                  <button className="block w-full p-3 bg-white border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors">
                    B) Kamera, Mikrofon und Motion-Sensoren
                  </button>
                  <button className="block w-full p-3 bg-white border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors">
                    C) Nur Kamera
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Navigation Hint */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-gray-500">
            💡 <strong>Tipp:</strong> Klicke auf SimX oder nutze Voice Commands zur Navigation
          </p>
        </motion.div>
      </div>

      {/* Floating SimX */}
      <FloatingSimX
        position={simxPosition}
        onPositionChange={setSimxPosition}
        courseData={courseData}
        onCourseControl={handleCourseControl}
      />
    </div>
  );
};

// Main SimX Avatar Component - Now Centered and Prominent (for main page)
export const SimXAvatar = ({ isActive, onToggle, showAdmin, onAdminToggle }) => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [motionData, setMotionData] = useState({ x: 0, y: 0, z: 0 });
  const [recognizedSpeech, setRecognizedSpeech] = useState('');
  const [showCourseDemo, setShowCourseDemo] = useState(false);
  const videoRef = useRef(null);
  const recognitionRef = useRef(null);

  // Initialize Speech Recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'de-DE';
      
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
    const responses = [
      "Hallo! Ich bin SimX, dein persönlicher KI-Lernassistent. Bereit für ein Abenteuer?",
      "Das ist eine super Frage! Als dein AI-Avatar kann ich dir dabei helfen.",
      "Perfekt! Deine Gesten zeigen mir, dass du bereit zum Lernen bist.",
      "Ich sehe deine Begeisterung. Lass uns zusammen lernen und entdecken!",
      "Voice Command erkannt! Ich führe dich durch den Kurs."
    ];
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    if ('speechSynthesis' in window) {
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(randomResponse);
      utterance.lang = 'de-DE';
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
            Dein intelligenter AI-Avatar mit fortschrittlichen Sensor-Fähigkeiten für H5P-Kurse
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
                    {isSpeaking ? 'Spricht...' : isListening ? 'Hört zu...' : 'Bereit für H5P-Kurse'}
                  </span>
                </div>
              </div>

              {/* Quick Controls */}
              <div className="grid grid-cols-4 gap-4 mt-8">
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
                  onClick={() => setShowCourseDemo(true)}
                  className="p-4 rounded-xl bg-purple-500/20 border-purple-400 text-purple-300 border hover:bg-purple-500/30 transition-all"
                >
                  <BookOpen className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-sm">Demo</div>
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
                <BookOpen className="w-8 h-8 mr-3 text-blue-400" />
                H5P Kurs-Steuerung
              </h3>
              <p className="text-gray-300 mb-4">
                SimX schwebt über deinen H5P-Kursen und steuert Navigation per Voice Commands.
              </p>
              <div className="bg-black/30 p-3 rounded-lg">
                <p className="text-sm text-gray-300 font-mono">
                  "nächste seite" • "quiz starten" • "fortschritt anzeigen"
                </p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Eye className="w-8 h-8 mr-3 text-green-400" />
                Visual Intelligence
              </h3>
              <p className="text-gray-300 mb-4">
                Gesichtserkennung, Emotionsanalyse und Gestenerkennung für interaktive Kurse.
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
                <Smartphone className="w-8 h-8 mr-3 text-purple-400" />
                Floating Assistant
              </h3>
              <p className="text-gray-300 mb-4">
                Drag & Drop SimX überall hin. Kompakte Controls für optimale Kurs-Erfahrung.
              </p>
              {recognizedSpeech && (
                <div className="bg-black/30 p-3 rounded-lg">
                  <p className="text-sm text-gray-300">Erkannt: "{recognizedSpeech}"</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// SimX Admin Dashboard (keeping the existing one)
export const SimXAdmin = ({ isVisible, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [aiSettings, setAiSettings] = useState({
    personality: 'friendly',
    learningMode: 'adaptive',
    voiceSpeed: 1.0,
    responseTime: 'fast',
    emotionalIntelligence: true,
    gestureRecognition: true,
    motionSensitivity: 0.7,
    floatingMode: true,
    courseIntegration: true
  });

  const tabs = [
    { id: 'overview', name: 'Overview', icon: <Monitor className="w-5 h-5" /> },
    { id: 'course-control', name: 'Course Control', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'ai-config', name: 'AI Config', icon: <Brain className="w-5 h-5" /> },
    { id: 'sensors', name: 'Sensors', icon: <Smartphone className="w-5 h-5" /> },
    { id: 'analytics', name: 'Analytics', icon: <BarChart3 className="w-5 h-5" /> }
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
                <div className="text-2xl font-bold text-blue-600 mb-2">Floating Active</div>
                <div className="text-sm text-blue-600">Bereit für H5P-Kurse</div>
              </div>
              
              <div className="bg-green-50 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-green-800">Voice Commands</h3>
                  <Mic className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-green-600 mb-2">847</div>
                <div className="text-sm text-green-600">Heute erkannt</div>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-purple-800">Course Navigation</h3>
                  <BookOpen className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-purple-600 mb-2">156</div>
                <div className="text-sm text-purple-600">Navigations heute</div>
              </div>
            </div>
          </div>
        );

      case 'course-control':
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">H5P Integration</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="font-medium text-gray-700">Course Auto-Detection</label>
                  <input
                    type="checkbox"
                    checked={aiSettings.courseIntegration}
                    onChange={(e) => setAiSettings({...aiSettings, courseIntegration: e.target.checked})}
                    className="w-5 h-5 text-blue-600"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <label className="font-medium text-gray-700">Floating Mode</label>
                  <input
                    type="checkbox"
                    checked={aiSettings.floatingMode}
                    onChange={(e) => setAiSettings({...aiSettings, floatingMode: e.target.checked})}
                    className="w-5 h-5 text-blue-600"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">Voice Commands für Kurse</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium text-gray-700">Navigation</h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>• "nächste seite"</p>
                    <p>• "vorherige seite"</p>
                    <p>• "zum anfang"</p>
                    <p>• "zum ende"</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-gray-700">Aktionen</h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>• "quiz starten"</p>
                    <p>• "fortschritt anzeigen"</p>
                    <p>• "lesezeichen setzen"</p>
                    <p>• "hilfe anzeigen"</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'ai-config':
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">AI Persönlichkeit für Kurse</h3>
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
                      {personality === 'friendly' && 'Warm und einladend für Kurse'}
                      {personality === 'professional' && 'Sachlich für Business-Trainings'}
                      {personality === 'playful' && 'Spielerisch für interaktive Kurse'}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">Floating Behavior</h3>
              <div className="space-y-4">
                <div>
                  <label className="font-medium text-gray-700 block mb-2">Auto-Hide Timer</label>
                  <input
                    type="range"
                    min="5"
                    max="60"
                    step="5"
                    className="w-full"
                  />
                  <div className="text-sm text-gray-600">30 Sekunden</div>
                </div>
                <div>
                  <label className="font-medium text-gray-700 block mb-2">Floating Opacity</label>
                  <input
                    type="range"
                    min="0.3"
                    max="1.0"
                    step="0.1"
                    className="w-full"
                  />
                  <div className="text-sm text-gray-600">80%</div>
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
                  <h2 className="text-2xl font-bold">SimX Course Control Center</h2>
                  <p className="text-blue-100">H5P-optimierte AI-Avatar Verwaltung</p>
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

// Header Component (keeping existing)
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

// Features Section (simplified for course focus)
export const FeaturesSection = () => {
  const features = [
    {
      icon: <BookOpen className="w-12 h-12" />,
      title: "H5P Course Control",
      description: "SimX schwebt über deinen Kursen und steuert sie intelligent per Voice & Gesture",
      image: "https://images.pexels.com/photos/5212697/pexels-photo-5212697.jpeg"
    },
    {
      icon: <Eye className="w-12 h-12" />,
      title: "Smart Navigation",
      description: "Navigiere durch Kurse mit natürlichen Befehlen und Gesten",
      image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f"
    },
    {
      icon: <Brain className="w-12 h-12" />,
      title: "Adaptive Learning",
      description: "SimX lernt deine Gewohnheiten und optimiert die Kurs-Experience",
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
            SimX für <span className="text-pink-500">H5P-Kurse</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Der erste AI-Avatar der über deinen Kursen schwebt und sie intelligent steuert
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
                  Mit SimX testen →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer Component (keeping existing)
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
              Die Zukunft des interaktiven Lernens mit SimX - deinem floating AI-Avatar für H5P-Kurse.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">SimX Features</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Floating Course Control</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Voice Navigation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">H5P Integration</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Smart Positioning</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Course Types</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Interactive Videos</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Course Presentations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Interactive Quizzes</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Branching Scenarios</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">SimX Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Voice Commands</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Integration Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2025 H5P AI with SimX. Revolutionary floating AI-Avatar for intelligent course control.</p>
        </div>
      </div>
    </footer>
  );
};