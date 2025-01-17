import React, { useState } from 'react';
import { FaArrowLeft, FaBook, FaMagnifyingGlass, FaMapLocationDot, FaUserGroup } from 'react-icons/fa6';
import Notebook from './Notebook';
import CluesPanel from './CluesPanel';
import LocationsPanel from './LocationsPanel';
import SuspectsPanel from './SuspectsPanel';
import SolveCase from './SolveCase';

export default function GameScreen({ detective, currentCase, onReturn }) {
  const [activePanel, setActivePanel] = useState('clues');
  const [showNotebook, setShowNotebook] = useState(false);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <button onClick={onReturn} className="btn btn-secondary flex items-center gap-2">
          <FaArrowLeft />
          Return to Menu
        </button>
        <h1 className="text-3xl text-amber-500">{currentCase.title}</h1>
        <button onClick={() => setShowNotebook(true)} className="btn btn-secondary flex items-center gap-2">
          <FaBook />
          Notebook
        </button>
      </div>

      <div className="card">
        <div className="flex gap-4 mb-6">
          <button 
            className={`btn ${activePanel === 'clues' ? 'btn-primary' : 'btn-secondary'} flex items-center gap-2`}
            onClick={() => setActivePanel('clues')}
          >
            <FaMagnifyingGlass />
            Examine Clues
          </button>
          <button 
            className={`btn ${activePanel === 'locations' ? 'btn-primary' : 'btn-secondary'} flex items-center gap-2`}
            onClick={() => setActivePanel('locations')}
          >
            <FaMapLocationDot />
            Visit Locations
          </button>
          <button 
            className={`btn ${activePanel === 'suspects' ? 'btn-primary' : 'btn-secondary'} flex items-center gap-2`}
            onClick={() => setActivePanel('suspects')}
          >
            <FaUserGroup />
            Interview Suspects
          </button>
          <button 
            className={`btn ${activePanel === 'solve' ? 'btn-primary' : 'btn-secondary'} flex items-center gap-2 ml-auto`}
            onClick={() => setActivePanel('solve')}
          >
            Solve Case
          </button>
        </div>

        {activePanel === 'clues' && (
          <CluesPanel detective={detective} currentCase={currentCase} />
        )}
        {activePanel === 'locations' && (
          <LocationsPanel detective={detective} currentCase={currentCase} />
        )}
        {activePanel === 'suspects' && (
          <SuspectsPanel detective={detective} currentCase={currentCase} />
        )}
        {activePanel === 'solve' && (
          <SolveCase detective={detective} currentCase={currentCase} onReturn={onReturn} />
        )}
      </div>

      {showNotebook && (
        <Notebook 
          detective={detective} 
          onClose={() => setShowNotebook(false)} 
        />
      )}
    </div>
  );
}