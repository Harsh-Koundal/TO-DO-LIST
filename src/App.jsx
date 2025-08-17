import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ToDoList/>
    </>
  )
}
import ToDoList from './to-do-list'

export default App
