const express = require('express');
const router = express.Router();
const captainController = require('../controllers/captainController');
const auth = require('../middleware/auth');
const {body} = require('express-validator');


router.post('/signup',
    [
        body('fullname.firstname')
        .isLength({ min: 3 })
        .withMessage('First name must be at least 3 characters long'),
        body('fullname.lastname')
        .isLength({ min: 3 })
        .withMessage('Last name must be at least 3 characters long'),
        body('email')
        .isEmail()
        .withMessage('Invalid Email'),
        body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long'),
        body('vehicle.color')
        .isLength({ min: 3 })
        .withMessage('Vehicle color must be at least 3 characters long'),
        body('vehicle.type')
        .isIn(['bike'])
        .withMessage('Invalid vehicle type'),
        body('vehicle.numberPlate')
        .isLength({ min: 6 })
        .withMessage('Vehicle number plate must be at least 6 characters long'),
        body('vehicle.capacity')
        .isInt({ min: 1 })
        .withMessage('capacity must be atleast 1')
    ],
    captainController.signupCaptain
);
router.post('/login',
    [
        body('email')
        .isEmail()
        .withMessage('Invalid Email'),
        body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
    ],
    captainController.loginCaptain
);
router.get('/profile',auth.captainAuth,captainController.getCaptainProfile);
router.get('/logout', auth.captainAuth,captainController.logoutCaptain);
module.exports = router;