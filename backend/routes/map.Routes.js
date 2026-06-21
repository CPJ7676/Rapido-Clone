const express = require('express');
const router = express.Router();
const { query } = require('express-validator');
const auth = require('../middleware/auth');
const mapController = require('../controllers/map.Controller');
router.get('/get-coordinates',
    query('address').isString().isLength({ min: 3 }),
    auth.userAuth,
    mapController.getCoordinates
);
router.get('/get-distance-time',
    query('pickup').isString().isLength({ min: 3 }),
    query('destination').isString().isLength({ min: 3 }),
    auth.userAuth,
    mapController.getDistanceTime
);

router.get('/get-suggestions',
    query('input').isString().isLength({ min: 3 }),
    auth.userAuth,
    mapController.getSuggestions
)

module.exports = router;