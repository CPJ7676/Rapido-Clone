import React from 'react';

const SuggestionPanel = ({ suggestions, setPickup, setDestination, activeField, onSelect }) => {

  const handleSuggestionClick = (suggestion) => {
    if (activeField === 'pickup') {
      setPickup(suggestion.display_name || suggestion);
    } else if (activeField === 'destination') {
      setDestination(suggestion.display_name || suggestion);
    }
    if (typeof onSelect === 'function') onSelect();
  };

  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className="absolute left-0 right-0 mt-2 z-30 bg-white border rounded-xl shadow-lg max-h-60 overflow-auto">
      {suggestions.map((elem, idx) => (
        <button
          type="button"
          key={(elem && elem.display_name) || `${idx}`}
          onClick={() => handleSuggestionClick(elem)}
          className="w-full text-left flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer"
        >
          <div className="bg-gray-200 h-7 w-7 flex items-center justify-center rounded-full text-gray-600">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/></svg>
          </div>
          <span className="font-medium text-sm truncate">{elem.display_name || elem}</span>
        </button>
      ))}
    </div>
  );
};

export default SuggestionPanel;
