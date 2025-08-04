import { useState } from 'react'
import './App.css'

function App() {
  let [counter, setCounter] = useState(0)
  let [value,setValue] = useState()

  const handleSubmit = () =>{
    console.log('value',value)
  }

  const AddValue = () =>{
    if(counter===Number(value)) counter--
     setCounter(counter+1)
     console.log("Value Added",counter);
  }

  const RemoveValue = () => {
  
    setCounter(counter-1)
    if(counter==0) setCounter(counter++)
    console.log("Value Removed",counter);
  }

  return (
    <>
      <h1>Simple Counter 💖</h1>
      <br/>
      <h2>Counter Value : {counter}</h2>
      <br/>
      <button 
      onClick={AddValue}
      >Add Value</button>
      <br/>
      <br/>
      <button
      onClick={RemoveValue}
      >Remove Value</button>
      <br/>
      <br/>
      <input type='Number'
      onChange={(e)=>
      setValue(e.target.value)}
      />
      <br/>
      <button
      onClick={handleSubmit}
      >Submit please</button>
    </>
  )
}

export default App
