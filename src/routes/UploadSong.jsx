import { Icon } from '@iconify-icon/react';
import TextIcon from '../components/shared/TextIcon';
import TextButton from '../components/shared/TextButton';
import { Link  , useNavigate} from 'react-router-dom';
import TextInput from '../components/shared/textInput';
import CloudinaryUpload from '../components/shared/CloudinaryUpload';
import { useState } from 'react';
import { makeAuthenticatedPOSTRequest } from '../utils/ServerHelper';
import LoggedInComponent from '../container/LoggedInContainer';

const UploadSongHomeComponent = () => {
    const [name , setSongName] = useState("")
    const [thumbnail , setThumbnail] = useState("")
    const [songUrl , setSongUrl] = useState("")
    const [uploadedSongFilename , setUploadedSongFilename] = useState("")
    const navigate = useNavigate()
    console.log(window)
    console.log(window.cloudinary)
    async function SubmitSong(){
        const data  = {name ,  thumbnail , track:songUrl}
        const response = await makeAuthenticatedPOSTRequest("/song/create" , data)
        if(response.err){
            alert("song not uploaded some error happened")
            return
        }
        console.log(response)
        alert("success")
        navigate("/home")
        return 
    }
    return (
          <LoggedInComponent>
                <div className='w-full h-full overflow-auto bg-gray-800 space-y-7'>
                    <div className='w-2/3 flex space-x-3 mt-20 ml-20'>
                        <TextInput label = "Name" placeholder = "Name" value={name} setValue ={setSongName} ></TextInput>
                        <TextInput label = "Thumbnail" placeholder = "Thumbnail" value={thumbnail} setValue ={setThumbnail}></TextInput>
                    </div>
                    <div className='ml-20'>
                        {uploadedSongFilename
                        ?(<div className='bg-white rounded-full w-1/3 p-3'>
                            {uploadedSongFilename.substring(0,30)}
                         </div>)
                        :(<CloudinaryUpload setUrl = {setSongUrl} setName = {setUploadedSongFilename}/>)
                        }       
                    </div>
                    <div className='bg-white p-3 w-40 rounded-full cursor-pointer ml-20 font-semibold' onClick={SubmitSong}>
                        Submit Song
                    </div>
                </div>
            </LoggedInComponent>
            
    )
}
export default UploadSongHomeComponent