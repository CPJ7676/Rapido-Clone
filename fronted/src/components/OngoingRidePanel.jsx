
import React from 'react';

const OngoingRidePanel = ({ ride, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30 backdrop-blur-sm" />

      {/* Bottom sheet */}
      <div className="relative w-full max-w-lg bg-white rounded-t-2xl shadow-2xl ring-1 ring-black/5 p-6 animate-[slideUp_.25s_ease-out]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold tracking-tight text-gray-900">Ride in progress</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-500 hover:bg-gray-100 active:bg-gray-200 transition-colors"
          >
            <i className="ri-close-line text-2xl"></i>
          </button>
        </div>

        <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl mb-4">
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-center">
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
              <span className="w-px h-6 bg-gray-300 my-0.5" />
              <span className="h-2 w-2 rounded-full bg-red-500"></span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{ride.pickup}</p>
              <p className="text-sm text-gray-600 truncate">{ride.destination}</p>
            </div>
          </div>
        </div>

        {/* Progress indicator */}
        <div className="mt-2">
          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full w-1/3 bg-gradient-to-r from-emerald-400 to-emerald-500 animate-[progress_1.6s_linear_infinite] rounded-full" />
          </div>
          <p className="mt-3 text-xs text-gray-500 text-center">We will notify you when you reach your destination.</p>
        </div>
      </div>

      {/* animations */}
      <style>{`
        @keyframes slideUp { from { transform: translateY(100%);} to { transform: translateY(0);} }
        @keyframes progress { 0% { transform: translateX(-100%);} 100% { transform: translateX(300%);} }
      `}</style>
    </div>
  );
};

export default OngoingRidePanel;
