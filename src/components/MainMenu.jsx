import React from 'react';
import { cases } from '../../data/cases';
import { FaMagnifyingGlass, FaBook, FaDoorOpen } from 'react-icons/fa6';

export default function MainMenu({ onStartCase, onShowTutorial }) {
  return (
    <div className="max-w-2xl mx-auto pt-8">
      <h1 className="text-6xl text-center text-amber-500 mb-8">
        Sherlock Holmes
      </h1>
      <div className="text-center text-stone-300 mb-12">
        <p className="text-xl">221B Baker Street, London - 1887</p>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl text-amber-500 mb-4">Available Cases</h2>
        {cases.map(case_ => (
          <div key={case_.id} className="card hover:shadow-xl transition-shadow cursor-pointer"
               onClick={() => onStartCase(case_.id)}>
            <div className="flex items-center gap-4">
              <FaMagnifyingGlass className="text-2xl text-amber-700" />
              <div>
                <h3 className="text-xl font-bold text-stone-800">{case_.title}</h3>
                <p className="text-stone-600">{case_.description}</p>
                <p className="text-sm text-amber-700 mt-2">Difficulty: {case_.difficulty}</p>
              </div>
            </div>
          </div>
        ))}

        <div className="flex gap-4 justify-center mt-8">
          <button onClick={onShowTutorial} className="btn btn-secondary flex items-center gap-2">
            <FaBook />
            How to Play
          </button>
          <button onClick={() => window.close()} className="btn btn-secondary flex items-center gap-2">
            <FaDoorOpen />
            Exit
          </button>
        </div>
      </div>
    </div>
  );
}