import React from 'react';

function RideCompletedModal({ visible, ride, onGoHome, onGoRides }){
  if (!visible) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30 backdrop-blur-sm" />

      {/* Card */}
      <div className="relative w-full max-w-sm bg-white/95 rounded-2xl shadow-2xl ring-1 ring-black/5">
        <div className="px-6 pt-6 pb-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <i className="ri-flag-2-line text-xl"></i>
            </div>
            <h3 className="text-lg font-semibold tracking-tight">Ride completed</h3>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 mb-2 border border-gray-100 text-sm">
            <div className="text-xs text-gray-500">Trip</div>
            <div className="font-medium truncate">{ride?.pickup} → {ride?.destination}</div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div>
                <div className="text-xs text-gray-500">Fare</div>
                <div className="font-medium">₹{ride?.fare || '—'}</div>
              </div>
              {typeof ride?.distance === 'number' && (
                <div>
                  <div className="text-xs text-gray-500">Distance</div>
                  <div className="font-medium">{(ride.distance/1000).toFixed(1)} km</div>
                </div>
              )}
            </div>
          </div>
          <p className="text-xs text-gray-500">Thanks for riding with Rapido.</p>
        </div>

        <div className="px-6 pb-6 pt-2 flex gap-2">
          <button
            onClick={onGoHome}
            className="flex-1 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-800 hover:bg-gray-50 active:bg-gray-100 transition-colors"
          >
            Home
          </button>
          <button
            onClick={onGoRides}
            className="flex-1 py-2.5 rounded-xl bg-black text-white hover:bg-gray-900 active:bg-gray-800 transition-colors"
          >
            My rides
          </button>
        </div>
      </div>
    </div>
  );
}

export default RideCompletedModal;


