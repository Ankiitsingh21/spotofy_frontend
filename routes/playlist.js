const express = require("express")
const passport = require("passport")
const playlistModel = require("../models/playlists")
const app_users_model = require("../models/app_users")

const playListrouter = express.Router()

playListrouter.post("/create" , passport.authenticate("jwt" , {session:false}) , async (req,res) =>{
    const currentUser = req.user
    const {name , thumbnail , songs} = req.body
    if(!name || !thumbnail || !songs){
        res.status(301).json({err:"please fill in the details"})
    }
    const playListData = {name , thumbnail , songs , owner:currentUser._id , collaborators:[]}
    const playList = await playlistModel.create(playListData)
    res.status(200).json(playList)
})
playListrouter.get("/get/playlistid/:playlistid" , passport.authenticate("jwt" , {session:false}) , async (req,res) =>{
    const playListId = req.params.playlistid
    const playList = await playlistModel.find({_id:playListId})
    if(!playList){
        res.status(301).json({err:"invalid playlist id"})
    }
    res.status(200).json(playList)
})
//get all the playlist made by an artist
playListrouter.get("/get/artist/:artistId" , passport.authenticate("jwt" , {session:false}) , async(req,res) => {
   const {artistId} = req.params
   const artist = await app_users_model.findOne({_id:artistId})
   if (!artist){
    res.status(403).json({data:"artist does not exsist"})
   }
   const playlist = await playlistModel.find({owner:artistId})
   res.status(200).json(playlist)
})
playListrouter.post("/add/song" , passport.authenticate("jwt" , {session:false}) , async (req,res) => {
    const currentUser = req.user
    const {songId , playListId} = req.body
    const playlist = await playlistModel.findOne({_id:playListId})
    if (!playlist){
        res.status(400).json({err:"playlist doesnt exsist"})
    }
    if(!playlist.owner.equals(currentUser._id) && !playlist.collaborators.includes(currentUser._id)){
        res.status(400).json({err:"not allowed"})
    }
    playlist.songs.push(songId)
    await playlist.save()
    res.status(200).json(playlist)
})
module.exports = playListrouter