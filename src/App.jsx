import { BrowserRouter , Router , Route, Routes, Navigate } from "react-router-dom";
import LoginComponent from "./routes/Login";
import SignUpComponent from "./routes/SignUp";
import HomeComponent from "./routes/Home";
import './index.css'; 
import { useCookies } from "react-cookie";
import UploadSongHomeComponent from "./routes/UploadSong";
import MyMusicComponent from "./routes/MyMusic";
import { useState } from "react";
import songContext from "../context/songContext";



function App() {
  const [currentSong , setCurrentSong] = useState(null)
  const [cookies , setCookie]  = useCookies(["token"])
  return (
    <div className="w-screen h-screen font-poppins">
      <BrowserRouter>{ cookies.token?(
        <songContext.Provider value = {{currentSong , setCurrentSong}}>
        <Routes>
          <Route path = "/home" element = { <HomeComponent/>}></Route>
          <Route path = "/upload" element = { <UploadSongHomeComponent/>}></Route>
          <Route path = "/mymusic" element = { <MyMusicComponent/>}></Route>
          <Route path = "*" element = {<Navigate to = "/home"/>}/>
        </Routes>
        </songContext.Provider>):(
          <Routes>
          <Route path = "/home" element = { <HomeComponent/>}></Route>
          <Route path="/login" element = {<LoginComponent/>}></Route>
          <Route path ="/signup" element = {<SignUpComponent/>}></Route>
          <Route path = "*" element = {<Navigate to = "/home"/>}/>
          </Routes>
        ) 
          }
      </BrowserRouter>
    </div>
  );
}
 
export default App;
