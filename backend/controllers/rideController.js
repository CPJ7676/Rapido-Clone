const express = require('express');
const RideModel = require('../models/ride');
const CaptainModel = require('../models/captain');
const validationResult = require('express-validator').validationResult;
const rideService = require('../services/ride.service');
const mapService = require('../services/map.service');
const userModel = require('../models/user');
const rideModel = require('../models/ride');
const { sendMessageToSocketId } = require('../socket');

const createRide = async (req,res,next)=>{
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    if (!req.user) {
        return res.status(401).json({ message: "Unauthorized: No user found" });
    }

    const { pickup, destination, vehicleType } = req.body;

    if (vehicleType && vehicleType !== 'bike') {
        return res.status(400).json({ message: ' bike rides' });
    }

    try {
        const ride = await rideService.createRide({ user: req.user._id, pickup, destination, vehicleType: 'bike' });

        res.status(201).json(ride); 

        (async () => {
            try {
                const pickupCoordinates = await mapService.getCoordinates({ address: pickup });
                const captainsInRadius = await mapService.getCaptainsInTheRadius(pickupCoordinates.latitude, pickupCoordinates.longitude, 5);

                if (!Array.isArray(captainsInRadius) || captainsInRadius.length === 0) {
                    console.warn("No captains found in radius.");
                    return;
                }

                const rideWithUser = await rideModel.findOne({ _id: ride._id }).populate('user');

                captainsInRadius.forEach(captain => {
                    console.log("Notifying captain:", captain._id, "at socketId:", captain.socketId);
                    sendMessageToSocketId(captain.socketId, {
                        event: 'new-ride',
                        data: rideWithUser
                    });
                });
            } catch (error) {
                console.error("Error in post-ride operations:", error);
            }
        })();

    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: err.message });
    }

}


const getFare = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { pickup, destination } = req.query;

    try {
        const fare = await rideService.getFare(pickup, destination);
        return res.status(200).json(fare);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}


const confirmRide = async (req, res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { rideId } = req.body;
    console.log("form controller captain is ",req.captain);
    try {
        const ride = await rideService.confirmRide({ rideId, captain: req.captain });

        sendMessageToSocketId(ride.user.socketId, {
            event: 'ride-confirmed',
            data: ride
        })

        return res.status(200).json(ride);
    }catch (err) {
        console.log(err);
        return res.status(500).json({ message: err.message });
    }
}

const startRide = async (req, res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { rideId, otp } = req.query;

    try {
        const ride = await rideService.startRide({ rideId, otp, captain: req.captain });

        console.log(ride);

        sendMessageToSocketId(ride.user.socketId, {
            event: 'ride-started',
            data: ride
        })

        return res.status(200).json(ride);
    } catch( err ) {
        return res.status(500).json({ message: err.message });
    }
}


const endRide = async (req, res) => {
    const errors = validationResult(req);
    if( !errors.isEmpty() ) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { rideId } = req.body;

    try {
        const ride = await rideService.endRide({ rideId, captain: req.captain });

    sendMessageToSocketId( ride.user.socketId, {
        event: 'ride-ended',
        data: ride
    })

    return res.status(200).json(ride);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}

const cancelRide = async (req, res) => {
    const { rideId } = req.body;
    if (!rideId) return res.status(400).json({ message: 'Ride id is required' });
    try {
        const ride = await RideModel.findOne({ _id: rideId, user: req.user._id }).populate('captain').select('+otp');
        if (!ride) return res.status(404).json({ message: 'Ride not found' });
        if (ride.status === 'ongoing' || ride.status === 'completed') {
            return res.status(400).json({ message: 'Cannot cancel an ongoing/completed ride' });
        }
        ride.status = 'cancelled';
        await ride.save();

        if (ride.captain && ride.captain.socketId) {
            sendMessageToSocketId(ride.captain.socketId, {
                event: 'ride-cancelled',
                data: { _id: ride._id }
            });
        }
        return res.status(200).json(ride);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}

const listUserRides = async (req, res) => {
    try {
        const rides = await RideModel.find({ user: req.user._id })
            .populate('captain')
            .sort({ createdAt: -1 });
        return res.status(200).json(rides);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}

const listCaptainRides = async (req, res) => {
    try {
        const rides = await RideModel.find({ captain: req.captain._id })
            .populate('user')
            .sort({ createdAt: -1 });
        return res.status(200).json(rides);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}

const listPendingRides = async (req, res) => {
    try {
        const rides = await RideModel.find({ status: 'pending' })
            .populate('user')
            .sort({ createdAt: -1 })
            .limit(50);
        return res.status(200).json(rides);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}

const getRideById = async (req, res) => {
    const { rideId } = req.params;
    try {
        let query = RideModel.findById(rideId).populate('user').populate('captain');
        if (req.user) {
            query = query.select('+otp');
        }
        const ride = await query;
        if (!ride) return res.status(404).json({ message: 'Ride not found' });

        const requesterUserId = req.user?._id?.toString();
        const requesterCaptainId = req.captain?._id?.toString();
        const isOwner = (ride.user?._id?.toString() === requesterUserId) || (ride.captain?._id?.toString() === requesterCaptainId);
        if (!isOwner) return res.status(403).json({ message: 'Forbidden' });

        return res.status(200).json(ride);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}

module.exports = {
    createRide,
    getFare,
    confirmRide,
    startRide,
    endRide,
    cancelRide,
    listUserRides,
    listCaptainRides,
    listPendingRides,
    getRideById
};