import { Icon } from '@iconify-icon/react';
import {Howl, Howler} from 'howler';
import TextIcon from '../components/shared/TextIcon';
import TextButton from '../components/shared/TextButton';
import { Link } from 'react-router-dom';
import { useState } from 'react';
const LoggedInComponent = (props) => {
    const [soundPlayed , setSoundPlayed] = useState(null)
    const [isPlaying , setIsPlaying] = useState(false)

    function SoundPlay(){
            if(soundPlayed){
                soundPlayed.play();
                setIsPlaying(true)
                // setSoundPlayed(null)
                return 
            }
            let sound = new Howl({
            src: ["https://res.cloudinary.com/dovap8bzd/video/upload/v1753705925/myon1nh19fj1hgifuz53.mp3"],
            html5: true
            });
            sound.play();
            setSoundPlayed(sound)
            setIsPlaying(true)
        }
    function soundpause(){
        soundPlayed.pause()
        setIsPlaying(false)
    }
    function togglePlayPause(){
        if (!isPlaying){
            SoundPlay()
        }
        else{
            soundpause()
        }
    }
    return (
        <div className=" flex flex-col w-full h-screen">
            <div className='flex w-full h-5/6'>
            <div className="w-1/5 bg-gray-900 flex flex-col">
                <div className='flex justify-start mt-4 ml-12'>
                    <Icon icon="logos:spotify" width="130"/>
                </div>
                <div className='py-8'>
                    <TextIcon IconName = "fluent:home-32-filled" TextIcon = "Home"></TextIcon>
                    <TextIcon IconName = "fluent:search-20-regular" TextIcon = "Search"></TextIcon>
                    <TextIcon IconName = "fluent:library-16-regular" TextIcon = "Your Library"></TextIcon>
                    <div className='py-7'>
                        <TextIcon IconName = "fluent:add-square-multiple-16-regular" TextIcon = "Create Playlist"></TextIcon>
                        <TextIcon IconName = "fluent:heart-20-filled" TextIcon = "Liked Songs"></TextIcon>
                    </div>
                </div>
                <div className='w-1/4 space-x-1 text-gray-400 border border-2 border-gray-400 rounded-full text-semibold flex justify-center items-center ml-12 hover:text-white cursor-pointer'>
                    <div className='mt-1'>
                        <Icon icon = "fluent:globe-24-regular"></Icon>
                    </div>
                    <div>
                    English
                    </div>
                </div>
                 
            </div>
            <div className='w-4/5 h-full overflow-auto'>
                <div className='w-full h-1/6 bg-gray-900 flex justify-end space-x-4 px-10 py-10'>
                <TextButton Text = "Premium"/>
                <TextButton Text = "Support"/>
                <TextButton Text = "Download"/>
                <Link to = "/signup">
                <TextButton Text = "Sign Up"/>
                </Link>
                <div className='h-2/4 bg-white text-back font-bold text-xl rounded-full flex justify-center items-center px-5 mb-2 cursor-pointer'>
                    <button><Link to = "/login" >Log In </Link></button>
                </div>
                </div>
                 {/* <div className="content p-8 pt-0 overflow-auto bg-gray-800"> */}
                    {/* here we can put children */}
                   {props.children}  
                {/* </div> */}
            </div>
            </div>
            <div className='w-full h-1/6 bg-gray-900'>
            <div className="w-full h-full bg-black bg-opacity-30 text-white flex items-center px-4">
                    <div className="w-1/4 flex items-center">
                        <img
                            src={"https://s.yimg.com/fz/api/res/1.2/r54NLL7D0JhBZwTuze__rA--~C/YXBwaWQ9c3JjaGRkO2ZpPWZpbGw7aD0yMjA7cT04MDt3PTMzMA--/https://s.yimg.com/zb/imgv1/8c395e6d-b7b8-3ec2-b4f3-76448c85a8bb/t_500x300"}
                            alt="currentSongThumbail"
                            className="h-14 w-14 rounded"
                        />
                        <div className="pl-4">
                            <div className="text-sm hover:underline cursor-pointer">
                                song test 1
                            </div>
                            <div className="text-xs text-gray-500 hover:underline cursor-pointer">
                                enrique
                            </div>
                        </div>
                    </div>
                    <div className="w-1/2 flex justify-center h-full flex-col items-center">
                        <div className="flex w-1/3 text-4xl justify-between items-center">
                            {/* controls for the playing song go here */}
                            <Icon
                                icon="ph:shuffle-fill"
                                // fontSize={80}
                                width={45} height={45}
                                className="cursor-pointer text-gray-500 hover:text-white"
                            />
                            <Icon
                                icon="mdi:skip-previous-outline"
                                // fontSize={45}
                                width={45} height={45}
                                className="cursor-pointer text-gray-500 hover:text-white"
                            />
                            <Icon
                                icon=
                                    {!isPlaying
                                        ? "ic:baseline-play-circle"
                                        : "ic:baseline-pause-circle"}
                                // fontSize={50}
                                className="cursor-pointer text-gray-500 hover:text-white"
                                width={60} height={60}
                                onClick={togglePlayPause}
                            />
                            <Icon
                                icon="mdi:skip-next-outline"
                                // fontSize={45}
                                width={45} height={45}
                                className="cursor-pointer text-gray-500 hover:text-white"
                            />
                            <Icon
                                icon="ic:twotone-repeat"
                                // fontSize={45}
                                
                                className="cursor-pointer text-gray-500 hover:text-white"
                            />
                        </div>
                        {/* <div>Progress Bar Here</div> */}
                    </div>
                    <div className="w-1/4 flex justify-end pr-4 space-x-4 items-center">
                        <Icon
                            icon="ic:round-playlist-add"
                            fontSize={80}
                            className="cursor-pointer text-gray-500 hover:text-white"
                            // onClick={() => {
                                // setAddToPlaylistModalOpen(true);
                            // }}
                        />
                        <Icon
                            icon="ph:heart-bold"
                            fontSize={25}
                            className="cursor-pointer text-gray-500 hover:text-white"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoggedInComponent