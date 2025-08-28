import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Eye, EyeOff, Clock, LogOut, AlertCircle, Book, Code, Filter } from 'lucide-react';

const App = () => {
  const CONFIG = {
    password: 'zicops123',
    sessionDurationMinutes: 10,
    animationDuration: 2000,
  };

  const [userPassword, setUserPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [remainingTimeMs, setRemainingTimeMs] = useState(CONFIG.sessionDurationMinutes * 60 * 1000);
  const [isLoginAnimationActive, setIsLoginAnimationActive] = useState(false);
  const [isSessionExpired, setIsSessionExpired] = useState(false);

  
  const technologies = useMemo(() => [
    { name: 'React JS', color: 'bg-blue-600', emoji: '⚛️', category: 'Frontend' },
    { name: 'C++', color: 'bg-blue-800', emoji: '🔷', category: 'Programming' },
    { name: 'Angular', color: 'bg-red-600', emoji: '🅰️', category: 'Frontend' },
    { name: 'Tailwind CSS', color: 'bg-cyan-600', emoji: '🎨', category: 'Styling' },
    { name: 'GraphQL', color: 'bg-pink-600', emoji: '🔗', category: 'API' },
    { name: 'Node.js', color: 'bg-green-600', emoji: '🟢', category: 'Backend' },
    { name: 'TensorFlow', color: 'bg-orange-600', emoji: '🧠', category: 'AI/ML' },
    { name: 'HTML5', color: 'bg-orange-500', emoji: '🌐', category: 'Markup' },
    { name: 'Python', color: 'bg-yellow-600', emoji: '🐍', category: 'Programming' },
    { name: 'PHP', color: 'bg-purple-600', emoji: '🐘', category: 'Backend' }
  ], []);
  const handleSessionExpiry = useCallback(() => {
    setIsLoggedIn(false);
    setIsSessionExpired(true);
    setErrorMessage('Your session has expired. Please refresh to start a new session.');
  }, []);
  useEffect(() => {
    let sessionTimer;
    
    if (isLoggedIn && remainingTimeMs > 0) {
      sessionTimer = setInterval(() => {
        setRemainingTimeMs(previousTime => {
          if (previousTime <= 1000) {
            handleSessionExpiry();
            return 0;
          }
          return previousTime - 1000;
        });
      }, 1000);
    }
    
    return () => {
      if (sessionTimer) {
        clearInterval(sessionTimer);
      }
    };
  }, [isLoggedIn, remainingTimeMs,handleSessionExpiry]);

  const formatTimeDisplay = useCallback((milliseconds) => {
    const minutes = Math.floor(milliseconds / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }, []);

  

  const clearError = useCallback(() => {
    setErrorMessage('');
  }, []);

  const attemptLogin = async (event) => {
    event.preventDefault();
    clearError();
    
    if (!userPassword.trim()) {
      setErrorMessage('Please enter your password to continue.');
      return;
    }

    if (isSessionExpired) {
      setErrorMessage('Your session has expired. Please refresh the page to start over.');
      return;
    }

    if (userPassword === CONFIG.password) {
      setIsLoginAnimationActive(true);
      
      setTimeout(() => {
        setIsLoggedIn(true);
        setIsLoginAnimationActive(false);
        setUserPassword('');
        clearError();
      }, CONFIG.animationDuration);
    } else {
      setErrorMessage('Incorrect password. Please check and try again.');
    }
  };

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
    setUserPassword('');
    clearError();
  }, [clearError]);

  const togglePasswordVisibility = useCallback(() => {
    setIsPasswordVisible(prev => !prev);
  }, []);

  const LoginScreen = () => (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="relative">
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%" className="absolute inset-0">
            <defs>
              <pattern id="circuit-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <path 
                  d="M20 0v20M0 20h20M20 20h20M20 20v20" 
                  stroke="#0fd9d9" 
                  strokeWidth="0.5" 
                  fill="none" 
                  opacity="0.3"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#circuit-pattern)" />
          </svg>
        </div>

        <div className="relative z-10 w-96 h-96">
          <div className={`absolute inset-0 border-4 border-cyan-400 rounded-full transition-all duration-2000 ${
            isLoginAnimationActive ? 'scale-110 opacity-0' : 'scale-100 opacity-100'
          }`}>
            <div className={`absolute inset-0 overflow-hidden rounded-full transition-transform duration-2000 ${
              isLoginAnimationActive ? '-translate-x-full' : 'translate-x-0'
            }`}>
              <div className="w-1/2 h-full bg-gray-800 border-r-2 border-cyan-400"></div>
            </div>
            <div className={`absolute inset-0 overflow-hidden rounded-full transition-transform duration-2000 ${
              isLoginAnimationActive ? 'translate-x-full' : 'translate-x-0'
            }`}>
              <div className="w-1/2 h-full bg-gray-800 ml-auto"></div>
            </div>
          </div>

          <div className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500 ${
            isLoginAnimationActive ? 'opacity-0' : 'opacity-100'
          }`}>
            <div className="mb-6">
              <div className="w-16 h-16 border-2 border-cyan-400 rounded-full flex items-center justify-center">
                <Code className="w-8 h-8 text-cyan-400" />
              </div>
            </div>

            <h1 className="text-cyan-400 text-xl mb-2 font-mono font-semibold">Zicops Learning Lab</h1>
            <p className="text-cyan-300 text-sm mb-6 font-mono">Enter your credentials to access the lab</p>
            
            <form 
  onSubmit={(e) => { 
    e.preventDefault(); 
    attemptLogin(e); 
  }}
  className="w-64 space-y-4"
>
  <div className="relative">
    <input
      type={isPasswordVisible ? 'text' : 'password'}
      value={userPassword}
      onChange={(e) => setUserPassword(e.target.value)}
      className="w-full px-4 py-3 bg-gray-800 border border-cyan-400 rounded-lg text-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent font-mono placeholder-gray-500"
      placeholder="Enter password"
      disabled={isLoginAnimationActive}
    />
    <button
      type="button"
      onClick={togglePasswordVisibility}
      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-cyan-400 hover:text-cyan-300 transition-colors"
      aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
    >
      {isPasswordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
  </div>
  
  <button
    type="submit"
    disabled={isLoginAnimationActive || isSessionExpired}
    className={`w-full py-3 rounded-lg font-mono font-semibold transition-all duration-200 ${
      isLoginAnimationActive || isSessionExpired
        ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
        : 'bg-cyan-400 text-gray-900 hover:bg-cyan-300 hover:shadow-lg transform hover:scale-105'
    }`}
  >
    {isLoginAnimationActive ? 'Authenticating...' : isSessionExpired ? 'Session Expired' : 'Access Lab'}
  </button>
</form>


            {errorMessage && (
              <div className="mt-4 flex items-start text-red-400 text-sm bg-red-900/20 p-3 rounded-lg border border-red-400/30">
                <AlertCircle size={16} className="mr-2 mt-0.5 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {!isSessionExpired && (
              <div className="mt-6 flex items-center text-cyan-400 text-sm font-mono bg-gray-800/50 px-4 py-2 rounded-lg">
                <Clock size={16} className="mr-2" />
                Session time: {formatTimeDisplay(remainingTimeMs)}
              </div>
            )}
          </div>
        </div>

        <div className="absolute left-0 top-0 h-full w-32 bg-gray-800 -translate-x-full border-r border-cyan-400 flex items-center justify-center">
          <div className="text-cyan-400 font-mono text-sm transform -rotate-90 flex items-center">
            <Book size={16} className="mr-2" />
            LEARNING LAB
          </div>
        </div>
        
        <div className="absolute right-0 top-0 h-full w-32 bg-gray-800 translate-x-full border-l border-cyan-400 flex flex-col items-center justify-center space-y-4">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="w-12 h-8 bg-cyan-400 rounded opacity-80"></div>
          ))}
        </div>
      </div>
    </div>
  );

  const LabInterface = () => (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="w-full max-w-7xl mx-auto">
        <header className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-cyan-400 font-mono mb-2">Zicops Learning Lab</h1>
              <p className="text-gray-400">Choose a technology to start your hands-on learning experience</p>
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center text-cyan-400 font-mono bg-gray-800 px-4 py-2 rounded-lg">
                <Clock size={20} className="mr-2" />
                <span className="font-semibold">{formatTimeDisplay(remainingTimeMs)}</span>
                <span className="text-gray-400 ml-1">remaining</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-mono font-semibold transition-all duration-200 hover:shadow-lg transform hover:scale-105"
              >
                <LogOut size={18} className="mr-2" />
                Exit Lab
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Filter size={20} className="text-cyan-400" />
            <select className="bg-gray-800 border border-cyan-400 text-cyan-400 px-4 py-2 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-cyan-400">
              <option value="">All Categories</option>
              <option value="programming">Programming Languages</option>
              <option value="frontend">Frontend Technologies</option>
              <option value="backend">Backend Technologies</option>
              <option value="ai-ml">AI & Machine Learning</option>
            </select>
          </div>
        </header>

        <main>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {technologies.map((technology, index) => (
              <TechnologyCard 
                key={`${technology.name}-${index}`} 
                technology={technology} 
              />
            ))}
          </div>
        </main>

        <footer className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex justify-between items-center text-gray-400">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-mono">Navigation:</span>
              <div className="flex space-x-2">
                {['↑', '←', '↓', '→'].map((arrow, index) => (
                  <button 
                    key={index}
                    className="w-8 h-8 border border-cyan-400/50 text-cyan-400/70 rounded hover:bg-cyan-400 hover:text-gray-900 transition-all duration-200 text-sm"
                    aria-label={`Navigate ${['up', 'left', 'down', 'right'][index]}`}
                  >
                    {arrow}
                  </button>
                ))}
              </div>
            </div>
            <div className="text-sm font-mono text-gray-500">
              Select a technology to begin your lab session
            </div>
          </div>
        </footer>
      </div>
    </div>
  );

  const TechnologyCard = ({ technology }) => (
    <button
      className={`${technology.color} rounded-xl p-6 flex flex-col items-center justify-center text-white font-mono hover:scale-105 transform transition-all duration-200 hover:shadow-xl hover:shadow-cyan-400/20 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-gray-900`}
      onClick={() => {
        console.log(`Starting ${technology.name} lab...`);
      }}
      aria-label={`Start ${technology.name} lab session`}
    >
      <div className="text-3xl mb-3" role="img" aria-label={technology.name}>
        {technology.emoji}
      </div>
      <div className="text-sm font-semibold text-center mb-1">{technology.name}</div>
      <div className="text-xs opacity-80">{technology.category}</div>
    </button>
  );

  return isLoggedIn ? <LabInterface /> : <LoginScreen />;
};

export default App;