import React from 'react';
import { FaTimes } from 'react-icons/fa';

export default function Notebook({ detective, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <div className="paper-bg w-full max-w-2xl rounded-lg p-8 max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl text-stone-800">Detective's Notebook</h2>
          <button onClick={onClose} className="text-stone-600 hover:text-stone-800">
            <FaTimes size={24} />
          </button>
        </div>
        
        {detective.notebook.length === 0 ? (
          <p className="text-stone-600 italic">No notes yet...</p>
        ) : (
          <div className="space-y-4">
            {detective.notebook.map((note, index) => (
              <div key={index} className="border-b border-stone-300 pb-4">
                <div className="text-sm text-stone-500">{note.time}</div>
                <div className="text-stone-800">{note.note}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}