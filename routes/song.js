const express = require("express")
const mongoose = require("mongoose")
const passport = require("passport")
const songs_model = require("../models/songs")
const app_users_model = require("../models/app_users")
const songsrouter = express.Router()
songsrouter.post("/create" , passport.authenticate("jwt" , {session:false}) , async (req,res) =>{
    const {name,thumbnail,track} = req.body
    if(!name || !thumbnail || !track){
        res.status(403).json({err:"insufficient data to create song"})
    }
    const artist = req.user._id
    const newSong = {name , thumbnail , track , artist}
    const createdSong = await songs_model.create(newSong)
    res.status(200).send(createdSong)
})

songsrouter.get("/get/mysongs" , passport.authenticate("jwt",{session:false}) , async (req,res) => {
   const user = req.user
   const allSongs = await songs_model.find({artist:user._id}).populate("artist")
   res.status(200).json({data:allSongs})
})

songsrouter.get("/get/artist/:artist" , passport.authenticate("jwt" ,{session:false}) , async (req,res) =>{
    const {artist} = req.params
    
    const artistData = await app_users_model.findOne({_id:artist})
    if (!artistData){
        return res.status(301).json({err:"artist does not exsist on our database"})
    }
    const songs = await songs_model.find({artist:artist})
    res.status(200).json({data:songs})
})

songsrouter.get("/get/name/:name" , passport.authenticate("jwt" , {session:false}) , async (req , res) => {
    const {name} = req.params
    const song = await songs_model.find({name:name})
    if(!song ||  song.length == 0){
        return res.status(301).json({err:"song doesnt exsist"})
    }
    console.log(song)
    res.status(200).json({data:song})
})
module.exports = songsrouter