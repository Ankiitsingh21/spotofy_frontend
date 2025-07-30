const mongoose = require("mongoose");

const app_users_schema = new mongoose.Schema({
    firstName:{
        type:String,
        required:true
    },
    password:{
        type:String
    },
    lastName:{
        type:String,
        required:false
    },
    email:{
        type:String,
        required:true
    },
    userName:{
        type:String,
        required:true
    },
    likedSong:{
        type:String,
        default:""
    },
    likedArtist:{
        type:String,
        default:""
    },
    likedPlaylist:{
        type:String,
        default:""
    }
})

const app_users_model = mongoose.model("app_users" ,app_users_schema)
module.exports = app_users_model