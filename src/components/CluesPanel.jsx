import React, { useState } from 'react';

export default function CluesPanel({ detective, currentCase }) {
  const [selectedClue, setSelectedClue] = useState(null);
  const [lastAction, setLastAction] = useState(null);

  const handleOptionClick = (clue, option) => {
    detective.addClue(clue.id, option.leads);
    detective.addToNotebook(option.result);
    setLastAction({
      type: 'clue',
      text: option.result,
      timestamp: new Date().toLocaleTimeString()
    });
    setSelectedClue(null);
  };

  return (
    <div>
      <h2 className="text-2xl mb-4">Available Clues</h2>
      
      {lastAction && (
        <div className="mb-4 p-4 bg-amber-50 border border-amber-200 rounded-lg animate-fade-in">
          <p className="text-amber-800">
            <span className="text-sm text-amber-600">{lastAction.timestamp}</span>
            <br />
            {lastAction.text}
          </p>
        </div>
      )}

      <div className="space-y-4">
        {currentCase.clues.map(clue => (
          <div key={clue.id} className="border p-4 rounded-lg">
            <h3 className="text-xl mb-2">{clue.description}</h3>
            {selectedClue === clue.id ? (
              <div className="space-y-2">
                {clue.options.map(option => (
                  <button
                    key={option.text}
                    onClick={() => handleOptionClick(clue, option)}
                    className="btn btn-secondary w-full text-left hover:bg-amber-700 transition-colors"
                  >
                    {option.text}
                  </button>
                ))}
                <button
                  onClick={() => setSelectedClue(null)}
                  className="btn btn-secondary w-full"
                >
                  Back
                </button>
              </div>
            ) : (
              <button
                onClick={() => setSelectedClue(clue.id)}
                className="btn btn-primary"
              >
                Examine
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}