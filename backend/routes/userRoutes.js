// imports
const express = require("express");

// instantiating Router from express package
const router = express.Router(); // ab router ke pass express.Router() method ki saktiyaan hai 

// controller functions
const {signupUser,loginUser} = require("../controllers/userController")


// login route
router.post("/login",loginUser);

// signup route
router.post("/signup",signupUser);


module.exports = router;