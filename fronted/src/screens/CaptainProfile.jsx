import React, { useContext, useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import HeaderCaptain from '../components/Header/HeaderCaptain';
import { CaptainDataContext } from '../context/CaptainContext';

const CaptainProfile = () => {
  const { captain, setCaptain } = useContext(CaptainDataContext);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/captains/profile`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('captaintoken')}` }
        });
        if (res.data?.captain) {
          setCaptain(res.data.captain);
        }
      } catch (err) {
        setError('Failed to fetch profile. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (!captain) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, [setCaptain, captain]);

  const displayName = useMemo(() => {
    const first = captain?.fullname?.firstname || '';
    const last = captain?.fullname?.lastname || '';
    const name = [first, last].filter(Boolean).join(' ');
    return name || (captain?.email ? captain.email.split('@')[0] : 'Captain');
  }, [captain]);

  const vehicle = captain?.vehicle || {};

  if (loading) {
    return (
      <>
        <HeaderCaptain />
        <div className="pt-20 text-center text-gray-500">Loading Profile...</div>
      </>
    );
  }
  
  if (error) {
    return (
      <>
        <HeaderCaptain />
        <div className="pt-20 text-center text-red-600">{error}</div>
      </>
    );
  }

  return (
    <>
      <HeaderCaptain />
      {/* Use a light gray background for the whole page for better contrast */}
      <div className="pt-20 pb-10 bg-gray-50 min-h-screen">
        <div className="max-w-2xl mx-auto px-4">

          {/* --- Profile Header Card --- */}
          <div className="bg-white rounded-2xl shadow border p-6">
            <div className="flex items-center gap-4">
              {/* Profile Initial Circle */}
              <div className="w-20 h-20 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center text-gray-600 text-3xl font-semibold">
                {displayName.charAt(0).toUpperCase()}
              </div>
              {/* Name and Email */}
              <div className="min-w-0">
                <h1 className="text-2xl font-bold text-gray-900 truncate">{displayName}</h1>
                {captain?.email && <p className="text-sm text-gray-500 truncate">{captain.email}</p>}
              </div>
            </div>
          </div>
          
          {/* --- Vehicle & Account Details Card --- */}
          <div className="mt-6 bg-white rounded-2xl shadow border p-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Your Information</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <InfoItem label="Status" value={captain.status} />
              <InfoItem label="Number Plate" value={vehicle.numberPlate} />
              <InfoItem label="Vehicle Model" value={vehicle.type} />
              <InfoItem label="Vehicle Color" value={vehicle.color} />
              <InfoItem label="Capacity" value={vehicle.capacity ? `${vehicle.capacity} seats` : null} />
            </div>
          </div>
          
        </div>
      </div>
    </>
  );
};

const InfoItem = ({ label, value }) => {
  if (!value) return null; 
  return (
    <div className="bg-gray-100 rounded-lg p-3">
      <p className="text-xs font-medium text-gray-500 mb-1">{label}</p>
      <p className="font-semibold text-gray-800 capitalize break-all">{value}</p>
    </div>
  );
};

export default CaptainProfile;