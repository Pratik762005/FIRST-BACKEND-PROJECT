import './App.css'
import {Routes, Route} from 'react-router-dom'
import Home from './components/Home';
import Login from './components/Login';
import Final from './components/Final';
import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement, incrementByAmount } from './Redux_Store/reducer';


function App() {
 
  const counter =useSelector((state: any) => state.counter)
  const dispatch= useDispatch();

  return (
    <>
    <div>Counter:{counter}</div>
    <button onClick={()=>{dispatch(increment())}}>increase</button>
    <button onClick={()=>{dispatch(decrement())}}>decrease</button>
    <button onClick={()=>{dispatch(incrementByAmount(5))}}>increase 5</button>
      <Routes> 
            <Route path='/' element={<Home />} />
            <Route path='/Login' element={<Login />} />
            <Route path='/Final/:id' element={<Final />} />
      </Routes>
    </>
  )
}

export default App
