import React, { useContext, useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import HeaderRider from '../components/Header/HeaderRider';
import { UserDataContext } from '../context/UserContext';

const UserProfile = () => {
  const { user, setUser } = useContext(UserDataContext);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/users/profile`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        if (res.data?.user) {
          setUser(res.data.user);
        }
      } catch (err) {
        setError('Failed to fetch profile. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (!user) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, [setUser, user]);

  const displayName = useMemo(() => {
    const first = user?.fullname?.firstname || '';
    const last = user?.fullname?.lastname || '';
    const name = [first, last].filter(Boolean).join(' ');
    return name || (user?.email ? user.email.split('@')[0] : 'User');
  }, [user]);

  if (loading) {
    return (
      <>
        <HeaderRider />
        <div className="pt-20 text-center text-gray-500">Loading Profile...</div>
      </>
    );
  }
  
  if (error) {
    return (
      <>
        <HeaderRider />
        <div className="pt-20 text-center text-red-600">{error}</div>
      </>
    );
  }

  return (
    <>
      <HeaderRider />
      {/* A light gray page background provides better contrast for the white cards */}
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
                {user?.email && <p className="text-sm text-gray-500 truncate">{user.email}</p>}
              </div>
            </div>
          </div>
          
          {/* --- Account Details Card --- */}
          <div className="mt-6 bg-white rounded-2xl shadow border p-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Account Information</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <InfoItem label="Email Address" value={user.email} />
              <InfoItem label="Phone Number" value={user.phone} />
              <InfoItem 
                label="Member Since" 
                value={user.createdAt ? new Date(user.createdAt).toLocaleDateString() : null} 
              />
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
      <p className="font-semibold text-gray-800 break-all">{value}</p>
    </div>
  );
};

export default UserProfile;