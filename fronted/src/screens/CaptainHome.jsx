import background from '../assets/cover-captain.png';
import React, { useState, useRef, useEffect, useContext } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import axios from 'axios';

import RidePopUp from '../components/RidePopUp';
import ConfirmRidePopUp from '../components/ConfirmRidePopUp';
import CaptainDetails from '../components/CaptainDetails';
import HeaderCaptain from '../components/Header/HeaderCaptain';
import EndRidePanel from '../components/EndRidePanel';
import RideDetailsPanel from '../components/RideDetailsPanel';
import CaptainEarnings from '../components/CaptainEarnings';

import { SocketContext } from '../context/SocketContext';
import { CaptainDataContext } from '../context/CaptainContext';

const CaptainHome = () => {
    const [ridePopUpPanel, setRidePopUpPanel] = useState(false);
    const ridePopUpPanelRef = useRef(null);
    const [confirmRidePopUp, setConfirmRidePopUp] = useState(false);
    const confirmRidePopUpRef = useRef(null);
    const [ride, setRide] = useState(null);
    const [showEndRidePanel, setShowEndRidePanel] = useState(false);
    const [showRideDetailsPanel, setShowRideDetailsPanel] = useState(false);
    const [completedRide, setCompletedRide] = useState(null);

    const { socket } = useContext(SocketContext);
    const { captain } = useContext(CaptainDataContext);

    useEffect(() => {
        if (!socket || !captain?._id) {
            return;
        }

        socket.emit("join", {
            userType: "captain",
            userId: captain._id
        });

        const handleNewRide = (data) => {
            console.log("New ride request received:", data);
            setRide(data);
            setRidePopUpPanel(true);
        };

        const handleRideStarted = (data) => {
            if (ride?._id === data?._id) {
                setConfirmRidePopUp(false);
                setShowEndRidePanel(true);
            }
        };

        socket.on('new-ride', handleNewRide);
        socket.on('ride-started', handleRideStarted);

        const handleRideCancelled = (data) => {
            if (ride?._id && data?._id === ride._id) {
                setRide(null);
                setRidePopUpPanel(false);
                setConfirmRidePopUp(false);
                setShowEndRidePanel(false);
            }
        };
        socket.on('ride-cancelled', handleRideCancelled);

        let watchId;
        if (navigator.geolocation) {
            console.log("Starting location tracking...");
            watchId = navigator.geolocation.watchPosition(
                (position) => {
                    console.log("Location update:", position.coords);
                    socket.emit('update-location-captain', {
                        userId: captain._id,
                        location: {
                            lat: position.coords.latitude,
                            lng: position.coords.longitude
                        }
                    });
                },
                (error) => console.error("Location Error:", error),
                { enableHighAccuracy: true }
            );
        }

        return () => {
            socket.off('new-ride', handleNewRide);
            socket.off('ride-started', handleRideStarted);
            socket.off('ride-cancelled', handleRideCancelled);
            if (watchId) {
                navigator.geolocation.clearWatch(watchId);
            }
        };
    }, [socket, captain, ride]);

    const confirmRide = async () => {
        if (!ride?._id || !captain?._id) return;

        try {
            await axios.post(`${import.meta.env.VITE_BASE_URL}/rides/confirm`, {
                rideId: ride._id,
                captainId: captain._id,
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('captaintoken')}`
                }
            });
            setRidePopUpPanel(false);
            setConfirmRidePopUp(true);
        } catch (error) {
            console.error("Failed to confirm ride:", error);
        }
    };

    const handleEndRide = async () => {
        if (!ride?._id) return;
        try {
            const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/rides/end-ride`, {
                rideId: ride._id
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('captaintoken')}`
                }
            });
            setShowEndRidePanel(false);
            setCompletedRide(response.data);
            setShowRideDetailsPanel(true);
        } catch (error) {
            console.error("Failed to end ride:", error);
        }
    };

    const handleCloseRideDetails = () => {
        setShowRideDetailsPanel(false);
        setCompletedRide(null);
        setRide(null);
    };

    useGSAP(() => {
        gsap.to(ridePopUpPanelRef.current, {
            y: ridePopUpPanel ? 0 : '100%',
            duration: 0.5,
            ease: 'power2.inOut'
        });
    }, [ridePopUpPanel]);

    useGSAP(() => {
        gsap.to(confirmRidePopUpRef.current, {
            y: confirmRidePopUp ? 0 : '100%',
            duration: 0.5,
            ease: 'power2.inOut'
        });
    }, [confirmRidePopUp]);

    return (
        <div className='relative h-screen w-full overflow-hidden bg-gray-100'>
            <HeaderCaptain />

            <div className='absolute inset-0 pt-16'>
                <div className='absolute inset-0 z-0'>
                    <img className='h-full w-full object-cover' src={background} alt="map background" />
                </div>

                <div className='absolute top-16 left-0 right-0 z-10 p-4'>
                  <div className="max-w-3xl mx-auto bg-white/95 backdrop-blur rounded-2xl shadow-2xl ring-1 ring-black/5 p-5">
                    {captain ? <CaptainDetails captain={captain} /> : <p className="text-sm text-gray-500">Loading details...</p>}
                    <CaptainEarnings />
                  </div>
                </div>
            </div>

            <div
                ref={ridePopUpPanelRef}
                className='fixed bottom-0 left-0 right-0 z-20 bg-white p-6 pt-8 rounded-t-2xl shadow-2xl transform translate-y-full'
                style={{
                    maxWidth: '640px',
                    margin: '0 auto'
                }}
            >
                <RidePopUp
                    ride={ride}
                    setRidePopUpPanel={setRidePopUpPanel}
                    setConfirmRidePopUp={setConfirmRidePopUp}
                    confirmRide={confirmRide}
                />
            </div>

            <div
                ref={confirmRidePopUpRef}
                className='fixed bottom-0 left-0 right-0 z-30 bg-white p-6 pt-8 rounded-t-2xl shadow-2xl transform translate-y-full'
                 style={{
                    maxWidth: '640px',
                    margin: '0 auto'
                }}
            >
                <ConfirmRidePopUp
                    ride={ride}
                    setConfirmRidePopUp={setConfirmRidePopUp}
                />
            </div>

            {showEndRidePanel && ride && (
                <div className='fixed bottom-0 left-0 right-0 z-40 bg-white p-6 pt-8 rounded-t-2xl shadow-2xl'>
                    <EndRidePanel ride={ride} onEndRide={handleEndRide} />
                </div>
            )}

            {showRideDetailsPanel && completedRide && (
                <div className='fixed bottom-0 left-0 right-0 z-50 bg-white p-6 pt-8 rounded-t-2xl shadow-2xl'>
                    <RideDetailsPanel ride={completedRide} onClose={handleCloseRideDetails} />
                </div>
            )}
        </div>
    );
};

export default CaptainHome;