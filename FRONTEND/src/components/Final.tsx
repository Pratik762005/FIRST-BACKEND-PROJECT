import axios from 'axios';
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { setMessage } from '../Redux_Store/reducer';

function Final() {
      const message =useSelector((state: any) => state.message)
  const dispatch= useDispatch();
    const [email, setEmail] = useState('random@gmail.com')
    const [password, setPassword] = useState('1234')
    const {id} = useParams();

useEffect(()=>{
  axios.post('https://first-backend-project-three.vercel.app/first_Page/final', {id:id})
    .then((response)=> {
        console.log(response.data)
      dispatch(setMessage(response.data.message)) 
      setEmail(response.data.email) 
      setPassword(response.data.password) 
})
    
}, []);
  return (
    <>
    <div>{message}</div>
    <div>email is:{email} & password is:{password}</div>
    </>
    
  )
}

export default Final;