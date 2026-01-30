import React ,{useState}from 'react'


function App() {
  const [color,setcolor]=useState("white")
  return (
    <div>
      <h1>color-Picker</h1>
      <button onClick={()=>setcolor("red")}>Red</button>
      <button onClick={()=>setcolor("green")}>Green</button>
      <button onClick={()=>setcolor("blue")}>Blue</button>
      <div className='bgchange' style={{backgroundColor:color}}></div>
      
    </div>
  )
}

export default App
