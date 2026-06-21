import React from 'react';

const RideCompletedPanel = ({ ride, onDone }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60">
      <div className="w-full max-w-lg bg-white rounded-t-2xl shadow-xl p-6 animate-slide-up text-center">
        <div className="flex justify-center items-center w-20 h-20 bg-green-100 rounded-full mx-auto mb-5">
          <i className="ri-check-double-line text-5xl text-green-600"></i>
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Trip Completed!</h2>
        <p className="text-gray-600 mt-2">We hope you had a great ride.</p>
        
        <div className="bg-gray-100 border rounded-xl p-5 my-8 text-left">
          <div className="flex justify-between items-center">
            <span className="text-lg text-gray-600 font-medium">Total Fare</span>
            <span className="text-3xl font-bold text-gray-900">₹{ride.fare}</span>
          </div>
        </div>

        <button
          onClick={onDone}
          className="w-full py-4 bg-black text-white text-lg font-semibold rounded-xl hover:bg-gray-800 transition-colors duration-300"
        >
          Done
        </button>
      </div>
    </div>
  );
};

export default RideCompletedPanel;