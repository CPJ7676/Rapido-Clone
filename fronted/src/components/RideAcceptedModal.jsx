import React from 'react';

function RideAcceptedModal({ visible, ride, onClose }){
  if (!visible) return null;
  const captainName = `${ride?.captain?.fullname?.firstname || ''} ${ride?.captain?.fullname?.lastname || ''}`.trim();
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30 backdrop-blur-sm" />

      {/* Card */}
      <div className="relative w-full max-w-sm bg-white/95 rounded-2xl shadow-2xl ring-1 ring-black/5">
        <div className="px-6 pt-6 pb-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <i className="ri-check-line text-xl"></i>
            </div>
            <h3 className="text-lg font-semibold tracking-tight">Ride accepted</h3>
          </div>

          <div className="text-sm text-gray-700 mb-4">
            Captain <span className="font-medium">{captainName || '—'}</span> has accepted your ride.
          </div>

          <div className="bg-gray-50 rounded-xl p-4 mb-2 border border-gray-100">
            <div className="text-xs text-gray-500">Your OTP</div>
            <div className="mt-1 text-2xl font-semibold tracking-widest">{ride?.otp || '— — — — — —'}</div>
          </div>

          <p className="text-xs text-gray-500">Share this OTP with the captain to start the ride.</p>
        </div>

        <div className="px-6 pb-6 pt-2">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-black text-white hover:bg-gray-900 active:bg-gray-800 transition-colors"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}

export default RideAcceptedModal;


