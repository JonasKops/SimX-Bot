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
  Gift
} from 'lucide-react';

// Enhanced Floating SimX Tutor
export const FloatingSimXTutor = ({ 
  position = { x: window.innerWidth - 150, y: 150 },
  onPositionChange,
  courseData,
  onCourseControl
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [currentPosition, setCurrentPosition] = useState(position);
  const [tutorMode, setTutorMode] = useState('guiding'); // guiding, encouraging, helping, celebrating
  const [userEngagement, setUserEngagement] = useState(75); // 0-100
  const [showTutorTip, setShowTutorTip] = useState(false);
  const [currentTip, setCurrentTip] = useState('');
  const [learningStreak, setLearningStreak] = useState(7);
  const [timeOnSlide, setTimeOnSlide] = useState(0);
  const [strugglingDetected, setStrugglingDetected] = useState(false);
  const [celebrationMode, setCelebrationMode] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const [showFullChat, setShowFullChat] = useState(false);
  
  const dragControls = useDragControls();
  const videoRef = useRef(null);
  const recognitionRef = useRef(null);
  const tipTimeoutRef = useRef(null);

  // Tutor personality responses based on context
  const tutorPersonalities = {
    encouraging: {
      greetings: [
        "Hey! Ich bin SimX, dein persönlicher Lern-Tutor! 🎓",
        "Schön dich zu sehen! Bereit für eine spannende Lernreise?",
        "Hi! Ich helfe dir dabei, das Beste aus diesem Kurs herauszuholen! ✨"
      ],
      progress: [
        "Wow! Du machst großartige Fortschritte! 🌟",
        "Du liegst voll im Trend! Weiter so! 📈",
        "Fantastisch! Du hast schon {progress}% geschafft! 🎉"
      ],
      struggling: [
        "Keine Sorge, das ist völlig normal! Lass uns das zusammen angehen. 💪",
        "Jeder Experte war mal Anfänger. Du schaffst das! 🌱",
        "Ich merke, das ist herausfordernd. Soll ich dir einen Tipp geben? 💡"
      ],
      completion: [
        "Unglaublich! Du hast es geschafft! Ich bin so stolz auf dich! 🏆",
        "Mission erfüllt! Das war eine großartige Leistung! 🎯",
        "Chapeau! Du bist ein echter Lern-Champion! 👑"
      ]
    },
    professional: {
      greetings: [
        "Guten Tag! SimX hier - Ihr digitaler Lernassistent.",
        "Willkommen zurück! Setzen wir Ihre Lernziele um.",
        "Bereit für die nächste Lerneinheit? Ich führe Sie durch."
      ],
      progress: [
        "Ausgezeichnete Leistung! Sie haben {progress}% abgeschlossen.",
        "Ihr Lernfortschritt liegt über dem Durchschnitt.",
        "Sehr gut! Sie folgen optimal dem Lehrplan."
      ],
      struggling: [
        "Ich erkenne Herausforderungen. Lassen Sie uns das strukturiert angehen.",
        "Benötigen Sie zusätzliche Ressourcen für dieses Thema?",
        "Ich empfehle eine kurze Pause und dann einen neuen Ansatz."
      ]
    }
  };

  // Advanced tutor tips based on course context
  const contextualTips = {
    intro: [
      "💡 Tipp: Nimm dir Zeit für die Grundlagen - sie sind das Fundament!",
      "🎯 Pro-Tipp: Mach dir Notizen zu den wichtigsten Punkten!",
      "🌟 Wusstest du? Aktives Mitdenken verbessert das Lernen um 60%!"
    ],
    content: [
      "🧠 Lern-Hack: Wiederhole das Gelernte in eigenen Worten!",
      "📚 Tipp: Verknüpfe neue Infos mit deinem Vorwissen!",
      "⚡ Power-Move: Stelle dir vor, du erklärst es einem Freund!"
    ],
    quiz: [
      "🎯 Quiz-Tipp: Lies die Frage zweimal, bevor du antwortest!",
      "💪 Du schaffst das! Bei Unsicherheit, folge deinem ersten Gefühl!",
      "🤔 Denk dran: Es gibt kein Scheitern, nur Lernen!"
    ],
    completion: [
      "🏆 Amazing! Du hast {streak} Tage in Folge gelernt!",
      "🎉 Glückwunsch! Zeit für eine wohlverdiente Pause!",
      "⭐ Du entwickelst dich zu einem echten Experten!"
    ]
  };

  // Initialize enhanced speech recognition with emotional intelligence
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
        
        if (event.results[event.results.length - 1].isFinal) {
          handleIntelligentVoiceCommand(transcript);
          addToChatHistory('user', transcript);
        }
      };
    }
  }, []);

  // Smart tutor behavior - monitor user engagement
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeOnSlide(prev => prev + 1);
      
      // Detect if user is struggling (long time on slide)
      if (timeOnSlide > 120 && !strugglingDetected) { // 2 minutes
        setStrugglingDetected(true);
        setTutorMode('helping');
        showProactiveTip('struggling');
      }
      
      // Encourage after good progress
      if (timeOnSlide > 30 && timeOnSlide < 60) {
        setTutorMode('encouraging');
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [timeOnSlide, strugglingDetected]);

  // Proactive tutor tips
  const showProactiveTip = (context) => {
    const tips = contextualTips[context] || contextualTips.content;
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    setCurrentTip(randomTip.replace('{streak}', learningStreak));
    setShowTutorTip(true);
    
    // Auto-hide tip after 8 seconds
    if (tipTimeoutRef.current) clearTimeout(tipTimeoutRef.current);
    tipTimeoutRef.current = setTimeout(() => {
      setShowTutorTip(false);
    }, 8000);
  };

  const handleIntelligentVoiceCommand = (command) => {
    // Enhanced voice commands with emotional responses
    const responses = {
      'hallo simx': () => {
        const greeting = tutorPersonalities.encouraging.greetings[Math.floor(Math.random() * tutorPersonalities.encouraging.greetings.length)];
        respondWithEmotion(greeting, 'happy');
      },
      'hilfe': () => {
        setTutorMode('helping');
        setIsExpanded(true);
        respondWithEmotion("Natürlich helfe ich dir! Was kann ich für dich tun? 🤝", 'helpful');
      },
      'bin müde': () => {
        setTutorMode('encouraging');
        respondWithEmotion("Verstehe! Wie wäre es mit einer 5-Minuten Pause? ☕ Ich warte hier auf dich!", 'caring');
      },
      'ist schwer': () => {
        setTutorMode('helping');
        setStrugglingDetected(true);
        respondWithEmotion("Das ist okay! Schwierige Themen brauchen Zeit. Lass uns das Schritt für Schritt angehen! 💪", 'supportive');
      },
      'super': () => {
        setTutorMode('celebrating');
        setCelebrationMode(true);
        respondWithEmotion("Ja! Das freut mich riesig! Du machst das fantastisch! 🎉✨", 'excited');
        setTimeout(() => setCelebrationMode(false), 3000);
      },
      'nächste seite': () => {
        handleCourseAction('nextSlide');
        respondWithEmotion("Auf geht's zur nächsten Seite! Du schaffst das! 🚀", 'motivating');
      },
      'quiz': () => {
        setTutorMode('encouraging');
        handleCourseAction('startQuiz');
        respondWithEmotion("Quiz-Zeit! Zeig was du gelernt hast! Ich glaube an dich! 🎯", 'confident');
      },
      'pause': () => {
        respondWithEmotion("Pause ist wichtig für das Gehirn! Ich bin hier wenn du zurück bist! 😊", 'understanding');
      }
    };

    // Check for specific commands
    for (const [trigger, action] of Object.entries(responses)) {
      if (command.includes(trigger)) {
        action();
        return;
      }
    }

    // Fallback intelligent response
    generateContextualResponse(command);
  };

  const respondWithEmotion = (text, emotion) => {
    setIsSpeaking(true);
    addToChatHistory('simx', text);
    
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = emotion === 'excited' ? 1.2 : emotion === 'caring' ? 0.9 : 1.0;
      utterance.pitch = emotion === 'happy' ? 1.2 : emotion === 'supportive' ? 0.9 : 1.0;
      utterance.onend = () => setIsSpeaking(false);
      speechSynthesis.speak(utterance);
    }
  };

  const generateContextualResponse = (input) => {
    const responses = [
      `Interessant! Du fragst nach "${input}". Lass mich dir dabei helfen! 🤔`,
      `"${input}" ist ein wichtiges Thema! Soll ich dir mehr dazu erklären? 📚`,
      `Ah, "${input}"! Das zeigt, dass du mitdenkst! Weiter so! 🧠`,
      `Gute Frage zu "${input}"! Ich helfe dir gerne weiter! 💡`
    ];
    
    const response = responses[Math.floor(Math.random() * responses.length)];
    respondWithEmotion(response, 'helpful');
  };

  const addToChatHistory = (sender, message) => {
    setChatHistory(prev => [...prev.slice(-10), { // Keep last 10 messages
      sender,
      message,
      timestamp: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
    }]);
  };

  const handleCourseAction = (action) => {
    const actions = {
      nextSlide: () => {
        setTimeOnSlide(0);
        setStrugglingDetected(false);
        setTutorMode('guiding');
        // Simulate progress
        const newProgress = Math.min((courseData?.currentSlide || 1) * 10 + 10, 100);
        onCourseControl?.(action, { progress: newProgress });
      },
      prevSlide: () => {
        setTimeOnSlide(0);
        onCourseControl?.(action, {});
      },
      startQuiz: () => {
        setTutorMode('encouraging');
        showProactiveTip('quiz');
        onCourseControl?.(action, {});
      },
      completeSlide: () => {
        setTutorMode('celebrating');
        setCelebrationMode(true);
        setLearningStreak(prev => prev + 1);
        setTimeout(() => setCelebrationMode(false), 2000);
      }
    };

    if (actions[action]) {
      actions[action]();
    }
  };

  const getTutorModeIcon = () => {
    switch (tutorMode) {
      case 'encouraging': return <ThumbsUp className="w-6 h-6" />;
      case 'helping': return <HelpCircle className="w-6 h-6" />;
      case 'celebrating': return <Award className="w-6 h-6" />;
      case 'guiding': return <Compass className="w-6 h-6" />;
      default: return <Brain className="w-6 h-6" />;
    }
  };

  const getTutorModeColor = () => {
    switch (tutorMode) {
      case 'encouraging': return 'from-green-500 to-emerald-600';
      case 'helping': return 'from-blue-500 to-indigo-600';
      case 'celebrating': return 'from-yellow-500 to-orange-600';
      case 'guiding': return 'from-purple-500 to-blue-600';
      default: return 'from-blue-500 to-purple-600';
    }
  };

  const handleDrag = (event, info) => {
    const newPosition = {
      x: Math.max(0, Math.min(window.innerWidth - 120, info.point.x)),
      y: Math.max(0, Math.min(window.innerHeight - 120, info.point.y))
    };
    setCurrentPosition(newPosition);
    onPositionChange?.(newPosition);
  };

  return (
    <>
      {/* Main Floating Tutor */}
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
          {/* Floating Tutor Tip */}
          <AnimatePresence>
            {showTutorTip && (
              <motion.div
                className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 bg-white rounded-xl shadow-2xl border border-gray-200 p-4 max-w-xs"
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
              >
                <div className="text-sm text-gray-800">{currentTip}</div>
                <button
                  onClick={() => setShowTutorTip(false)}
                  className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
                {/* Speech bubble arrow */}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-white"></div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Avatar with Dynamic Personality */}
          <motion.div
            className={`bg-gradient-to-br ${getTutorModeColor()} rounded-full flex items-center justify-center text-white cursor-pointer relative shadow-2xl ${
              isExpanded ? 'w-16 h-16' : 'w-20 h-20'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={
              celebrationMode 
                ? { 
                    rotate: [0, 10, -10, 10, 0],
                    scale: [1, 1.2, 1, 1.2, 1]
                  }
                : isSpeaking 
                  ? { scale: [1, 1.1, 1] } 
                  : {}
            }
            transition={{ 
              duration: celebrationMode ? 0.6 : 0.5, 
              repeat: celebrationMode ? 2 : (isSpeaking ? Infinity : 0) 
            }}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {getTutorModeIcon()}
            
            {/* Engagement Ring */}
            <motion.div
              className="absolute inset-0 rounded-full border-3"
              style={{
                borderColor: userEngagement > 75 ? '#10b981' : userEngagement > 50 ? '#f59e0b' : '#ef4444',
                background: `conic-gradient(from 0deg, ${userEngagement > 75 ? '#10b981' : userEngagement > 50 ? '#f59e0b' : '#ef4444'} ${userEngagement * 3.6}deg, transparent ${userEngagement * 3.6}deg)`
              }}
            />

            {/* Activity Indicators */}
            <div className="absolute -top-2 -right-2 flex flex-col space-y-1">
              {isListening && (
                <motion.div
                  className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                >
                  <Mic className="w-2 h-2" />
                </motion.div>
              )}
              {isSpeaking && (
                <motion.div
                  className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center"
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                >
                  <Volume2 className="w-2 h-2" />
                </motion.div>
              )}
            </div>

            {/* Learning Streak Badge */}
            {learningStreak > 0 && (
              <motion.div
                className="absolute -bottom-2 -left-2 bg-yellow-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {learningStreak}
              </motion.div>
            )}

            {/* Drag Handle */}
            <motion.div
              className="absolute -bottom-1 -right-1 w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center cursor-move"
              whileHover={{ scale: 1.2 }}
              onPointerDown={(e) => dragControls.start(e)}
            >
              <Move className="w-3 h-3 text-white" />
            </motion.div>
          </motion.div>

          {/* Expanded Tutor Panel */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                className="absolute bottom-full right-0 mb-4 bg-white rounded-xl shadow-2xl border border-gray-200 w-96"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                transition={{ type: "spring", duration: 0.3 }}
              >
                {/* Tutor Header */}
                <div className={`bg-gradient-to-r ${getTutorModeColor()} text-white p-4 rounded-t-xl`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {getTutorModeIcon()}
                      <div>
                        <h3 className="font-bold">SimX Tutor</h3>
                        <p className="text-xs opacity-90">
                          {tutorMode === 'encouraging' && '🌟 Du machst das großartig!'}
                          {tutorMode === 'helping' && '🤝 Ich bin hier um zu helfen'}
                          {tutorMode === 'celebrating' && '🎉 Fantastische Leistung!'}
                          {tutorMode === 'guiding' && '🧭 Lass uns lernen'}
                        </p>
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

                {/* Quick Stats */}
                <div className="p-4 border-b border-gray-200">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="bg-green-50 p-3 rounded-lg">
                      <div className="text-lg font-bold text-green-600">{learningStreak}</div>
                      <div className="text-xs text-green-700">Tage Streak</div>
                    </div>
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <div className="text-lg font-bold text-blue-600">{userEngagement}%</div>
                      <div className="text-xs text-blue-700">Engagement</div>
                    </div>
                    <div className="bg-purple-50 p-3 rounded-lg">
                      <div className="text-lg font-bold text-purple-600">{Math.floor(timeOnSlide / 60)}m</div>
                      <div className="text-xs text-purple-700">Zeit hier</div>
                    </div>
                  </div>
                </div>

                {/* Smart Actions based on context */}
                <div className="p-4 border-b border-gray-200">
                  <h4 className="font-semibold text-gray-800 mb-3">🎯 Smart Aktionen</h4>
                  <div className="space-y-2">
                    {strugglingDetected ? (
                      <button
                        onClick={() => showProactiveTip('content')}
                        className="w-full flex items-center space-x-2 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                      >
                        <Lightbulb className="w-4 h-4" />
                        <span className="text-sm">Hilfe zu diesem Thema</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => handleCourseAction('nextSlide')}
                        className="w-full flex items-center space-x-2 px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                      >
                        <ArrowRight className="w-4 h-4" />
                        <span className="text-sm">Weiter zur nächsten Seite</span>
                      </button>
                    )}
                    
                    <button
                      onClick={() => showProactiveTip('quiz')}
                      className="w-full flex items-center space-x-2 px-3 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
                    >
                      <Target className="w-4 h-4" />
                      <span className="text-sm">Quiz starten</span>
                    </button>
                    
                    <button
                      onClick={() => respondWithEmotion("Du machst das fantastisch! Wie fühlst du dich beim Lernen? 😊", 'caring')}
                      className="w-full flex items-center space-x-2 px-3 py-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors"
                    >
                      <Heart className="w-4 h-4" />
                      <span className="text-sm">Motivation & Support</span>
                    </button>
                  </div>
                </div>

                {/* Chat History Preview */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-800">💬 Chat</h4>
                    <button
                      onClick={() => setShowFullChat(!showFullChat)}
                      className="text-sm text-blue-600 hover:text-blue-800"
                    >
                      {showFullChat ? 'Weniger' : 'Mehr'} anzeigen
                    </button>
                  </div>
                  
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {chatHistory.slice(-3).map((chat, index) => (
                      <div key={index} className={`text-sm p-2 rounded ${
                        chat.sender === 'simx' 
                          ? 'bg-blue-50 text-blue-800' 
                          : 'bg-gray-50 text-gray-800'
                      }`}>
                        <div className="font-medium">
                          {chat.sender === 'simx' ? '🤖 SimX' : '👤 Du'} 
                          <span className="text-xs opacity-70 ml-2">{chat.timestamp}</span>
                        </div>
                        <div>{chat.message}</div>
                      </div>
                    ))}
                  </div>
                  
                  {chatHistory.length === 0 && (
                    <div className="text-center text-gray-500 text-sm py-4">
                      Sag "Hallo SimX" um zu starten! 👋
                    </div>
                  )}
                </div>

                {/* Voice Control */}
                <div className="p-4 border-t border-gray-200">
                  <button
                    onClick={() => {
                      if (isListening) {
                        recognitionRef.current?.stop();
                        setIsListening(false);
                      } else {
                        recognitionRef.current?.start();
                        setIsListening(true);
                      }
                    }}
                    className={`w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all ${
                      isListening 
                        ? 'bg-red-100 text-red-700 border-2 border-red-300' 
                        : 'bg-blue-100 text-blue-700 border-2 border-blue-300 hover:bg-blue-200'
                    }`}
                  >
                    <Mic className="w-5 h-5" />
                    <span>{isListening ? 'Ich höre zu...' : 'Mit SimX sprechen'}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Celebration Confetti Effect */}
      <AnimatePresence>
        {celebrationMode && (
          <motion.div
            className="fixed inset-0 pointer-events-none z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -100, 100],
                  x: [0, Math.random() * 100 - 50],
                  rotate: [0, 360],
                  scale: [1, 1.5, 0],
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.1,
                  ease: "easeOut"
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Enhanced Course Demo Page with Intelligent Tutoring
export const CourseDemoPage = () => {
  const [simxPosition, setSimxPosition] = useState({ x: window.innerWidth - 150, y: 150 });
  const [currentSlide, setCurrentSlide] = useState(1);
  const [courseProgress, setCourseProgress] = useState(10);
  const [userActivity, setUserActivity] = useState('reading'); // reading, thinking, confused, engaged
  
  const courseData = {
    title: "KI-gestütztes Lernen mit SimX",
    totalSlides: 8,
    currentSlide: currentSlide,
    progress: courseProgress,
    difficulty: 'intermediate',
    estimatedTime: '15 min'
  };

  const slides = [
    {
      id: 1,
      title: "🎯 Willkommen zu deiner Lernreise!",
      content: "Heute lernst du, wie KI-Avatare wie ich dir beim Lernen helfen können. Ich bin SimX - dein persönlicher Tutor!",
      type: "intro",
      difficulty: "easy",
      keyPoints: ["KI-Avatare", "Personalisiertes Lernen", "Interaktive Unterstützung"]
    },
    {
      id: 2,
      title: "🤖 Was macht einen AI-Tutor besonders?",
      content: "Im Gegensatz zu statischen Kursen passe ich mich an dein Lerntempo an, erkenne wenn du Hilfe brauchst und motiviere dich kontinuierlich.",
      type: "content",
      difficulty: "easy",
      keyPoints: ["Adaptive Unterstützung", "Echtzeit-Feedback", "Personalisierte Motivation"]
    },
    {
      id: 3,
      title: "🧠 Wie funktioniert intelligente Tutoring?",
      content: "Ich analysiere deine Lernmuster, erkenne Schwierigkeiten frühzeitig und biete kontextuelle Hilfe genau dann, wenn du sie brauchst.",
      type: "content",
      difficulty: "medium",
      keyPoints: ["Mustererkennung", "Proaktive Hilfe", "Kontextuelle Unterstützung"]
    },
    {
      id: 4,
      title: "🎤 Voice Commands & Natural Interaction",
      content: "Du kannst mit mir sprechen wie mit einem echten Tutor. Probiere es aus: Sage 'Hilfe' oder 'Nächste Seite' oder teile deine Gedanken mit mir!",
      type: "interactive",
      difficulty: "medium",
      keyPoints: ["Natürliche Sprache", "Voice Commands", "Emotionale Intelligenz"]
    },
    {
      id: 5,
      title: "📊 Smart Analytics & Progress Tracking",
      content: "Ich verfolge nicht nur deinen Fortschritt, sondern auch dein Engagement und passe meine Unterstützung entsprechend an.",
      type: "content",
      difficulty: "medium",
      keyPoints: ["Lernanalytics", "Engagement Tracking", "Adaptive Anpassung"]
    },
    {
      id: 6,
      title: "🎯 Quiz: Teste dein Wissen!",
      content: "Zeit für eine kleine Wissensüberprüfung! Keine Sorge, ich bin da um dir zu helfen.",
      type: "quiz",
      difficulty: "medium",
      question: "Was ist der Hauptvorteil eines AI-Tutors gegenüber traditionellen E-Learning?",
      options: [
        "Personalisierte und adaptive Unterstützung",
        "Günstigere Kosten",
        "Schnellere Inhalte",
        "Bessere Grafiken"
      ],
      correct: 0
    },
    {
      id: 7,
      title: "🚀 Die Zukunft des Lernens",
      content: "Mit AI-Tutoren wie mir wird Lernen zu einer persönlichen, unterstützenden und motivierenden Erfahrung. Jeder kann in seinem eigenen Tempo lernen!",
      type: "content",
      difficulty: "easy",
      keyPoints: ["Personalisierung", "Zugänglichkeit", "Motivation"]
    },
    {
      id: 8,
      title: "🏆 Herzlichen Glückwunsch!",
      content: "Du hast erfolgreich gelernt, wie AI-Tutoring funktioniert! Ich bin stolz auf dich und freue mich darauf, dich bei weiteren Lernabenteuern zu begleiten!",
      type: "completion",
      difficulty: "easy",
      achievements: ["Kurs abgeschlossen", "AI-Tutoring verstanden", "Interaktiv gelernt"]
    }
  ];

  const handleCourseControl = (action, data) => {
    switch (action) {
      case 'nextSlide':
        if (currentSlide < slides.length) {
          setCurrentSlide(prev => prev + 1);
          setCourseProgress(prev => Math.min(prev + 12.5, 100));
        }
        break;
      case 'prevSlide':
        if (currentSlide > 1) {
          setCurrentSlide(prev => prev - 1);
        }
        break;
      case 'goToSlide':
        setCurrentSlide(data.slideNumber);
        setCourseProgress((data.slideNumber / slides.length) * 100);
        break;
      default:
        console.log('Course control:', action, data);
    }
  };

  const currentSlideData = slides[currentSlide - 1];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 relative">
      {/* Enhanced Course Header */}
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
                  <span>{courseData.difficulty}</span>
                  <span>•</span>
                  <span>⏱️ {courseData.estimatedTime}</span>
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

      {/* Enhanced Course Content */}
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

            {/* Key Points */}
            {currentSlideData.keyPoints && (
              <motion.div
                className="mt-8 p-6 bg-blue-50 rounded-xl"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
              >
                <h3 className="text-lg font-semibold text-blue-800 mb-4">🎯 Wichtige Punkte:</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {currentSlideData.keyPoints.map((point, index) => (
                    <div key={index} className="bg-white p-3 rounded-lg shadow-sm">
                      <span className="text-blue-700 font-medium">{point}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Interactive Elements based on slide type */}
            {currentSlideData.type === 'interactive' && (
              <motion.div
                className="mt-8 p-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-200"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
              >
                <h3 className="text-lg font-semibold text-purple-800 mb-4">🎤 Interaktive Aufgabe:</h3>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-purple-700 mb-4">
                    Probiere jetzt Voice Commands aus! Klicke auf SimX und sage:
                  </p>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-purple-100 p-3 rounded-lg">
                      <code className="text-purple-800">"Hallo SimX"</code>
                    </div>
                    <div className="bg-purple-100 p-3 rounded-lg">
                      <code className="text-purple-800">"Hilfe"</code>
                    </div>
                    <div className="bg-purple-100 p-3 rounded-lg">
                      <code className="text-purple-800">"Nächste Seite"</code>
                    </div>
                    <div className="bg-purple-100 p-3 rounded-lg">
                      <code className="text-purple-800">"Das ist super!"</code>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Quiz Interface */}
            {currentSlideData.type === 'quiz' && (
              <motion.div
                className="mt-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
              >
                <h3 className="text-lg font-semibold text-green-800 mb-4">🎯 Quiz Frage:</h3>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <p className="text-green-700 mb-6 text-lg">
                    {currentSlideData.question}
                  </p>
                  <div className="space-y-3">
                    {currentSlideData.options.map((option, index) => (
                      <motion.button
                        key={index}
                        className="block w-full p-4 bg-gray-50 border border-gray-200 rounded-lg hover:bg-green-100 hover:border-green-300 transition-all text-left"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          if (index === currentSlideData.correct) {
                            alert('🎉 Richtig! Sehr gut!');
                          } else {
                            alert('💭 Nicht ganz, aber das ist okay! SimX hilft dir dabei!');
                          }
                        }}
                      >
                        <span className="font-medium text-gray-800">
                          {String.fromCharCode(65 + index)}) {option}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Completion Celebration */}
            {currentSlideData.type === 'completion' && (
              <motion.div
                className="mt-8 p-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
              >
                <h3 className="text-lg font-semibold text-yellow-800 mb-4">🏆 Deine Erfolge:</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {currentSlideData.achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      className="bg-white p-4 rounded-lg shadow-sm border border-yellow-200"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                    >
                      <div className="text-center">
                        <Award className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                        <span className="text-yellow-800 font-medium">{achievement}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Navigation Controls */}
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
              💡 <strong>Tipp:</strong> Sprich mit SimX oder nutze die Navigation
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

      {/* Enhanced Floating SimX Tutor */}
      <FloatingSimXTutor
        position={simxPosition}
        onPositionChange={setSimxPosition}
        courseData={courseData}
        onCourseControl={handleCourseControl}
      />
    </div>
  );
};

// Main SimX Avatar Component for landing page (keeping existing but updated)
export const SimXAvatar = ({ isActive, onToggle, showAdmin, onAdminToggle }) => {
  const [showCourseDemo, setShowCourseDemo] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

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
            Dein intelligenter AI-Tutor mit fortschrittlichen Sensor-Fähigkeiten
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
              </motion.div>

              {/* Avatar Name and Status */}
              <div className="text-center mt-6">
                <h2 className="text-3xl font-bold text-white mb-2">SimX</h2>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
                  <span className="text-gray-300">Intelligenter Tutor bereit</span>
                </div>
              </div>

              {/* Quick Controls */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                <button
                  onClick={() => setShowCourseDemo(true)}
                  className="p-4 rounded-xl bg-green-500/20 border-green-400 text-green-300 border hover:bg-green-500/30 transition-all"
                >
                  <BookOpen className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-sm">Demo</div>
                </button>
                
                <button
                  onClick={() => setIsSpeaking(!isSpeaking)}
                  className="p-4 rounded-xl bg-purple-500/20 border-purple-400 text-purple-300 border hover:bg-purple-500/30 transition-all"
                >
                  <MessageCircle className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-sm">Chat</div>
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

          {/* SimX Tutor Capabilities */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Brain className="w-8 h-8 mr-3 text-blue-400" />
                Intelligenter Tutor
              </h3>
              <p className="text-gray-300 mb-4">
                SimX erkennt deine Lernmuster, bietet proaktive Hilfe und motiviert dich genau dann, wenn du es brauchst.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-black/30 p-2 rounded text-center text-xs">
                  <span className="text-blue-400">🎯 Adaptive Führung</span>
                </div>
                <div className="bg-black/30 p-2 rounded text-center text-xs">
                  <span className="text-green-400">💡 Proaktive Hilfe</span>
                </div>
                <div className="bg-black/30 p-2 rounded text-center text-xs">
                  <span className="text-purple-400">🌟 Motivation</span>
                </div>
                <div className="bg-black/30 p-2 rounded text-center text-xs">
                  <span className="text-pink-400">📊 Analytics</span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Target className="w-8 h-8 mr-3 text-green-400" />
                Floating Course Guide
              </h3>
              <p className="text-gray-300 mb-4">
                Schwebt intelligent über deinen H5P-Kursen und steuert sie per Voice Commands, Gesten und Emotionen.
              </p>
              <div className="bg-black/30 p-3 rounded-lg">
                <p className="text-sm text-gray-300 font-mono">
                  "Hilfe" • "Nächste Seite" • "Bin müde" • "Super!"
                </p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Heart className="w-8 h-8 mr-3 text-pink-400" />
                Emotionale Intelligenz
              </h3>
              <p className="text-gray-300 mb-4">
                Versteht deine Gefühle, reagiert auf Frustration und feiert deine Erfolge mit personalisierten Reaktionen.
              </p>
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-black/30 p-2 rounded text-center text-xs">
                  <span className="text-yellow-400">😊 Freude</span>
                </div>
                <div className="bg-black/30 p-2 rounded text-center text-xs">
                  <span className="text-blue-400">🤔 Verwirrung</span>
                </div>
                <div className="bg-black/30 p-2 rounded text-center text-xs">
                  <span className="text-green-400">🎉 Erfolg</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Keep existing admin and other components but add reference to SimXAdmin
export const SimXAdmin = ({ isVisible, onClose }) => {
  const [activeTab, setActiveTab] = useState('tutor-settings');

  const tabs = [
    { id: 'tutor-settings', name: 'Tutor Settings', icon: <Brain className="w-5 h-5" /> },
    { id: 'personality', name: 'Personality', icon: <Heart className="w-5 h-5" /> },
    { id: 'course-control', name: 'Course Control', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'analytics', name: 'Analytics', icon: <BarChart3 className="w-5 h-5" /> }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'tutor-settings':
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">🎯 Intelligent Tutoring</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="font-medium text-gray-700">Proaktive Hilfe</label>
                  <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex items-center justify-between">
                  <label className="font-medium text-gray-700">Struggling Detection</label>
                  <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex items-center justify-between">
                  <label className="font-medium text-gray-700">Celebration Mode</label>
                  <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <label className="font-medium text-gray-700 block mb-2">Help Trigger Time (Sekunden)</label>
                  <input
                    type="range"
                    min="30"
                    max="300"
                    defaultValue="120"
                    className="w-full"
                  />
                  <div className="text-sm text-gray-600">120 Sekunden</div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'personality':
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-semibold text-gray-800 mb-4">🤖 Tutor Persönlichkeit</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {['encouraging', 'professional', 'playful', 'empathetic'].map((personality) => (
                  <button
                    key={personality}
                    className="p-4 rounded-lg border-2 border-gray-200 hover:border-blue-300 transition-all text-left"
                  >
                    <div className="font-semibold capitalize">{personality}</div>
                    <div className="text-sm text-gray-600 mt-1">
                      {personality === 'encouraging' && '🌟 Motivierend und unterstützend'}
                      {personality === 'professional' && '💼 Sachlich und strukturiert'}
                      {personality === 'playful' && '🎮 Spielerisch und energetisch'}
                      {personality === 'empathetic' && '❤️ Einfühlsam und geduldig'}
                    </div>
                  </button>
                ))}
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
                  <h2 className="text-2xl font-bold">SimX Tutor Control Center</h2>
                  <p className="text-blue-100">Intelligente Tutoring-Funktionen verwalten</p>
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

// Keep other existing components
export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-blue-600 text-white shadow-lg relative z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <motion.div
            className="text-3xl font-bold"
            whileHover={{ scale: 1.05 }}
          >
            H5P<span className="text-pink-400">AI</span>
          </motion.div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#examples" className="hover:text-pink-300 transition-colors">Examples & downloads</a>
            <a href="#documentation" className="hover:text-pink-300 transition-colors">Documentation</a>
            <a href="#goals" className="hover:text-pink-300 transition-colors">Goals & roadmap</a>
            <a href="#forum" className="hover:text-pink-300 transition-colors">Forum</a>
          </nav>

          <button className="bg-pink-500 hover:bg-pink-600 px-4 py-2 rounded-lg font-medium transition-colors">
            Start with SimX
          </button>
        </div>
      </div>
    </header>
  );
};

export const FeaturesSection = () => {
  const features = [
    {
      icon: <Brain className="w-12 h-12" />,
      title: "Intelligenter Tutor",
      description: "SimX erkennt deine Lernmuster und bietet proaktive, personalisierte Unterstützung",
      image: "https://images.pexels.com/photos/5212697/pexels-photo-5212697.jpeg"
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Emotionale Intelligenz", 
      description: "Verstehe und reagiere auf Frustration, Verwirrung und Erfolg mit empathischen Responses",
      image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f"
    },
    {
      icon: <Target className="w-12 h-12" />,
      title: "Adaptive Führung",
      description: "Floating über H5P-Kursen mit intelligenter Navigation und kontextueller Hilfe",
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
            SimX - Der <span className="text-pink-500">intelligente Tutor</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Revolutionäres AI-Tutoring mit emotionaler Intelligenz und adaptiver Unterstützung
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
                  Jetzt testen →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="text-2xl font-bold mb-4">
            H5P<span className="text-pink-400">AI</span> with SimX
          </div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Die Zukunft des Lernens: Intelligente AI-Tutoren mit emotionaler Intelligenz, 
            proaktiver Hilfe und adaptiver Unterstützung für jeden Lernenden.
          </p>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2025 H5P AI with SimX. Revolutionary intelligent tutoring technology.</p>
        </div>
      </div>
    </footer>
  );
};