import React, { useContext, useEffect, useState } from "react";
import home_img_new from "../assets/home_img_new.webp";
import SuggestionPanel from "../components/SuggestionPanel";
import axios from "axios";
import HeaderRider from "../components/Header/HeaderRider";
import VehicleTypePanel from "../components/VehicleTypePanel";
import WaitingModal from "../components/WaitingModal";
import RideAcceptedModal from "../components/RideAcceptedModal";
import RideCompletedModal from "../components/RideCompletedModal";
import OngoingRidePanel from "../components/OngoingRidePanel";
import { SocketContext } from "../context/SocketContext";
import { UserDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

const UserHome = () => {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [pickupSuggestions, setPickupSuggestions] = useState([]);
  const [destinationSuggestions, setDestinationSuggestions] = useState([]);
  const [showVehiclePanel, setShowVehiclePanel] = useState(false);
  const [activeRide, setActiveRide] = useState(null);
  const [statusMsg, setStatusMsg] = useState("");
  const { socket } = useContext(SocketContext);
  const { user, setUser } = useContext(UserDataContext);
  const [showAccepted, setShowAccepted] = useState(false);
  const [showCompleted, setShowCompleted] = useState(false);
  const [showOngoing, setShowOngoing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!socket || !token) return;

    (async () => {
      try {
        let userId = user?._id;
        if (!userId) {
          const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/users/profile`, { headers: { Authorization: `Bearer ${token}` } });
          if (res.data?.user) { setUser(res.data.user); userId = res.data.user._id; }
        }
        if (userId) {
          socket.emit('join', { userId, userType: 'user' });
        }

        const handleConfirmed = (ride) => {
          setActiveRide(ride);
          setStatusMsg('Captain accepted. Share OTP to start the ride.');
          setShowAccepted(true);
        };
        const handleStarted = (ride) => {
          setActiveRide(ride);
          setStatusMsg('Ride started.');
          setShowAccepted(false);
          setShowOngoing(true);
        };
        const handleEnded = (ride) => {
          setActiveRide(ride);
          setStatusMsg('Ride completed.');
          setShowOngoing(false);
          navigate('/rides');
        };

        socket.on('ride-confirmed', handleConfirmed);
        socket.on('ride-started', handleStarted);
        socket.on('ride-ended', handleEnded);

        return () => {
          socket.off('ride-confirmed', handleConfirmed);
          socket.off('ride-started', handleStarted);
          socket.off('ride-ended', handleEnded);
        };
      } catch {}
    })();
  }, [socket, navigate, user, setUser]);

  useEffect(() => {
    let interval;
    if (activeRide && (activeRide.status === 'pending' || activeRide.status === 'accepted' || activeRide.status === 'ongoing')) {
      interval = setInterval(async () => {
        try {
          const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/rides/${activeRide._id}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
          });
          setActiveRide(res.data);
        } catch (e) {
        }
      }, 3000);
    }
    return () => interval && clearInterval(interval);
  }, [activeRide]);

  const handlePickupChange = async (e) => {
    const val = e.target.value;
    setPickup(val);
    if (!val) return setPickupSuggestions([]);

    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`,
        {
          params: { input: val },
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      setPickupSuggestions(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDestinationChange = async (e) => {
    const val = e.target.value;
    setDestination(val);
    if (!val) return setDestinationSuggestions([]);

    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`,
        {
          params: { input: val },
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      setDestinationSuggestions(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const findRide = () => {
    if (!pickup || !destination) return;
    setShowVehiclePanel(true);
  };

  const handleRideCreated = (ride) => {
    setShowVehiclePanel(false);
    setActiveRide(ride);
    setStatusMsg("Waiting for a captain to accept your ride...");
  };

  const cancelRide = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_BASE_URL}/rides/cancel`, { rideId: activeRide._id }, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
      setActiveRide(null);
      setShowVehiclePanel(false);
    } catch (e) {}
  };

  return (
    <>
      <HeaderRider />
      <div className="relative min-h-screen bg-gray-50">
        {/* background image */}
        <img
          src={home_img_new}
          alt="background"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        {/* overlay */}
        <div className="absolute inset-0 bg-black/40 z-10" />

        {/* content */}
        <div className="relative z-20 flex flex-col justify-center items-center h-screen px-5 pb-10">
          <div className="bg-white/95 backdrop-blur rounded-2xl shadow-2xl ring-1 ring-black/5 p-6 w-full max-w-md">
            <h2 className="text-2xl font-semibold tracking-tight text-gray-900 mb-4">Where to?</h2>

            {/* Pickup input */}
            <div className="mb-4 relative">
              <input
                type="text"
                value={pickup}
                onChange={handlePickupChange}
                placeholder="Add a pick-up location"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-black placeholder:text-gray-500"
              />

              <SuggestionPanel
                suggestions={pickupSuggestions}
                setPickup={setPickup}
                setDestination={setDestination}
                activeField="pickup"
                onSelect={() => setPickupSuggestions([])}
              />
            </div>

            {/* Destination input */}
            <div className="mb-4 relative">
              <input
                type="text"
                value={destination}
                onChange={handleDestinationChange}
                placeholder="Enter your destination"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-black placeholder:text-gray-500"
              />

              <SuggestionPanel
                suggestions={destinationSuggestions}
                setPickup={setPickup}
                setDestination={setDestination}
                activeField="destination"
                onSelect={() => setDestinationSuggestions([])}
              />
            </div>

            <button
              onClick={findRide}
              className="w-full py-3.5 rounded-xl bg-black text-white text-base font-semibold hover:bg-gray-900 active:bg-gray-800 transition-colors flex items-center justify-center gap-2"
            >
              <i className="ri-road-map-line text-lg"></i>
              Find Trip
            </button>
            {activeRide && (
              <div className="mt-4 p-3 border rounded-xl bg-gray-50">
                <div className="text-sm text-gray-700">
                  <div className="font-medium">Status: {activeRide.status}</div>
                  {activeRide.status === 'accepted' && (
                    <div className="mt-1">Your OTP: <span className="font-semibold">{activeRide.otp}</span></div>
                  )}
                  {activeRide.status === 'pending' && <div className="mt-1">{statusMsg}</div>}
                  {activeRide.captain && (
                    <div className="mt-1">Captain: <span className="font-medium">{activeRide.captain.fullname?.firstname} {activeRide.captain.fullname?.lastname}</span></div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {showVehiclePanel && (
        <VehicleTypePanel
          pickup={pickup}
          destination={destination}
          onClose={() => setShowVehiclePanel(false)}
          onRideCreated={handleRideCreated}
        />
      )}
      <WaitingModal
        visible={!!activeRide && activeRide.status === 'pending'}
        onCancel={cancelRide}
        message={statusMsg}
      />
      <RideAcceptedModal
        visible={!!activeRide && activeRide.status === 'accepted' && showAccepted}
        ride={activeRide}
        onClose={() => setShowAccepted(false)}
      />
      {showOngoing && activeRide && <OngoingRidePanel ride={activeRide} />}
      <RideCompletedModal
        visible={!!activeRide && activeRide.status === 'completed' && showCompleted}
        ride={activeRide}
        onGoHome={() => { setShowCompleted(false); window.location.href = '/userhome'; }}
        onGoRides={() => { setShowCompleted(false); window.location.href = '/rides'; }}
      />
    </>
  );
};

export default UserHome;