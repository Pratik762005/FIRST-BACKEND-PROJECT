import axios from 'axios';
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { setMessage } from '../Redux_Store/reducer';

function Home() {
     const message =useSelector((state: any) => state.message)
  const dispatch= useDispatch();

useEffect(()=>{
  axios('/first_Page/Homepage')
    .then((response)=> {
      dispatch(setMessage(response.data.message)) 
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