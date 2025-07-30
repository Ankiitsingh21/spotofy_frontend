const mongoose = require("mongoose")

const songs_schema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    thumbnail:{
        type:String,
        required:true
    },
    track:{
        type:String,
        required:true
    },
    artist:{
        type:mongoose.Types.ObjectId,
        ref:"app_users"
    }
})

const songs_model = mongoose.model("songs" , songs_schema)

module.exports = songs_model