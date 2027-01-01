import axios from 'axios';
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { setMessage } from '../Redux_Store/reducer';

function Home() {
     const message =useSelector((state: any) => state.message)
  const dispatch= useDispatch();

useEffect(()=>{
  axios.get('/first_Page/Homepage')
    .then((response)=> {
      console.log(response.data.message)
      dispatch(setMessage(response.data.message)) 
})
    .catch((error) => {
      console.error('Failed to load homepage message:', error);
    });
}, [dispatch]);
  return (
    <>
    <div>{message}</div>
    <Link to={'/login'}> <button>Login</button> </Link>
    </>
  )
}

export default Home;