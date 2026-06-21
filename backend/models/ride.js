const express  = require('express');
const mongoose = require('mongoose');

const rideSchema  = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    captain:{
        type:mongoose.Schema.Types.ObjectId,
        ref: 'captain'
    },
    pickup:{
        type:String,
        required:true
    },
    destination:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:['pending','accepted','ongoing','completed','cancelled'],
        default:'pending'
    },
    duration:{
        type:Number, 
    },
    distance:{
        type:Number, 
    },
    fare:{
        type:Number, 
    },
    otp:{
        type:String,
        required:true,
        select:false
    }
},{timestamps:true});

const RideModel  = mongoose.model('ride', rideSchema);
module.exports = RideModel;