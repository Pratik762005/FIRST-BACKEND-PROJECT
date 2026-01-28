import { useState } from 'react'
import './App.css'

function App() {
  const [jokes, setJokes] = useState([])

  return (
    <>


    <h1>this my first project</h1>



   {
    jokes.map((joke)=>{
      <div key={joke}>
          <h3></h3>

      </div>
    })
   }
    </>
  )
}

export default App
