import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../components/Header/HeaderRider';
import RideCard from '../components/RideCard';

function UserRides(){
  const [rides, setRides] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/rides/my`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
        setRides(res.data);
      } catch (e) {}
    })();
  }, []);

  return (
    <>
      <Header />
      <div className="pt-20 px-4 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Your rides</h2>
        <div className="space-y-3">
          {rides.map(r => (
            <RideCard key={r._id} labelForName="Driver" ride={{
              from: r.pickup,
              to: r.destination,
              time: new Date(r.createdAt).toLocaleString(),
              driver: r.captain ? `${r.captain?.fullname?.firstname} ${r.captain?.fullname?.lastname}` : '—',
              driverMoNo: r.captain?.email || '—',
              vehicleNo: r.captain?.vehicle?.numberPlate || '—',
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

export default UserRides;


