import axios from 'axios';
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

function Home() {
     const [message, setMessage] = useState([])

useEffect(()=>{
  axios('/first_Page/Homepage')
    .then((response)=> {
      setMessage(response.data.message) 
})
    
}, []);
  return (
    <>
    <div>{message}</div>
    <Link to={'/login'}> <button>Login</button> </Link>
    </>
  )
}

export default Home;