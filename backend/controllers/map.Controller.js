const express  =  require('express');
const mapService = require('../services/map.service');

const getCoordinates = async (req, res,next) => {
    const {address} = req.query;
    try {
        const coordinates = await mapService.getCoordinates({address});
        res.json(coordinates);
    } catch (error) {
        return res.json({hello:error});
    }
}


const getDistanceTime = async (req, res, next) => {
    const { pickup, destination } = req.query;
    console.log(pickup,"+",destination);
    try {
        const distanceTime = await mapService.getDistanceTime({pickup, destination});
        res.json(distanceTime);
    } catch (error) {
        next(error);
    }
}

const getSuggestions= async (req,res,next)=>{
    const { input } = req.query;
    try {
        const suggestions = await mapService.getSuggestions(input);
        res.json(suggestions);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getCoordinates,
    getDistanceTime,
    getSuggestions
};