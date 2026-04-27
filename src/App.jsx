// App.js
import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [gameMode, setGameMode] = useState(null);
  const [maleName, setMaleName] = useState('');
  const [femaleName, setFemaleName] = useState('');
  const [currentTurn, setCurrentTurn] = useState('male');
  const [dice1Result, setDice1Result] = useState(null);
  const [dice2Result, setDice2Result] = useState(null);
  const [deepDiceResult, setDeepDiceResult] = useState(null);
  const [roleplayTask, setRoleplayTask] = useState('');
  const [isRolling, setIsRolling] = useState(false);
  const [timer, setTimer] = useState(60);
  const [timerActive, setTimerActive] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  // ===== GENDER-SPECIFIC SOFT CATEGORY DATA =====
  
  // Actions that MEN can perform on WOMEN
  const maleActions = [
    "Kiss", "Lick", "Touch gently", "Massage", "Bite softly", 
    "Blow on", "Tickle", "Caress", "nibble(small bites)", "Stroke",
    "Suck", "Tease", "Explore", "Admire", "fingers", "rubb", "squeeze"
  ];

  // Body parts of WOMEN that MEN can interact with
  const femaleBodyParts = [
    "Hand", "Cheek", "Neck", "Ear", "Lips", 
    "Forehead", "Shoulder", "Back", "Thigh", "Belly",
    "Breasts", "Nipples", "Inner thigh", "Lower back", "Collarbone",
    "Hips", "Waist", "Feet", "Legs", "Hair","body curves", "verticle lips"
  ];

  // Actions that WOMEN can perform on MEN
  const femaleActions = [
    "Kiss", "Lick", "Touch gently", "Massage", "Bite softly", 
    "Blow on", "Tickle",  "nibble(small bites)", "Stroke",
    "Suck", "Tease", "Explore", "Admire",
    "Grind against", "Rub", "Squeeze", "Trail fingers on"
  ];

  // Body parts of MEN that WOMEN can interact with
  const maleBodyParts = [
    "Hand", "Cheek", "Neck", "Ear", "Lips", 
    "Forehead", "Shoulder", "Back", "Thigh", "Belly",
    "Chest", "Nipples", "Lower back", "Collarbone",
    "Biceps", "Abs", "Jawline", "PP"
  ];

  // ===== DEEP CATEGORY DATA (Gender Neutral Images) =====

  // urls from https://sexpositions.club/positions/250.html from 236 to 268
  
  const deepImages = [
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/11_22_5.png", name: "soft landing", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/16_1.png", name: "fifth element", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/1_51_5.png", name: "unique styles", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/19_4.png", name: "asteroid", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/4_35_5.png", name: "Rocking chair", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/17_10.png", name: "hostage", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/18_20.png", name: "knot", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/2_31.png", name: "froggy style", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/14_8.png", name: "tight squeeze", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/4_4_4.png", name: "special breakfast", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/15_9.png", name: "Sower", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/3_72.png", name: "pioneer", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/16_14.png", name: "Sleeping beauty", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/8_23_4.png", name: "Spicy dish", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/19_10.png", name: "Zeal", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/17_16.png", name: "Backstroke", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/3_21.png", name: "Rock and Roll", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/18_47.png", name: "Giraffe", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/15_1.png", name: "mature lady", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/1_58.png", name: "legs on shoulder", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/14_1.png", name: "Japan", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/1_9.png", name: "Lady boy", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2016/04/1_75_4.png", name: "capricorn", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2016/04/1_74_4.png", name: "Libra", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2016/04/7_38_3.png", name: "Plow", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2016/04/1_72_2.png", name: "gemini", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2016/04/7_35.png", name: "wheelbarrow", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2019/06/1_72_3.png", name: "lotus", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2016/04/13_30_3.png", name: "fusion", description: "Try and have fun" },
    { url: "https://sexpositions.club/wp-content/uploads/2016/04/12_21_4.png", name: "clock", description: "Try and have fun" },
     { url: "https://sexpositions.club/wp-content/uploads/2016/04/11_36_4.png", name: "hot lunch", description: "Try and have fun" },

  ];

  // ===== ROLEPLAY CATEGORY DATA =====
  
  // Male roleplay tasks (what men do)
  const maleRoleplayTasks = [
    "You're a professional masseuse. Give her a relaxing massage and ask about her day",
    "You're a adult photographer doing a romantic photoshoot. Direct your fantasy poses and compliment her beauty",
    "You're a firefighter who just rescued her. Seduce her",
    "You're a poet. Recite or create a romantic poem just for her",
    "You're her secret admirer. Reveal how long you've been watching her from afar",
    "You're a dance instructor. Teach her a slow, intimate dance",
    "You're a policeman, and she's been 'caught' doing something naughty. Interrogate her with playful seriousness",
    "You're a doctor and she's your patient. Ask about her 'symptoms' with playful concern",
  ];

  // Female roleplay tasks (what women do)
  const femaleRoleplayTasks = [
    "You're a nurse taking care of him. Ask about his 'symptoms' with playful concern",
    "You're a famous actress and he's your biggest fan. Be flattered and playful",
    "You're a queen and he's your loyal knight. Command him romantically",
    "You're a dance performer. Give him a private, sensual performance",
    "You're a fortune teller. Read his palm and predict a romantic future",
    "You're a teacher giving him a 'private lesson' in romance",
    "You're his boss and you've called him for a 'private meeting'",
    "You're a spy seducing him for information. Be mysterious and alluring",
    "You're a Queen and He's your servant ask him to seduce you",
  ];

  useEffect(() => {
    let interval;
    if (timerActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setTimerActive(false);
      setTimer(60);
    }
    return () => clearInterval(interval);
  }, [timerActive, timer]);

  const startGame = (mode) => {
    if (!maleName || !femaleName) {
      alert('Please enter both names');
      return;
    }
    setGameMode(mode);
    setGameStarted(true);
    setCurrentTurn('male'); // Always start with male
    if (mode === 'deep') {
      setTimer(60);
      setTimerActive(true);
    }
  };

  const rollSoftDice = () => {
    if (isRolling) return;
    setIsRolling(true);
    
    // Select appropriate arrays based on whose turn it is
    const actionsArray = currentTurn === 'male' ? maleActions : femaleActions;
    const bodyPartsArray = currentTurn === 'male' ? femaleBodyParts : maleBodyParts;
    
    const rollAnimation = setInterval(() => {
      setDice1Result(actionsArray[Math.floor(Math.random() * actionsArray.length)]);
      setDice2Result(bodyPartsArray[Math.floor(Math.random() * bodyPartsArray.length)]);
    }, 100);

    setTimeout(() => {
      clearInterval(rollAnimation);
      const action = actionsArray[Math.floor(Math.random() * actionsArray.length)];
      const bodyPart = bodyPartsArray[Math.floor(Math.random() * bodyPartsArray.length)];
      setDice1Result(action);
      setDice2Result(bodyPart);
      setIsRolling(false);
      
      // Don't switch turns immediately - let them complete the task first
      // Turn will switch when they roll again
    }, 1000);
  };

  const nextTurn = () => {
    setCurrentTurn(currentTurn === 'male' ? 'female' : 'male');
    setDice1Result(null);
    setDice2Result(null);
  };

  const rollDeepDice = () => {
    if (isRolling) return;
    setIsRolling(true);
    
    const rollAnimation = setInterval(() => {
      setDeepDiceResult(deepImages[Math.floor(Math.random() * deepImages.length)]);
    }, 100);

    setTimeout(() => {
      clearInterval(rollAnimation);
      const result = deepImages[Math.floor(Math.random() * deepImages.length)];
      setDeepDiceResult(result);
      setIsRolling(false);
      setTimer(60);
      setTimerActive(true);
    }, 1000);
  };

  const getRoleplayTask = () => {
    const tasksArray = currentTurn === 'male' ? maleRoleplayTasks : femaleRoleplayTasks;
    const task = tasksArray[Math.floor(Math.random() * tasksArray.length)];
    setRoleplayTask(task);
  };

  const nextRoleplayTurn = () => {
    setCurrentTurn(currentTurn === 'male' ? 'female' : 'male');
    setRoleplayTask('');
  };

  const resetGame = () => {
    setGameMode(null);
    setGameStarted(false);
    setDice1Result(null);
    setDice2Result(null);
    setDeepDiceResult(null);
    setRoleplayTask('');
    setCurrentTurn('male');
    setTimer(60);
    setTimerActive(false);
  };

  const getTaskMessage = () => {
    if (!dice1Result || !dice2Result) return '';
    
    if (currentTurn === 'male') {
      // Male's turn - he performs action on female
      return `${maleName}, you have to ${dice1Result.toLowerCase()} ${femaleName}'s ${dice2Result.toLowerCase()}`;
    } else {
      // Female's turn - she performs action on male
      return `${femaleName}, you have to ${dice1Result.toLowerCase()} ${maleName}'s ${dice2Result.toLowerCase()}`;
    }
  };

  // Home Screen
  if (!gameStarted) {
    return (
      <div className="app">
        <div className="home-screen">
          <h1 className="game-title">💑 Couple's Fantasy Game</h1>
          <p className="game-subtitle">Spice up your relationship with fun and romance</p>
          
          <div className="name-inputs">
            <input
              type="text"
              placeholder="Male's Name"
              value={maleName}
              onChange={(e) => setMaleName(e.target.value)}
              className="name-input male-input"
            />
            <input
              type="text"
              placeholder="Female's Name"
              value={femaleName}
              onChange={(e) => setFemaleName(e.target.value)}
              className="name-input female-input"
            />
          </div>

          <div className="category-cards">
            <div className="category-card soft" onClick={() => startGame('soft')}>
              <div className="card-icon">🎲🎲</div>
              <h2>Soft Category</h2>
              <p>Gentle and romantic challenges with two dice</p>
              <span className="difficulty">Beginner Friendly</span>
            </div>

            <div className="category-card deep" onClick={() => startGame('deep')}>
              <div className="card-icon">🔥</div>
              <h2>Deep Category</h2>
              <p>Intimate challenges with visual inspiration</p>
              <span className="difficulty">Intermediate</span>
              <span className="timer-badge">⏱️ 60s</span>
            </div>

            <div className="category-card roleplay" onClick={() => startGame('roleplay')}>
              <div className="card-icon">🎭</div>
              <h2>Roleplay Category</h2>
              <p>Creative scenarios to act out together</p>
              <span className="difficulty">Creative</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Soft Category Game
  if (gameMode === 'soft') {
    return (
      <div className="app">
        <div className="game-screen soft-theme">
          <div className="game-header">
            <button className="back-btn" onClick={resetGame}>← Back</button>
            <h2>Soft & Romantic</h2>
            <div className="turn-indicator">
              <span className={`turn-badge ${currentTurn === 'male' ? 'active' : ''}`}>
                {maleName}'s Turn
              </span>
              <span className={`turn-badge ${currentTurn === 'female' ? 'active' : ''}`}>
                {femaleName}'s Turn
              </span>
            </div>
          </div>

          <div className="dice-container">
            <div className={`dice action-dice ${isRolling ? 'rolling' : ''}`}>
              <div className="dice-face">
                {dice1Result || '?'}
              </div>
              <span className="dice-label">
                {currentTurn === 'male' ? 'Action (You do)' : 'Action (You do)'}
              </span>
            </div>
            
            <div className={`dice body-dice ${isRolling ? 'rolling' : ''}`}>
              <div className="dice-face">
                {dice2Result || '?'}
              </div>
              <span className="dice-label">
                {currentTurn === 'male' ? `On ${femaleName}` : `On ${maleName}`}
              </span>
            </div>
          </div>

          {dice1Result && dice2Result && (
            <div className="task-message animate__animated animate__fadeIn">
              <div className="task-content">
                <span className="task-emoji">💝</span>
                {getTaskMessage()}
              </div>
              <button className="complete-btn" onClick={nextTurn}>
                ✓ Task Completed - Next Turn
              </button>
            </div>
          )}

          {!dice1Result && !dice2Result && (
            <button 
              className="roll-btn" 
              onClick={rollSoftDice}
              disabled={isRolling}
            >
              {isRolling ? 'Rolling...' : `🎲 ${currentTurn === 'male' ? maleName : femaleName}, Roll Your Dice`}
            </button>
          )}
        </div>
      </div>
    );
  }

  // Deep Category Game
  if (gameMode === 'deep') {
    return (
      <div className="app">
        <div className="game-screen deep-theme">
          <div className="game-header">
            <button className="back-btn" onClick={resetGame}>← Back</button>
            <h2>Deep & Intimate</h2>
            <div className={`timer ${timer <= 10 ? 'warning' : ''}`}>
              ⏱️ {timer}s
            </div>
          </div>

          <div className="deep-dice-container">
            <div className={`deep-dice ${isRolling ? 'rolling' : ''}`}>
              {deepDiceResult ? (
                <img src={deepDiceResult.url} alt={deepDiceResult.name} className="deep-image" />
              ) : (
                <div className="dice-placeholder">
                  <span>🎲</span>
                  <p>Roll for inspiration</p>
                </div>
              )}
            </div>
            {deepDiceResult && (
              <div className="deep-task-info">
                <p className="image-name">{deepDiceResult.name}</p>
                <p className="image-description">{deepDiceResult.description}</p>
              </div>
            )}
          </div>

          <button 
            className="roll-btn deep-btn" 
            onClick={rollDeepDice}
            disabled={isRolling}
          >
            {isRolling ? 'Rolling...' : '🔥 Roll for Challenge'}
          </button>

          {timer === 0 && (
            <div className="timeout-message">
              Time's up! Roll again for a new challenge
            </div>
          )}
        </div>
      </div>
    );
  }

  // Roleplay Category Game
  if (gameMode === 'roleplay') {
    return (
      <div className="app">
        <div className="game-screen roleplay-theme">
          <div className="game-header">
            <button className="back-btn" onClick={resetGame}>← Back</button>
            <h2>Roleplay Adventure</h2>
            <div className="turn-indicator">
              <span className={`turn-badge ${currentTurn === 'male' ? 'active' : ''}`}>
                {maleName}'s Turn
              </span>
              <span className={`turn-badge ${currentTurn === 'female' ? 'active' : ''}`}>
                {femaleName}'s Turn
              </span>
            </div>
          </div>

          <div className="roleplay-container">
            <div className="roleplay-card">
              <div className="roleplay-icon">🎭</div>
              {roleplayTask ? (
                <div className="roleplay-task animate__animated animate__fadeIn">
                  <h3>
                    {currentTurn === 'male' ? maleName : femaleName}, Your Mission:
                  </h3>
                  <p>{roleplayTask}</p>
                  <p className="task-note">Have fun and be creative!</p>
                  <button className="complete-roleplay-btn" onClick={nextRoleplayTurn}>
                    Scene Complete - Next Turn
                  </button>
                </div>
              ) : (
                <div className="roleplay-placeholder">
                  <p>Click the button to reveal your roleplay scenario</p>
                </div>
              )}
            </div>
          </div>

          {!roleplayTask && (
            <button 
              className="roll-btn roleplay-btn" 
              onClick={getRoleplayTask}
            >
              {`🎪 Reveal ${currentTurn === 'male' ? maleName : femaleName}'s Role`}
            </button>
          )}
        </div>
      </div>
    );
  }

  return null;
};

export default App;
