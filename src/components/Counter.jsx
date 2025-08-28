import React, { useState } from 'react'
import './Counter.css'

const Counter = () => {
  const [state, setConter]= useState(0)
  const increase=()=>{setConter(state+1)}
  const reset=()=>{setConter(0)}
  return (
    <div className="counter-card">
      <h3>Now Counter is {state}.</h3>
      <button onClick={increase} style={{ marginLeft: "10px", background: "#3678f4ff" }}>Click Me</button>
      <button onClick={reset} style={{ marginLeft: "10px", background: "#f44336" }}>Reset</button>
    </div>
  )
}

export default Counter
