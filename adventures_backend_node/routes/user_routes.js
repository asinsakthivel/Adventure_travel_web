const express = require("express");
const { loginUser, createUser, getAllUsers, getUserById } = require("../controller/user_controller");

const router = express.Router();

router.post("/register", createUser); 
router.post("/login", loginUser); 
router.get("/users", getAllUsers); 
router.get("/users/:id", getUserById); 

module.exports = router;
