const express = require("express");
const {registerUser ,loginUser, currentUser } = require("../controllers/userController");//import
const validateToken = require("../middleware/validateTokenHandler");


const router = express.Router(); // <-- capital R

router.post("/register", registerUser);

router.post("/login",loginUser);

router.get("/current", validateToken , currentUser);

module.exports = router; // don't forget to export the router
