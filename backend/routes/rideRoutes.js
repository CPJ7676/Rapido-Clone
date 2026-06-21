const express = require('express');
const router = express.Router();
const { body, query } = require('express-validator');
const rideController = require('../controllers/rideController');
const auth = require('../middleware/auth');

router.post('/create',
    auth.userAuth,
    body('pickup').isString().isLength({ min: 3 }).withMessage('Invalid pickup address'),
    body('destination').isString().isLength({ min: 3 }).withMessage('Invalid destination address'),
    body('vehicleType').isString().isIn([ 'bike' ]).withMessage('Invalid vehicle type'),
    rideController.createRide
)

router.get('/get-fare',
    auth.userAuth,
    query('pickup').isString().isLength({ min: 3 }).withMessage('Invalid pickup address'),
    query('destination').isString().isLength({ min: 3 }).withMessage('Invalid destination address'),
    rideController.getFare
)

router.post('/confirm',
    auth.captainAuth,
    body('rideId').isMongoId().withMessage('Invalid ride id'),
    rideController.confirmRide
)

router.get('/start-ride',
    auth.captainAuth,
    query('rideId').isMongoId().withMessage('Invalid ride id'),
    query('otp').isString().isLength({ min: 6, max: 6 }).withMessage('Invalid OTP'),
    rideController.startRide
)

router.post('/end-ride',
    auth.captainAuth,
    body('rideId').isMongoId().withMessage('Invalid ride id'),
    rideController.endRide
)

router.post('/cancel',
    auth.userAuth,
    body('rideId').isMongoId().withMessage('Invalid ride id'),
    rideController.cancelRide
)

router.get('/my',
    auth.userAuth,
    rideController.listUserRides
)

router.get('/captain/my',
    auth.captainAuth,
    rideController.listCaptainRides
)

router.get('/pending',
    auth.captainAuth,
    rideController.listPendingRides
)

router.get('/:rideId',
    auth.userAuth,
    rideController.getRideById
)

module.exports = router;