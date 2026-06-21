import React from 'react';

function WaitingModal({ visible, onCancel, message }){
  if (!visible) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30 backdrop-blur-sm" />

      {/* Card */}
      <div className="relative w-full max-w-sm bg-white/95 rounded-2xl shadow-2xl ring-1 ring-black/5">
        <div className="px-6 pt-6 pb-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-10 w-10 rounded-full bg-yellow-100 text-yellow-700 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 5a1 1 0 10-2 0v5a1 1 0 00.293.707l3 3a1 1 0 101.414-1.414L13 11.586V7z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold tracking-tight">Finding a captain</h3>
          </div>

          <div className="text-sm text-gray-600">
            {message || 'Please wait while we find a nearby captain for you.'}
          </div>

          {/* Subtle loading animation */}
          <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
            </span>
            Searching nearby captains…
          </div>
        </div>

        <div className="px-6 pb-6 pt-2">
          <button
            onClick={onCancel}
            className="w-full py-2.5 rounded-xl border border-gray-200 bg-white text-gray-800 hover:bg-gray-50 active:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default WaitingModal;


