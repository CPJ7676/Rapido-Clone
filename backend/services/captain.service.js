const express = require('express');
const CaptainModel = require('../models/captain');

const createCaptain = async ({firstname,lastname,email,password,
    color,numberPlate,capacity,type})=>{
       if(!firstname || !lastname || !email || !password || !color || !numberPlate || !capacity || !type){
           throw new Error('All fields are required');
       }
       

       const captain = await CaptainModel.create({
        fullname:{
            firstname,
            lastname
        },
        email,
        password,
        vehicle:{
            color,
            numberPlate,
            capacity,
            type
        }
       })
       return captain;
}

module.exports = {
    createCaptain
};