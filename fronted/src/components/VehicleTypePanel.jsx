import React, { useEffect, useState } from 'react';
import axios from 'axios';

const VEHICLES = [
  { key: 'bike', name: 'Bike', desc: 'Fast bike ride', icon: 'ri-motorbike-line' },
];

function VehicleTypePanel({ pickup, destination, onClose, onRideCreated }) {
  const [fares, setFares] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadFare() {
      setError('');
      try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/rides/get-fare`, {
          params: { pickup, destination },
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });
        setFares(res.data);
      } catch {
        setError('Failed to fetch fare.');
      }
    }
    loadFare();
  }, [pickup, destination]);

  const handleSelect = async (vehicleKey) => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/rides/create`,
        { pickup, destination, vehicleType: vehicleKey },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      onRideCreated(res.data);
    } catch (e) {
      setError(e?.response?.data?.message || 'Failed to create ride');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-gradient-to-b from-black/60 via-black/60 to-black/70">
      <div className="w-full max-w-lg bg-white rounded-t-3xl shadow-2xl ring-1 ring-black/5 p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-black text-white flex items-center justify-center"><i className="ri-motorbike-line text-xl"></i></div>
            <h3 className="text-xl font-semibold text-gray-900">Choose Your Ride</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-full text-gray-500 hover:bg-gray-100 transition-colors">
            <i className="ri-close-line text-2xl"></i>
          </button>
        </div>
        <div className="flex items-center gap-2 bg-gray-100 p-3 rounded-xl mb-5">
          <i className="ri-route-line text-gray-700"></i>
          <p className="text-sm font-medium text-gray-800 truncate">{pickup} <span className="mx-1">→</span> {destination}</p>
        </div>
        {error && <p className="text-sm text-red-600 mb-4 text-center">{error}</p>}
        {!fares ? (
          <div className="py-8 text-center text-gray-500 font-medium">Fetching best fares…</div>
        ) : (
          <div className="space-y-3">
            {VEHICLES.map(v => (
              <button
                key={v.key}
                disabled={loading}
                onClick={() => handleSelect(v.key)}
                className="w-full p-4 border rounded-2xl flex items-center justify-between hover:border-gray-900 transition-colors duration-200 disabled:opacity-60"
              >
                <div className="flex items-center">
                  <i className={`${v.icon} text-3xl text-gray-900 mr-4`}></i>
                  <div>
                    <div className="font-semibold text-lg text-gray-900 flex items-center gap-2">{v.name}
                    </div>
                    <div className="text-sm text-gray-600">{v.desc}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-gray-900">₹{fares?.bike || fares?.[v.key] || '—'}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default VehicleTypePanel;


