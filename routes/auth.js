const express = require("express");
const app_users_model = require("../models/app_users");
const bcrypt = require("bcrypt");
const { getToken } = require("../utils/helpers");
const router = express.Router();

//POST req to register the new users
router.post("/register" , async (req,res) => {
    const { email , password , firstName , lastName , userName} = req.body

    const user = await app_users_model.findOne({email:email})

    if(user){
        res.status(403.).json({error:"user already exsist with same email"})
    }
    const hashedPassword = await bcrypt.hash(password , 10)
    const newUserData = {email , password:hashedPassword , firstName , lastName , userName}
    const newUser = await app_users_model.create(newUserData)
    const token = await getToken(email , newUser)
    
    const userToReturn = {...newUser.toJSON(),token}
    delete userToReturn.password

    res.status(200).json(userToReturn)
    
})

router.post("/login" , async ( req , res ) => {
    const {email , password} = req.body
    const user  = await app_users_model.findOne({email:email})

    if(!user){
        return res.status(403).json({message:"invalid email"})
    }
    const response = await bcrypt.compare(password , user.password)
    if(!response){
        return res.status(403).json({message:"invalid password"})

    }
    const token = await getToken(email , user)
    const userToReturn = {...user.toJSON(),token}
    delete userToReturn.password
    return res.status(200).json(userToReturn)
})

module.exports = router