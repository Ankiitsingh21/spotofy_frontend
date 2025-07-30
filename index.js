const express = require("express");
const app = express()
const port = 3000;
const mongoose = require("mongoose");
const passport  = require("passport");
const app_users_model = require("./models/app_users");
const authRoutes = require("./routes/auth");
const songsrouter = require("./routes/song");
const cors = require("cors")
const playListrouter = require("./routes/playlist");

app.use(express.json())
const JwtStrategy = require('passport-jwt').Strategy,
    ExtractJwt = require('passport-jwt').ExtractJwt;
require("dotenv").config();

//database connection 
mongoose.connect(
  `mongodb+srv://piyushyadav:${encodeURIComponent(process.env.mongo_password)}@cluster0.zzodt.mongodb.net/spotifyDB?retryWrites=true&w=majority&authSource=admin`
).then(() => {
  console.log("Connected to MongoDB Atlas");
}).catch((err) => {
  console.error("Connection error:", err);
});

//passport setup
const opts = {};
opts.jwtFromRequest = ExtractJwt.fromAuthHeaderAsBearerToken();
opts.secretOrKey = 'secret';

passport.use(new JwtStrategy(opts, async function (jwt_payload, done) {
    try {
        const user = await app_users_model.findOne({ id: jwt_payload.sub }); // no callback here
        if (user) {
            return done(null, user);
        } else {
            return done(null, false);
        }
    } catch (err) {
        return done(err, false);
    }
}));

app.use(cors());
app.use("/auth",authRoutes)
app.use("/song",songsrouter)
app.use("/playlist" , playListrouter)





app.listen(port)