/* eslint-disable react/prop-types */
import React from 'react';

const WaitingForDriver = ({ ride, onCancel }) => {
  if (!ride || !ride.captain) {
    return (
      <div className="fixed bottom-0 left-0 right-0 bg-white p-5 rounded-t-xl shadow-2xl z-30">
        <p className="text-center text-gray-600">Loading ride details...</p>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white p-5 rounded-t-xl shadow-2xl z-30">
      {/* Driver and Vehicle Info */}
      <div className='flex items-center justify-between border-b pb-4 mb-4'>
        <img 
          className='h-20 w-20 object-cover rounded-lg' 
          src="https://imgs.search.brave.com/KqcCNA9kgrqbzMEJo0T2zTKiuk8pmfhbYwZKJMI8Keg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/dWJlci1hc3NldHMu/Y29tL2ltYWdlL3Vw/bG9hZC9mX2F1dG8s/cV9hdXRvOmVjbyxj/X2ZpbGwsaF8zNjgs/d181NTIvdjE3MTIw/MjczMDcvYXNzZXRz/LzQyL2ViODVjMy1l/MmRjLTRlOTUtYTcw/ZC0yMmVlNGYwODAx/NWYvb3JpZ2luYWwv/U2NyZWVuc2hvdC0y/MDI0LTA0LTAxLWF0/LTkuMDguMDdwLm0u/LnBuZw" 
          alt="car" 
        />
        <div className='text-right'>
          <h2 className='text-lg font-bold capitalize'>
            {ride.captain.fullname?.firstname}
          </h2>
          <p className='text-md font-semibold bg-gray-200 px-2 py-1 rounded'>
            {ride.captain.vehicle?.numberPlate || 'N/A'}
          </p>
          <p className='text-sm text-gray-600 mt-1'>
            {ride.captain.vehicle?.type || 'Vehicle Type'}
          </p>
        </div>
      </div>

      {/* OTP Section */}
      <div className="text-center bg-gray-100 p-3 rounded-lg mb-4">
        <p className="text-gray-600">Your OTP</p>
        <p className="text-4xl font-bold tracking-widest my-1">{ride.otp}</p>
      </div>
      
      {/* Action Button */}
      <button 
        onClick={onCancel}
        className="w-full mt-5 py-3 bg-red-500 text-white text-lg rounded-lg hover:bg-red-600 transition"
      >
        Cancel Ride
      </button>
    </div>
  );
};

export default WaitingForDriver;