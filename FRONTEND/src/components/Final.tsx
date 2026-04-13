import axios from 'axios';
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

function Final() {
    const [message, setMessage] = useState("don't have message yet")
    const [email, setEmail] = useState('random@gmail.com')
    const [password, setPassword] = useState('1234')
    const {id} = useParams();

useEffect(()=>{
  axios.post('/first_Page/final', {id:id})
    .then((response)=> {
        console.log(response.data)
      setMessage(response.data.message) 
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