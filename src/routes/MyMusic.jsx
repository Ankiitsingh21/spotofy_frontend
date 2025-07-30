import { Icon } from '@iconify-icon/react';
import {Howl, Howler} from 'howler';
import TextIcon from '../components/shared/TextIcon';
import TextButton from '../components/shared/TextButton';
import { Link  , useNavigate} from 'react-router-dom';
import TextInput from '../components/shared/textInput';
import CloudinaryUpload from '../components/shared/CloudinaryUpload';
import { useState  , useEffect} from 'react';
import { makeAuthenticatedGETRequest} from '../utils/ServerHelper';
import SingleSongComponenet from '../components/shared/SingleSongCard';
import SingleSongCard from '../components/shared/SingleSongCard';
import LoggedInComponent from '../container/LoggedInContainer';

const MyMusicComponent = () => {
    const [songData , setsongData] = useState([])
    const [soundPlayed , setSoundPlayed] = useState(null)
    const navigate = useNavigate()
    useEffect(() => {
        async function getData() {
            const response = await makeAuthenticatedGETRequest("/song/get/mysongs")
            console.log(response.data)
            setsongData(response.data)
        }
        getData();
    } , [])

    function SoundPlay(src){
        if(soundPlayed){
            soundPlayed.stop();
            setSoundPlayed(null)
            return 
        }
        let sound = new Howl({
        src: [src],
        html5: true
        });
        setSoundPlayed(sound)
        sound.play();
    }
    
    return (
        <LoggedInComponent>                
            <div className='w-full h-full overflow-auto bg-gray-800 space-y-7 p-4'>
                {Array.isArray(songData)?
                    songData.map((item) =>{
                    return <SingleSongComponenet item = {item} setSound = {SoundPlay}/>
                    }):
                <div></div>
                }
            </div>
        </LoggedInComponent>

    )
}
export default MyMusicComponent