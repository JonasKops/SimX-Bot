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
  X
} from 'lucide-react';

// AI Avatar Component with all sensor integrations
export const AIAvatar = ({ isActive, onToggle }) => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [motionData, setMotionData] = useState({ x: 0, y: 0, z: 0 });
  const [recognizedSpeech, setRecognizedSpeech] = useState('');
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
        
        // AI Response simulation
        if (event.results[event.results.length - 1].isFinal) {
          handleAIResponse(transcript);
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

  const handleAIResponse = (text) => {
    const responses = [
      "I understand you're interested in this course. Let me help you explore it!",
      "Great question! Based on your gesture, I can see you want to learn more.",
      "Your device motion suggests you're engaged. Let's dive deeper into this topic!",
      "I'm analyzing your learning pattern. This content seems perfect for you!",
      "Voice command received! Navigating to the requested section."
    ];
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    if ('speechSynthesis' in window) {
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(randomResponse);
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
    <motion.div
      className="fixed bottom-6 right-6 z-50"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", duration: 0.5 }}
    >
      <div className="bg-white rounded-full shadow-xl p-4 border-4 border-blue-500 relative">
        {/* AI Avatar Face */}
        <motion.div
          className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl cursor-pointer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          animate={isSpeaking ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 0.5, repeat: isSpeaking ? Infinity : 0 }}
          onClick={onToggle}
        >
          <Brain className={`w-8 h-8 ${isSpeaking ? 'animate-pulse' : ''}`} />
        </motion.div>

        {/* Sensor Indicators */}
        <div className="absolute -top-2 -right-2 flex space-x-1">
          {isListening && (
            <motion.div
              className="w-4 h-4 bg-red-500 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            />
          )}
          {cameraActive && (
            <motion.div
              className="w-4 h-4 bg-green-500 rounded-full"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          )}
        </div>

        {/* Control Panel */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              className="absolute bottom-full right-0 mb-4 bg-white rounded-lg shadow-xl p-4 w-64"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <h3 className="text-lg font-bold text-gray-800 mb-4">AI Learning Assistant</h3>
              
              {/* Voice Controls */}
              <div className="mb-4">
                <button
                  onClick={toggleVoice}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg w-full ${
                    isListening ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                  }`}
                >
                  <Mic className="w-4 h-4" />
                  <span>{isListening ? 'Stop Listening' : 'Start Voice'}</span>
                </button>
                {recognizedSpeech && (
                  <p className="text-sm text-gray-600 mt-2 p-2 bg-gray-100 rounded">
                    "{recognizedSpeech}"
                  </p>
                )}
              </div>

              {/* Camera Controls */}
              <div className="mb-4">
                <button
                  onClick={toggleCamera}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg w-full ${
                    cameraActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  <Camera className="w-4 h-4" />
                  <span>{cameraActive ? 'Stop Camera' : 'Start Camera'}</span>
                </button>
                {cameraActive && (
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    className="w-full h-24 bg-black rounded mt-2"
                  />
                )}
              </div>

              {/* Motion Sensor Data */}
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-700 mb-2">Device Motion</h4>
                <div className="text-xs text-gray-600 space-y-1">
                  <div>X: {motionData.x.toFixed(2)}</div>
                  <div>Y: {motionData.y.toFixed(2)}</div>
                  <div>Z: {motionData.z.toFixed(2)}</div>
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center space-x-2 text-sm">
                <div className={`w-2 h-2 rounded-full ${isSpeaking ? 'bg-green-500' : 'bg-gray-300'}`} />
                <span className="text-gray-600">
                  {isSpeaking ? 'AI Speaking...' : 'Ready to help'}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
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

// Hero Section
export const HeroSection = () => {
  return (
    <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              CREATE, SHARE AND
              <br />
              <span className="text-pink-400">REUSE INTERACTIVE</span>
              <br />
              HTML5 CONTENT WITH
              <br />
              <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                AI AVATARS
              </span>
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Experience the future of learning with AI-powered avatars that can see, hear, 
              and interact through all your device sensors.
            </p>
            <motion.button
              className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center space-x-2 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Try this</span>
              <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
            </motion.button>
          </motion.div>
          
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6">
              <img
                src="https://images.unsplash.com/photo-1668707490307-3d95fb1d2c14"
                alt="AI Avatar Teacher"
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <div className="flex justify-between items-center text-sm">
                <span>AI Avatar Status:</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Active & Learning</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Interactive Demo Section
export const InteractiveDemo = () => {
  const [cardStates, setCardStates] = useState(Array(6).fill(false));
  const [gameStarted, setGameStarted] = useState(false);
  const [timeSpent, setTimeSpent] = useState('00:00:00');
  const [cardTurns, setCardTurns] = useState(0);

  useEffect(() => {
    let interval;
    if (gameStarted) {
      const startTime = Date.now();
      interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const seconds = Math.floor(elapsed / 1000) % 60;
        const minutes = Math.floor(elapsed / 60000) % 60;
        const hours = Math.floor(elapsed / 3600000);
        setTimeSpent(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameStarted]);

  const handleCardClick = (index) => {
    if (!gameStarted) setGameStarted(true);
    const newStates = [...cardStates];
    newStates[index] = !newStates[index];
    setCardStates(newStates);
    setCardTurns(prev => prev + 1);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Interactive Memory Game</h3>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                {cardStates.map((isFlipped, index) => (
                  <motion.div
                    key={index}
                    className={`aspect-square rounded-lg border-2 border-blue-200 cursor-pointer flex items-center justify-center text-2xl font-bold ${
                      isFlipped ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-300'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleCardClick(index)}
                  >
                    {isFlipped ? '✓' : '?'}
                  </motion.div>
                ))}
              </div>
              
              <div className="flex justify-between text-sm text-gray-600 mb-4">
                <div>Time spent: <span className="font-mono">{timeSpent}</span></div>
                <div>Card turns: <span className="font-bold">{cardTurns}</span></div>
              </div>
              
              <button className="w-full bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg transition-colors">
                Reset Game
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              Interactive Learning
              <span className="text-pink-500"> Powered by AI</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Our AI avatar monitors your interactions, learns from your behavior, 
              and adapts the learning experience in real-time using advanced sensor data.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Eye className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Visual Recognition</h3>
                  <p className="text-gray-600">AI tracks your eye movements and facial expressions to understand engagement levels.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-pink-100 p-3 rounded-lg">
                  <Hand className="w-6 h-6 text-pink-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Gesture Control</h3>
                  <p className="text-gray-600">Use natural hand gestures to navigate through content and interact with elements.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Smartphone className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Motion Sensing</h3>
                  <p className="text-gray-600">Device accelerometer and gyroscope data enhance interactive experiences.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Features Section
export const FeaturesSection = () => {
  const features = [
    {
      icon: <BookOpen className="w-12 h-12" />,
      title: "Create",
      subtitle: "AI-Enhanced HTML5 Content",
      description: "Build interactive courses with AI guidance that adapts to learner behavior and provides real-time feedback.",
      image: "https://images.pexels.com/photos/5212697/pexels-photo-5212697.jpeg"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Share",
      subtitle: "Content Seamlessly Across Any Platform",
      description: "Deploy your AI-powered content across multiple platforms with automatic optimization for different devices.",
      image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f"
    },
    {
      icon: <Settings className="w-12 h-12" />,
      title: "Reuse and modify",
      subtitle: "Content in Your Browser at Any Time",
      description: "Edit and customize your interactive content with AI assistance that suggests improvements and optimizations.",
      image: "https://images.pexels.com/photos/9017747/pexels-photo-9017747.jpeg"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="text-blue-600 mb-4">
                  {feature.icon}
                </div>
                <h2 className="text-4xl font-bold text-gray-800 mb-2">
                  {feature.title}
                </h2>
                <h3 className="text-xl font-semibold text-pink-500 mb-6">
                  {feature.subtitle}
                </h3>
                <p className="text-lg text-gray-600 mb-8">
                  {feature.description}
                </p>
                <motion.button
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More
                </motion.button>
              </div>
              
              <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <motion.div
                  className="relative rounded-xl overflow-hidden shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Content Types Section
export const ContentTypesSection = () => {
  const featuredTypes = [
    {
      icon: <Video className="w-16 h-16 text-blue-600" />,
      title: "Interactive Video",
      description: "Create videos enriched with AI interactions",
      image: "https://images.pexels.com/photos/4491461/pexels-photo-4491461.jpeg",
      color: "blue"
    },
    {
      icon: <BookOpen className="w-16 h-16 text-pink-600" />,
      title: "Course Presentation",
      description: "Create presentations with interactive AI-guided slides",
      image: "https://images.pexels.com/photos/9159639/pexels-photo-9159639.jpeg",
      color: "pink"
    },
    {
      icon: <Zap className="w-16 h-16 text-purple-600" />,
      title: "Branching Scenario",
      description: "Create dilemmas and self-paced learning with AI guidance",
      image: "https://images.unsplash.com/photo-1674027444485-cec3da58eef4",
      color: "purple"
    }
  ];

  const contentTypes = [
    { name: "Accordion", icon: "📋" },
    { name: "Agamotto", icon: "🎯" },
    { name: "Audio Recorder", icon: "🎙️" },
    { name: "Chart", icon: "📊" },
    { name: "Collage", icon: "🖼️" },
    { name: "Column", icon: "📄" },
    { name: "Course Presentation", icon: "📑" },
    { name: "Dictation", icon: "✍️" },
    { name: "Dialog Cards", icon: "💬" },
    { name: "Drag and Drop", icon: "👆" },
    { name: "Drag the Words", icon: "📝" },
    { name: "Fill in the Blanks", icon: "⚫" },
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
            AI-Enhanced Content Types
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            H5P makes it easy to create interactive content by providing a range of AI-powered content types 
            for various needs. Preview and explore these enhanced content types below.
          </p>
        </motion.div>

        {/* Featured Content Types */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {featuredTypes.map((type, index) => (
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
                  src={type.image}
                  alt={type.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  {type.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className={`text-xl font-bold text-${type.color}-600 mb-2`}>
                  {type.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {type.description}
                </p>
                <button className={`text-${type.color}-600 font-semibold hover:text-${type.color}-800 transition-colors`}>
                  Try it now →
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* All Content Types Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">All Content Types</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {contentTypes.map((type, index) => (
              <motion.div
                key={index}
                className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="text-3xl mb-2 text-center">{type.icon}</div>
                <div className="text-sm font-semibold text-gray-800 text-center">
                  {type.name}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// AI Capabilities Section
export const AICapabilitiesSection = () => {
  const capabilities = [
    {
      icon: <Camera className="w-8 h-8" />,
      title: "Computer Vision",
      description: "AI analyzes facial expressions, eye tracking, and gesture recognition",
      image: "https://images.pexels.com/photos/20169858/pexels-photo-20169858.jpeg",
      features: ["Face Detection", "Eye Tracking", "Gesture Recognition", "Emotion Analysis"]
    },
    {
      icon: <Mic className="w-8 h-8" />,
      title: "Voice Intelligence",
      description: "Natural language processing with speech recognition and synthesis",
      image: "https://images.pexels.com/photos/8638300/pexels-photo-8638300.jpeg",
      features: ["Speech Recognition", "Voice Commands", "AI Responses", "Language Processing"]
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Sensor Integration",
      description: "Full access to iPhone sensors for immersive learning experiences",
      image: "https://images.pexels.com/photos/12794494/pexels-photo-12794494.jpeg",
      features: ["Accelerometer", "Gyroscope", "Magnetometer", "Touch Sensors"]
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Neural Networks",
      description: "Advanced AI models that adapt to individual learning patterns",
      image: "https://images.unsplash.com/photo-1644088379091-d574269d422f",
      features: ["Pattern Recognition", "Adaptive Learning", "Personalization", "Predictive Analytics"]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-4">
            Advanced AI Capabilities
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Experience next-generation learning with AI avatars that utilize all available 
            iPhone sensors and advanced machine learning algorithms.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 hover:bg-opacity-20 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-gradient-to-br from-pink-500 to-purple-600 p-3 rounded-lg">
                  {capability.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{capability.title}</h3>
                  <p className="text-gray-300">{capability.description}</p>
                </div>
              </div>
              
              <div className="relative mb-6 rounded-lg overflow-hidden">
                <img
                  src={capability.image}
                  alt={capability.title}
                  className="w-full h-32 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/30 to-pink-600/30"></div>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                {capability.features.map((feature, featureIndex) => (
                  <div
                    key={featureIndex}
                    className="bg-white bg-opacity-10 px-3 py-2 rounded-lg text-sm text-center"
                  >
                    {feature}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105">
            Start Learning with AI
          </button>
        </motion.div>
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
              The future of interactive learning with AI-powered avatars and advanced sensor integration.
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
            <h3 className="font-semibold mb-4">Products</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">AI Content Creator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Interactive Videos</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Smart Quizzes</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Avatar Builder</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tutorials</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Community Forum</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2025 H5P AI. All rights reserved. Powered by advanced AI and sensor technology.</p>
        </div>
      </div>
    </footer>
  );
};