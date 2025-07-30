import { Icon } from '@iconify-icon/react';
import TextInput from '../components/shared/textInput';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { UauthenticatedPostrequest } from "../utils/ServerHelper.js"
import { useCookies } from 'react-cookie';
const LoginComponent  = () => {
  const [email , setEmail] = useState("")
  const [password , setPassword] = useState("")
  const [cookies , setCookie]  = useCookies(["token"])
  const navigate = useNavigate()
  async function LogIn (){
    const data = {email , password}
    const response = await UauthenticatedPostrequest("/auth/login" , data)
    if(!response){
        alert("failure")
        return 
      }
      console.log(response)
      const token = response.token
      const date = new Date()
      date.setDate(date.getDate() + 30)
      setCookie("token" , token , {path:"/" , expires:date})
      alert("success")
      navigate("/home")
      return response
    } 
    return (
        <div className="h-full w-full flex flex-col items-center">
          <div className='logo w-full border-b  p-4 border-gray-300 flex justify-center'>
            <Icon icon="logos:spotify" width="160"/>
          </div>
          <div className='w-1/4 py-10 flex flex-col items-center justify-center'>
              <div className='font-bold mb-12 text-lg'>
                  To Continue , Log Into Spotify
              </div>
              <TextInput label = "Email or username" 
                        placeholder ="Email or username"
                        className = "my-4"
                        value = {email}
                        setValue = {setEmail}>
              </TextInput>
              <TextInput label = "Password" 
                         placeholder = "Password"
                         className = "my-4"
                         value = {password}
                         setValue = {setPassword}></TextInput>
              <div className='w-full flex justify-end mt-3'>           
              <button className='bg-green-400 font-semibold p-3 px-5 rounded-full' onClick={LogIn}>LOG IN</button> 
              </div>
              <div className='w-full mt-2 border-b  p-4 border-gray-300'></div> 
               <div className='w-full font-bold mt-6 text-xl flex justify-center'>
                  Dont Have An Account ?
              </div>
              <div>
                  <button className='w-full flex justify-center p-3 mt-4 font-semibold text-gray-700 text-lg px-28 border-2 border-gray-300 rounded-full'><Link to = "/signup">Sign Up For Spotify</Link></button>
              </div>         
          </div>
        </div>
    )
}
export default LoginComponent