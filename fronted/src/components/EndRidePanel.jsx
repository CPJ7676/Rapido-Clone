import React from 'react';

const EndRidePanel = ({ ride, onEndRide, onClose }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60">
            <div className="w-full max-w-lg bg-white rounded-t-2xl shadow-xl p-6 animate-slide-up">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-gray-900">Ride in Progress</h2>
                    <button onClick={onClose} className="p-2 rounded-full text-gray-500 hover:bg-gray-200 transition-colors">
                        <i className="ri-close-line text-2xl"></i>
                    </button>
                </div>
                <div className="bg-gray-100 p-3 rounded-lg mb-4">
                    <p className="text-sm font-semibold text-gray-800 truncate">{ride.pickup} → {ride.destination}</p>
                </div>
                <p className="text-gray-600 mb-6 text-center">You are currently on a ride. Please confirm to end the ride.</p>
                <button
                    onClick={onEndRide}
                    className="w-full py-4 bg-red-500 text-white text-lg font-semibold rounded-xl hover:bg-red-600 transition-colors duration-300"
                >
                    End Ride
                </button>
            </div>
        </div>
    );
};

export default EndRidePanel;