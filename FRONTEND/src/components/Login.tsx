import axios from 'axios';
import { useEffect, useState, type FormEvent } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setMessage } from '../Redux_Store/reducer';

function Login() {
       const message =useSelector((state: any) => state.message)
  const dispatch= useDispatch();
     const [email, setEmail] = useState('')
     const [password, setPassword] = useState('')
     const navigate = useNavigate()

const login_page_message=async()=> {
 axios.get('https://first-backend-project-three.vercel.app/first_Page/Loginpage/greeting')
 .then((response)=> {
      dispatch(setMessage(response.data.message)) 
 })
}

useEffect(()=>{
    login_page_message()
}, []);

const Submitted = async(e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    axios.post('/first_Page/Loginpage', {email: email, password: password})
    .then((response)=>{
        if(response.data.message === "Please fill all fields ⚠️") {
            dispatch(setMessage(response.data.message ))
        }
        else if(response.data.message === "Login successful ✅") {
            dispatch(setMessage(response.data.message ))
            setTimeout(() => {
                 navigate(`/Final/${response.data.id}`)
            },3000);
           
        }
        else{
            dispatch(setMessage(response.data.message))
        }
       
    })
    .catch((error)=>{
        console.log(error.message)
    })

}




  return (
    <>
    <form onSubmit={(e)=>Submitted(e)}>
        <div>{message}</div>
      <input type="email" className="email" placeholder='email' onChange={(e)=>setEmail(e.target.value)} value={email} required/>
      <input type="password" className="password" placeholder='password' onChange={(e)=>setPassword(e.target.value)} value={password} required/>
      <button>Submit</button>
    </form>
    </>
    
  )
}

export default Login;