import React, { useState } from 'react';

export default function LocationsPanel({ detective, currentCase }) {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [lastAction, setLastAction] = useState(null);
  const availableLocations = detective.getAvailableLocations();

  const handleOptionClick = (location, option) => {
    detective.visitLocation(location.id, option.leads);
    detective.addToNotebook(option.result);
    setLastAction({
      type: 'location',
      text: option.result,
      timestamp: new Date().toLocaleTimeString()
    });
  };

  if (availableLocations.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-xl text-stone-600">No new locations available to visit.</p>
        <p className="text-stone-500">Continue investigating clues to discover new locations.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl mb-4">Available Locations</h2>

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
        {availableLocations.map(location => (
          <div key={location.id} className="border p-4 rounded-lg">
            <h3 className="text-xl font-bold">{location.name}</h3>
            <p className="text-stone-600 mb-4">{location.description}</p>
            {selectedLocation === location.id ? (
              <div className="space-y-2">
                {location.options.map(option => (
                  <button
                    key={option.text}
                    onClick={() => handleOptionClick(location, option)}
                    className="btn btn-secondary w-full text-left hover:bg-amber-700 transition-colors"
                  >
                    {option.text}
                  </button>
                ))}
                <button
                  onClick={() => setSelectedLocation(null)}
                  className="btn btn-secondary w-full"
                >
                  Leave Location
                </button>
              </div>
            ) : (
              <button
                onClick={() => setSelectedLocation(location.id)}
                className="btn btn-primary"
              >
                Visit Location
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}