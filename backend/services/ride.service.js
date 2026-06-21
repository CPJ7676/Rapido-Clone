const express = require('express');
const rideModel = require('../models/ride');
const mapService = require('./map.service');
const crypto = require('crypto');

async function getFare(pickup, destination) {

  if (!pickup || !destination) {
    throw new Error("Pickup and destination are required");
  }

  const distanceTime = await mapService.getDistanceTime({ pickup, destination });
    console.log(typeof distanceTime.distance);
    console.log(typeof distanceTime.duration);
  const baseFare = {
    bike: 20,
  };

  const perKmRate = {
    bike: 8,
  };

  const perMinuteRate = {
    bike: 1.5,
  };

  const bikeFare = Math.round(
    baseFare.bike +
      (distanceTime.distance / 1000) * perKmRate.bike +
      (distanceTime.duration / 60) * perMinuteRate.bike
  );

  return { bike: bikeFare };
}

function getOtp(length) {
    function generateOtp(length) {
        const otp = crypto.randomInt(Math.pow(10, length - 1), Math.pow(10, length)).toString();
        return otp;
    }
    return generateOtp(length);
}

const createRide = async ({user,pickup,destination,vehicleType})=>{
     if (!user || !pickup || !destination || !vehicleType) {
        throw new Error('All fields are required');
    }

    if (vehicleType !== 'bike') {
        throw new Error('Only bike rides are supported');
    }

    const fare = await getFare(pickup, destination);



    const ride = rideModel.create({
        user,
        pickup,
        destination,
        otp: getOtp(6),
        fare: fare.bike
    })

    return ride;
};

const confirmRide = async ({
    rideId, captain
}) => {
    if(!rideId) {
        throw new Error('Ride id is required');
    }

    console.log("the captain is : ",captain);
    await rideModel.findOneAndUpdate({
        _id: rideId
    }, {
        status: 'accepted',
        captain: captain._id
    })

    const ride = await rideModel.findOne({
        _id: rideId
    }).populate('user').populate('captain').select('+otp');
    console.log(ride);
    if(!ride) {
        throw new Error('Ride not found');
    }

    return ride;
}


const startRide = async ({ rideId, otp, captain }) => {
    if (!rideId || !otp) {
        throw new Error('Ride id and OTP are required');
    }

    const ride = await rideModel.findOne({
        _id: rideId
    }).populate('user').populate('captain').select('+otp');

    if (!ride) {
        throw new Error('Ride not found');
    }

    if (ride.status !== 'accepted') {
        throw new Error('Ride not accepted');
    }

    if (ride.otp !== otp) {
        throw new Error('Invalid OTP');
    }

    await rideModel.findOneAndUpdate({
        _id: rideId
    }, {
        status: 'ongoing'
    })

    return ride;
}
const endRide = async ({ rideId, captain }) => {
    if (!rideId) {
        throw new Error('Ride id is required');
    }

    const ride = await rideModel.findOne({
        _id: rideId,
        captain: captain._id
    }).populate('user').populate('captain').select('+otp');

    if (!ride) {
        throw new Error('Ride not found');
    }

    if (ride.status !== 'ongoing') {
        throw new Error('Ride not ongoing');
    }

    await rideModel.findOneAndUpdate({
        _id: rideId
    }, {
        status: 'completed'
    })

    return ride;
}

module.exports = {
    getFare,
    createRide,
    confirmRide,
    startRide,
    endRide
};