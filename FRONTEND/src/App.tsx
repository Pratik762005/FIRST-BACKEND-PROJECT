import './App.css'
import {Routes, Route} from 'react-router-dom'
import Home from './components/home';
import Login from './components/Login';
import Final from './components/Final';


function App() {
 



  return (
    <>
      <Routes> 
            <Route path='/' element={<Home />} />
            <Route path='/Login' element={<Login />} />
            <Route path='/Final/:id' element={<Final />} />
      </Routes>
    </>
  )
}

export default App
