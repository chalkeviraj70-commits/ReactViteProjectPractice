import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import JsxsimpleEX from './jsxEx/jsxsimpleEx'
import Divex from './ReactFragment/Withdiv'
import './ReactFragment/WithFragment'
import UseFragment from './ReactFragment/WithFragment'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     


      {/* <JsxsimpleEX /> */}
      <Divex />
      <UseFragment />

      
    </>
  )
}

export default App
