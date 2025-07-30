import { Icon } from '@iconify-icon/react';
import TextInput from '../components/shared/textInput';
import { Link  , useNavigate } from 'react-router-dom';
import { useCookies } from 'react-cookie';
import { useState } from 'react';
import { UauthenticatedPostrequest } from "../utils/ServerHelper.js"
const SignUpComponent  = () => {
    const [email , setEmail] = useState("")
    const [confirmemail , setConfirmEmail] = useState("")
    const [userName , setUserName] = useState("")
    const [password , setPassword] = useState("")
    const [firstName , setFirstName] = useState("")
    const [lastName , setLastName] = useState("")
    const [cookies , setCookie]  = useCookies(["token"])
    const navigate = useNavigate()
    async function signup(){
       if(email != confirmemail){
        alert("email doesnt match enter the matching email")
        return 
       }
       const data = {email , password , firstName , lastName , userName}
       const response = await UauthenticatedPostrequest("/auth/register" , data)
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
              <div className='font-bold mb-12 text-2xl'>
                  Sign up free to start listening
              </div>
              <TextInput label = "Enter Email Address" 
                        placeholder ="Enter Email Address"
                        className = "my-4"
                        value = {email}
                        setValue = {setEmail}>
              </TextInput>
              <TextInput label = "Enter Email Address To Confirm" 
                        placeholder ="Enter Email Address To Confirm"
                        className = "my-4"
                        value = {confirmemail}
                        setValue = {setConfirmEmail}>
              </TextInput>
               <TextInput label = "UserName" 
                        placeholder ="Enter UserName"
                        className = "my-4"
                        value = {userName}
                        setValue = {setUserName}>
              </TextInput>
              <TextInput label = "Enter A Strong Passowrd" 
                         placeholder = "Enter A Strong Passowrd"
                         className = "my-4"
                         value = {password}
                         setValue = {setPassword}></TextInput>
               <div className='w-full flex space-x-8'>          
              <TextInput label = "FisrtName" 
                         placeholder = "Enter Fisrt Name"
                         className = "my-4"
                         value = {firstName}
                        setValue = {setFirstName}></TextInput>
               <TextInput label = "LastName" 
                         placeholder = "Enter Last Name"
                         className = "my-4"
                         value = {lastName}
                         setValue = {setLastName}></TextInput>          
                </div>                   
              <div className='w-full flex justify-center mt-3'>           
              <button className='bg-green-400 font-semibold p-3 px-10 rounded-full' onClick={signup}>SIGN UP</button> 
              </div>
              <div className='w-full mt-2 border-b  p-4 border-gray-300'></div> 
               <div className='w-full font-bold mt-6 text-xl flex justify-center'>
                  Already Have An Accout ?
              </div>
              <div>
                <button className='w-full flex justify-center p-3 mt-4 font-semibold text-gray-700 text-lg px-28 border-2 border-gray-300 rounded-full'>
                    <Link to = "/login">
                         Login Instead
                    </Link>
                </button>
              </div>         
          </div>
        </div>
    )
}
export default SignUpComponent