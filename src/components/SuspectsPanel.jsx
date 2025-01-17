import React, { useState } from 'react';

export default function SuspectsPanel({ detective, currentCase }) {
  const [selectedSuspect, setSelectedSuspect] = useState(null);
  const [lastAction, setLastAction] = useState(null);
  const availableSuspects = detective.getAvailableSuspects();

  const handleOptionClick = (suspect, option) => {
    detective.interviewSuspect(suspect.id, option.leads);
    detective.addToNotebook(option.result);
    setLastAction({
      type: 'suspect',
      text: option.result,
      timestamp: new Date().toLocaleTimeString()
    });
  };

  if (availableSuspects.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-xl text-stone-600">No new suspects available to interview.</p>
        <p className="text-stone-500">Continue investigating to find more suspects.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl mb-4">Available Suspects</h2>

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
        {availableSuspects.map(suspect => (
          <div key={suspect.id} className="border p-4 rounded-lg">
            <h3 className="text-xl font-bold">{suspect.name}</h3>
            <p className="text-stone-600 mb-4">{suspect.description}</p>
            {selectedSuspect === suspect.id ? (
              <div className="space-y-2">
                {suspect.options.map(option => (
                  <button
                    key={option.text}
                    onClick={() => handleOptionClick(suspect, option)}
                    className="btn btn-secondary w-full text-left hover:bg-amber-700 transition-colors"
                  >
                    {option.text}
                  </button>
                ))}
                <button
                  onClick={() => setSelectedSuspect(null)}
                  className="btn btn-secondary w-full"
                >
                  End Interview
                </button>
              </div>
            ) : (
              <button
                onClick={() => setSelectedSuspect(suspect.id)}
                className="btn btn-primary"
              >
                Interview Suspect
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}