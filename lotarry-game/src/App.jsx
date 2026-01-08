import './App.css'
import LoterryGame from './LoterryGame'
import { digitSum } from './helper'

let winCondition = (ticket) =>{
  return digitSum(ticket) === 15;
}

function App() {
  return (
    <>
    <LoterryGame n={3} winCondition={winCondition}/>  
    </>
  )
}

export default App
