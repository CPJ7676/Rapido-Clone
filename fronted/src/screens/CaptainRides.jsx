import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../components/Header/HeaderCaptain';
import RideCard from '../components/RideCard';
import { CaptainDataContext } from '../context/CaptainContext';

function CaptainRides(){
  const [rides, setRides] = useState([]);
  const {captain,setCaptain} = useContext(CaptainDataContext);
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/rides/captain/my`, { headers: { Authorization: `Bearer ${localStorage.getItem('captaintoken')}` } });
        setRides(res.data);
      } catch (e) {}
    })();
  }, []);

  return (
    <>
      <Header />
      <div className="pt-20 px-4 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">My rides</h2>
        <div className="space-y-3">
          {rides.map(r => (
            <RideCard key={r._id} labelForName="User" ride={{
              from: r.pickup,
              to: r.destination,
              time: new Date(r.createdAt).toLocaleString(),
              driver: `${r.user?.fullname?.firstname || ''} ${r.user?.fullname?.lastname || ''}`.trim() || '—',
              driverMoNo: r.user?.email || '—',
              vehicleNo: captain?.vehicle.numberPlate || '—',
              distance: r.distance ? `${(r.distance/1000).toFixed(1)} km` : '—',
              fare: r.fare ? `₹${r.fare}` : '—',
              status: r.status === 'ongoing' ? 'In Progress' : (r.status === 'accepted' || r.status === 'pending') ? 'Upcoming' : (r.status === 'cancelled' ? 'Cancelled' : 'Completed'),
            }} />
          ))}
          {rides.length === 0 && <div className="text-sm text-gray-600">No rides yet</div>}
        </div>
      </div>
    </>
  );
}

export default CaptainRides;


