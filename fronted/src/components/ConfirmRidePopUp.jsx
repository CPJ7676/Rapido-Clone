import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios'

const ConfirmRidePopUp = (props) => {
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault()

    const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/rides/start-ride`, {
      params: { rideId: props.ride._id, otp },
      headers: { Authorization: `Bearer ${localStorage.getItem('captaintoken')}` }
    })

    if (response.status === 200) {
      props.setConfirmRidePopUp(false)
      navigate('/captain-riding', { state: { ride: response.data } })
    }
  };

  const fullName = `${props.ride?.user.fullname.firstname || ''} ${props.ride?.user.fullname.lastname || ''}`.trim();
  const hasDistance = typeof props.ride?.distance === 'number';

  return (
    <div className="relative">
      {/* Drag handle / close */}
      <h5
        className="p-1 text-center w-[93%] absolute top-0"
        onClick={() => { props.setConfirmRidePopUp(false); }}
      >
        <i className="text-3xl text-gray-600 ri-arrow-down-wide-fill"></i>
      </h5>

      {/* Header */}
      <div className="mt-6 mb-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-gray-900 text-white flex items-center justify-center">
            <i className="ri-motorbike-line text-base"></i>
          </div>
          <div>
            <h3 className="text-xl font-semibold tracking-tight">Confirm this ride to Start</h3>
            <p className="text-xs text-gray-500">{fullName || '—'}</p>
          </div>
        </div>
        {hasDistance && (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
            {(props.ride.distance / 1000).toFixed(1)} KM
          </span>
        )}
      </div>

      {/* Route */}
      <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl">
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-center">
            <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
            <span className="w-px h-6 bg-gray-300 my-0.5" />
            <span className="h-2 w-2 rounded-full bg-red-500"></span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">{props.ride?.pickup}</p>
            <p className="text-sm text-gray-600 truncate">{props.ride?.destination}</p>
          </div>
        </div>
      </div>

      {/* Fare */}
      <div className="mt-3 flex items-center gap-2 text-sm text-gray-700">
        <i className="ri-currency-line"></i>
        <span className="font-semibold text-gray-900">₹{props.ride?.fare}</span>
        <span className="text-xs text-gray-500">Cash</span>
      </div>

      {/* OTP form */}
      <form onSubmit={submitHandler} className="mt-4">
        <input
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
          type="text"
          placeholder="Enter OTP"
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black placeholder:text-gray-400"
        />
        <div className="flex gap-3 mt-4">
          <button
            type="button"
            onClick={() => { props.setConfirmRidePopUp(false); }}
            className="flex-1 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-800 hover:bg-gray-50 active:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 py-2.5 rounded-xl bg-black text-white hover:bg-gray-900 active:bg-gray-800 transition-colors"
          >
            Confirm
          </button>
        </div>
      </form>
    </div>
  );
};

export default ConfirmRidePopUp;