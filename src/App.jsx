import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import JsxsimpleEX from './jsxEx/jsxsimpleEx'
import Divex from './ReactFragment/Withdiv'
import './ReactFragment/WithFragment'
import UseFragment from './ReactFragment/WithFragment'
import NormalFunWithClassWithoutCunst from './ClassEvents.jsx/NormalFunWithClassWithoutCunst'
import ClassWithConstWithNormalFun from './ClassEvents.jsx/ClassWithConstWithNormalFun'
import ClassWithConstWithNormalFunBindInConst from './ClassEvents.jsx/ClassWithConstWithNorFunBindInConst'
import ClassWithConstWithArrowfun from './ClassEvents.jsx/ClassWithConstWithArrowfun'
import ClassWithConstCallUsingArrowFun from './ClassEvents.jsx/ClassWithConstCallUsingArrowFun'
import ArrowFunction from './FunctionEvent/ArrowFunction'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     


      {/* <JsxsimpleEX /> */}
      {/* <Divex /> */}
      {/* <UseFragment /> */}

      <NormalFunWithClassWithoutCunst />
      <ClassWithConstWithNormalFun />
      <ClassWithConstWithNormalFunBindInConst />
      <ClassWithConstWithArrowfun />
      <ClassWithConstCallUsingArrowFun />
      <ArrowFunction />

      
    </>
  )
}

export default App
