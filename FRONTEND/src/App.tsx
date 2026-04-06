import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState([])

useEffect(()=>{
  fetch('/first_Page/message')
    .then((response)=> response.json())
    .then((data)=>{
      console.log(data);
      setMessage(data.message);
    });
}, []);



  return (
    <>
    <h1>this my first project</h1>
    <h1>{message}</h1>
    </>
  )
}

export default App
