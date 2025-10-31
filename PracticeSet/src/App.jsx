import { useState } from 'react'
import './App.css'
// import Skills from './components/Skills'
import Clock from './components/Clock'

function App() {
  // const [val, setVal] = useState("")



  // const [name, setName] = useState("")
  // const [password, setPass] = useState("")
  // const [email, setEmail] = useState("")



  const [color, setColor] = useState('gray')
  

  return (
    <>
    {/* <h1>Get input feild value</h1>
    <input type="text" value={val} onChange={(event) => setVal(event.target.value)} placeholder='Enter Something' />
    <h1>{val}</h1>
    <button onClick={() => setVal('')}>Clear Value</button> */}


    {/* <h1>Controller Component</h1>
    <form action="" method='get'>
      <input type="name" value={name} onChange={(e) => setName(e.target.value)} placeholder='Enter name' />
      <br />
      <input type="password" value={password} onChange={(e) => setPass(e.target.value)}  placeholder='Enter Password' />
      <br />
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}  placeholder='Enter Email' />
      <br />
      <button>Submit</button>
      <button onClick={() => {setName(''); setPass(''); setEmail('')}}>Clear</button>
   

    <h3>{name}</h3>

    <h3>{password}</h3>

    <h3>{email}</h3>
     </form> */}



     {/* <h1>Handle CheackBoxes</h1>
     <Skills /> */}

     <h1>Digital Clock</h1>
     <Clock color = {color}/>
     <select onChange={(e) => setColor(e.target.value)}>
      <option value="gray">Gray</option>
      <option value="red">Red</option>
      <option value="green">Green</option>
      <option value="orange">Orange</option>
      <option value="yellow">Yellow</option>
     </select>
    </>
  )
}

export default App
