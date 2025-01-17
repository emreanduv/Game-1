import React, { useState } from 'react';

export default function SolveCase({ detective, currentCase, onReturn }) {
  const [showAccusation, setShowAccusation] = useState(false);
  const [selectedSuspect, setSelectedSuspect] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const progress = detective.getProgress();

  const handleAccuse = () => {
    if (selectedSuspect === currentCase.solution.killer) {
      setShowResult('success');
    } else {
      setShowResult('failure');
    }
  };

  if (!detective.canSolveCase()) {
    return (
      <div className="text-center py-8">
        <h3 className="text-2xl text-stone-800 mb-4">Not Enough Evidence</h3>
        <div className="space-y-2 text-stone-600">
          <p>Current Progress:</p>
          <p>Clues: {progress.clues}/2 (minimum 2 required)</p>
          <p>Locations Visited: {progress.locations}/1 (minimum 1 required)</p>
          <p>Suspects Interviewed: {progress.suspects}/1 (minimum 1 required)</p>
          <p>Final Evidence: {progress.hasFinalDeduction ? 'Found' : 'Not Found'} (required)</p>
        </div>
        <p className="mt-4 text-amber-700">
          Continue investigating to gather more evidence.
        </p>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="text-center py-8">
        {showResult === 'success' ? (
          <>
            <h3 className="text-3xl text-green-700 mb-4">Case Solved!</h3>
            <p className="text-xl mb-4">{currentCase.solution.motive}</p>
            <div className="text-left max-w-md mx-auto">
              <h4 className="text-xl mb-2">Evidence:</h4>
              <ul className="list-disc pl-5 space-y-2">
                {currentCase.solution.evidence.map((evidence, index) => (
                  <li key={index}>{evidence}</li>
                ))}
              </ul>
            </div>
            <button onClick={onReturn} className="btn btn-primary mt-8">
              Return to Menu
            </button>
          </>
        ) : (
          <>
            <h3 className="text-3xl text-red-700 mb-4">Wrong Accusation!</h3>
            <p className="text-xl">Review your evidence and try again.</p>
            <button 
              onClick={() => setShowResult(false)} 
              className="btn btn-primary mt-4"
            >
              Continue Investigation
            </button>
          </>
        )}
      </div>
    );
  }

  if (!showAccusation) {
    return (
      <div className="text-center py-8">
        <h3 className="text-2xl text-stone-800 mb-4">Ready to Solve the Case?</h3>
        <p className="text-stone-600 mb-6">
          You have gathered enough evidence to make an accusation.
        </p>
        <button 
          onClick={() => setShowAccusation(true)}
          className="btn btn-primary"
        >
          Make Accusation
        </button>
      </div>
    );
  }

  return (
    <div className="py-8">
      <h3 className="text-2xl text-stone-800 mb-6">Who do you accuse?</h3>
      <div className="space-y-4">
        {currentCase.suspects.map(suspect => (
          <button
            key={suspect.id}
            onClick={() => setSelectedSuspect(suspect.id)}
            className={`btn w-full text-left ${
              selectedSuspect === suspect.id ? 'btn-primary' : 'btn-secondary'
            }`}
          >
            {suspect.name}
          </button>
        ))}
        {selectedSuspect && (
          <div className="flex justify-end gap-4 mt-6">
            <button 
              onClick={() => setShowAccusation(false)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button 
              onClick={handleAccuse}
              className="btn btn-primary"
            >
              Confirm Accusation
            </button>
          </div>
        )}
      </div>
    </div>
  );
}