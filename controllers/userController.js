const asyncHandler = require("express-async-handler");
const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// @description Register a user
// @route POST /api/user/register
// @access public
const registerUser = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        res.status(400);
        throw new Error("All fields are mandatory !!!");
    }

    // check if user already exists
    const userAvailable = await User.findOne({ email });
    if (userAvailable) {
        res.status(400);
        throw new Error("User already registered !!!");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("Hashed Password:", hashedPassword);

    // Add try-catch around User.create()
    try {
        console.log("About to create user..."); // Debug line
        
        const user = await User.create({
            username,
            email,
            password: hashedPassword,
        });
        
        console.log(`User created ${user}`);
        
        return res.status(201).json({
            _id: user._id,
            email: user.email,
        });
        
    } catch (error) {
        console.log("❌ USER CREATION FAILED:", error.message); // This will show the exact error!
        res.status(400);
        throw new Error(`User creation failed: ${error.message}`);
    }
});



// @description login a user
// @route POST /api/user/login
// @acccess public
const loginUser = asyncHandler(async  (req, res) => {

    const {email , password} = req.body;
    if(!email || !password){
        res.status(400);
        throw new Error("All fields are mandatory !!!");
    }

    const user = await User.findOne({email}); //wether user is present or not 

    //compare password with hashed password 
    if(user && (await bcrypt.compare(password, user.password))){
        const accessToken = jwt.sign({
            user: {
                username: user.username,
                email: user.email,
                id: user.id,

            },
        },
        process.env.ACCESS_TOKEN_SECERT,
        {expiresIn: "15m"}

    );
        res.status(200).json({accessToken});
    }
    else{
        res.status(401)
        throw new Error ("email or password is not valid");
    }
   
});

// @description  current user info
// @route POST /api/user/current
// @acccess private
const currentUser = asyncHandler(async (req, res) => {
    res.json(req.user);
});

module.exports = {registerUser , loginUser , currentUser };
















    




