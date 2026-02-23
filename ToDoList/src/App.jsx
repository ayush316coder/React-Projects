
import './App.css'
import EventToDo from './EventToDo'
import EventTodo from './EventToDo'
import Counter from './Counter'
import { useEffect } from 'react'
function App() {
  useEffect(()=>{console.log("Welcome")},[]);
  useEffect(()=>{console.log("Count updated")},[Counter])
  return (
    <>
     <Counter/>
    </>
  )
}

export default App