import React, { useState } from 'react';
import { cases } from '../data/cases';
import { Detective } from '../game/detective';
import MainMenu from './components/MainMenu';
import GameScreen from './components/GameScreen';
import Tutorial from './components/Tutorial';

function App() {
  const [gameState, setGameState] = useState('menu'); // menu, game, tutorial
  const [detective] = useState(() => new Detective());
  const [currentCase, setCurrentCase] = useState(null);

  const startCase = (caseId) => {
    const selectedCase = cases.find(c => c.id === caseId);
    detective.startCase(selectedCase);
    setCurrentCase(selectedCase);
    setGameState('game');
  };

  const showTutorial = () => {
    setGameState('tutorial');
  };

  const returnToMenu = () => {
    setGameState('menu');
    setCurrentCase(null);
  };

  return (
    <div className="min-h-screen victorian-bg">
      <div className="min-h-screen bg-black/50 p-4">
        {gameState === 'menu' && (
          <MainMenu onStartCase={startCase} onShowTutorial={showTutorial} />
        )}
        {gameState === 'game' && currentCase && (
          <GameScreen 
            detective={detective} 
            currentCase={currentCase}
            onReturn={returnToMenu}
          />
        )}
        {gameState === 'tutorial' && (
          <Tutorial onReturn={returnToMenu} />
        )}
      </div>
    </div>
  );
}

export default App;