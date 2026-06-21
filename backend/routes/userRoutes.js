const express = require('express');
const router = express.Router();
const { body } = require("express-validator");
const UserModel = require('../models/user');
const userController = require('../controllers/userController');
const auth = require('../middleware/auth');
router.post('/signup',
    [
    body("email")
      .isEmail()
      .withMessage("Invalid Email"),
    body("fullname.firstname")
      .isLength({ min: 3 })
      .withMessage("First name must be at least 3 characters long"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long"),
  ],
  userController.signupUser
);

router.post('/login',
    [
        body("email")
        .isEmail()
        .withMessage("Invalid Email"),
        body("password")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters long"),
    ],
    userController.loginUser
);
router.get('/profile',auth.userAuth,userController.getUserProfile);
router.get('/logout', auth.userAuth, userController.logoutUser);
module.exports = router;