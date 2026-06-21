import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import HeaderCaptain from '../components/Header/HeaderCaptain';

function CaptainRiding(){
  const { state } = useLocation();
  const navigate = useNavigate();
  const ride = state?.ride;

  const completeRide = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_BASE_URL}/rides/end-ride`, { rideId: ride._id }, { headers: { Authorization: `Bearer ${localStorage.getItem('captaintoken')}` } });
      navigate('/captain-rides');
    } catch {}
  }

  if (!ride) return null;

  return (
    <>
      <HeaderCaptain />
      <div className="pt-20 px-4 max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow p-4">
          <div className="text-lg font-semibold mb-2">Ride ongoing</div>
          <div className="text-sm text-gray-700 mb-3">{ride.pickup} → {ride.destination}</div>
          <div className="grid grid-cols-2 gap-2 text-sm mb-3">
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="text-xs text-gray-500">Fare</div>
              <div className="font-medium">₹{ride.fare || '—'}</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="text-xs text-gray-500">User</div>
              <div className="font-medium">{ride.user?.fullname?.firstname} {ride.user?.fullname?.lastname}</div>
            </div>
          </div>
          <button onClick={completeRide} className="w-full py-2 rounded-full bg-black text-white">Complete ride</button>
        </div>
      </div>
    </>
  );
}

export default CaptainRiding;


