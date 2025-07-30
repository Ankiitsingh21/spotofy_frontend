const mongoose = require("mongoose")
const playlists_schema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    thumbnail:{
        type:String,
        required:true
    },
    owner:{
        type:mongoose.Types.ObjectId,
        ref:"app_users"
    },
    songs:[{
        type:mongoose.Types.ObjectId,
        ref:"songs"
    }],
    collaborators:[{
        type:mongoose.Types.ObjectId,
        ref:"app_users"
    }]

})

const playlistModel = mongoose.model("playlists"  , playlists_schema)
module.exports = playlistModel;