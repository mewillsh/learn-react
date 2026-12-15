import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [joke,setJoke] = useState([])
  useEffect(()=>{
    axios.request("/api/jokes")
    .then((result)=>setJoke(result.data))
    .catch((error)=>console.log(`Request Error :- ${error}`))
  },[])
  return (
    <>
    <h1>JOKES SITE</h1>
    <h2>JOKES LENGTH {joke.length}</h2>
    {
      joke.map((curr)=>(
        <div key={curr.id}>
          <p>Setup:- {curr.setup}</p>
          <p>Punchline:- {curr.punchline}</p>
        </div>
      ))
    }
    </>
  )
}

export default App
