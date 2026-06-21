import React from 'react';

const RideDetailsPanel = ({ ride, onClose }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60">
            <div className="w-full max-w-lg bg-white rounded-t-2xl shadow-xl p-6 animate-slide-up">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-gray-900">Ride Details</h2>
                    <button onClick={onClose} className="p-2 rounded-full text-gray-500 hover:bg-gray-200 transition-colors">
                        <i className="ri-close-line text-2xl"></i>
                    </button>
                </div>
                <div className="space-y-4">
                    <div>
                        <p className="text-sm text-gray-500">From</p>
                        <p className="font-semibold text-gray-800">{ride.pickup}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">To</p>
                        <p className="font-semibold text-gray-800">{ride.destination}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Fare</p>
                        <p className="font-bold text-xl text-green-600">₹{ride.fare}</p>
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="w-full mt-6 py-3 bg-black text-white text-lg font-semibold rounded-xl hover:bg-gray-800 transition-colors duration-300"
                >
                    Close
                </button>
            </div>
        </div>
    );
};

export default RideDetailsPanel;