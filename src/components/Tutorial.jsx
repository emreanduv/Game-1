import React from 'react';
import { FaArrowLeft } from 'react-icons/fa6';

export default function Tutorial({ onReturn }) {
  return (
    <div className="max-w-2xl mx-auto">
      <button 
        onClick={onReturn} 
        className="btn btn-secondary flex items-center gap-2 mb-6"
      >
        <FaArrowLeft />
        Return to Menu
      </button>

      <div className="card">
        <h2 className="text-3xl mb-6">How to Play</h2>
        
        <div className="space-y-6">
          <section>
            <h3 className="text-xl font-bold mb-2">1. Examine Clues</h3>
            <p>Start by examining available clues at the crime scene. Each clue may lead to new locations or suspects.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-2">2. Visit Locations</h3>
            <p>As you discover new locations, visit them to gather more evidence and interview witnesses.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-2">3. Interview Suspects</h3>
            <p>Question suspects to uncover their motives and alibis. Pay attention to contradictions in their statements.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-2">4. Use Your Notebook</h3>
            <p>All your discoveries are automatically recorded in your notebook. Review them to connect the dots.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-2">5. Solve the Case</h3>
            <p>Once you have gathered enough evidence, make your accusation. But be careful - you must be certain of your conclusion!</p>
          </section>

          <div className="mt-8 p-4 bg-amber-50 rounded-lg border border-amber-200">
            <h4 className="text-lg font-bold text-amber-800 mb-2">Important Tips</h4>
            <ul className="list-disc pl-5 space-y-2 text-amber-900">
              <li>You need at least 2 clues, 1 location visit, and 1 suspect interview to solve a case</li>
              <li>Some evidence might be crucial for solving the case</li>
              <li>Pay attention to connections between different pieces of evidence</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}