const CaptainModel = require('../models/captain');
const userModel = require('../models/user');
const jwt = require('jsonwebtoken');


const userAuth = async (req,res,next) =>{
        const token = req.cookies.token || req.headers.authorization?.split(' ')[1];
        if(token === undefined){
            res.status(401).json({error: "Unauthorized access"});
            return;
        }

    if(!token){
        return res.status(401).json({error: "Unauthorized access"});
    }

    try {
        const decoded =  jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.id);
        req.user = user;
        return next();
    } catch (error) {
        return res.status(401).json({error: "unauthorized access"});
    }
    
}
const captainAuth = async (req, res, next) => {
    const token = req.cookies.captaintoken || req.headers.authorization?.split(' ')[1];

    if(!token){
        res.status(401).json({error: "Unauthorized access"});
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        console.log("the decoded is" ,decoded);
        const captain = await CaptainModel.findById(decoded.id);
        console.log("captain in m",captain);
        req.captain = captain;
        return next();
    }catch(error){
        return res.status(401).json({error: "Unauthorized access"});
    }

}

module.exports = {
    userAuth,
    captainAuth
};