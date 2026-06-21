const express  = require('express');
const CaptainModel  = require('../models/captain');
const captainService = require('../services/captain.service');
const { validationResult }  = require("express-validator");


const signupCaptain = async (req,res,next)=>{
    const errors = validationResult(req);

    if(!errors.isEmpty())
    {
        return res.status(400).json({ errors: errors.array() });
    }

    const { fullname,email,password,vehicle } = req.body;

    const passwordhash  = await CaptainModel.hashPassword(password);

   
    const captain = await captainService.createCaptain({
        firstname:fullname.firstname,
        lastname:fullname.lastname,
        email,
        password: passwordhash,
        color : vehicle.color,
        numberPlate : vehicle.numberPlate,
        type: vehicle.type,
        capacity : vehicle.capacity
    })
    const token = await captain.generateAuthtoken();
    res.status(200).json({ token, captain });
}

const loginCaptain = async (req,res,next)=>{
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({ errors: errors.array() });
    }
    const { email, password } = req.body;
    const captain = await CaptainModel.findOne({email});

    if(!captain){
        return res.status(404).json({ message: 'Captain not found' });
    }

    const isMatch  = await captain.comparePassword(password);

    if(!isMatch){
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = await captain.generateAuthtoken();
    res.cookie('captaintoken', token);
    res.status(200).json({ token, captain });
}

const getCaptainProfile = async (req,res,next)=>{
    return res.status(200).json({captain: req.captain});
}
const logoutCaptain = async (req,res,next)=>{
    res.clearCookie('captaintoken');
    return res.status(200).json({message: "Logged out successfully"});
}
module.exports = {
    signupCaptain,
    loginCaptain,
    getCaptainProfile,
    logoutCaptain
};