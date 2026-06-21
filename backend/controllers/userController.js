const express  = require("express");
const { validationResult }  = require("express-validator");
const UserModel = require('../models/user');
const userService = require('../services/user.service');

const signupUser = async (req,res,next)=>{
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors : errors.array()});
    }

    const {fullname,email,password} = req.body; 

    const passwordHash = await UserModel.hashPassword(password);
    firstname =  fullname.firstname;
    lastname =  fullname.lastname;

    const user = await userService.createUser(
        {
            firstname:firstname,
            lastname:lastname,
            email,
            password:passwordHash
    });

    const token = await user.generateAuthToken();
     res.status(200).json({token,user});
}

const loginUser = async(req,res,next) =>{
    const errors = validationResult(req);

    if(!errors.isEmpty()){
        return res.status(400).json({errors : errors.array()});
    }

    const {email,password} = req.body;

    const user = await UserModel.findOne({email});

    if(!user){
        return res.status(404).json({error:"User not found"});
    }
    const isMatch = await user.comparePassword(password);

    if(!isMatch){
        return res.status(400).json({error:"inavalid email or password"});
    }

    const token = await user.generateAuthToken();
     res.cookie('token', token);
     res.status(200).json({token,user});
}

const getUserProfile = async (req,res,next)=>{
    return res.status(200).json({user: req.user});
}
const logoutUser = async (req,res,next)=>{
    res.clearCookie('token');
    return res.status(200).json({message: "Logged out successfully"});
}

module.exports = {
    signupUser,
    loginUser,
    getUserProfile,
    logoutUser
};