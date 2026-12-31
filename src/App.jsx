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
import Mount from './ReactLifeCycle/Mount'
import Constructor from './ReactLifeCycle/Constructor'
import GetDeriver from './ReactLifeCycle/GetDeriver'
import ComponentDidMount from './ReactLifeCycle/ComponentDidMount'
import ShouldCompUpdate from './ReactLifeCycle/Updating/ShouldCompUpdate'
import WithoutShouldUpdate from './ReactLifeCycle/Updating/WithoutShouldUpdate'
import GetSnapshot from './ReactLifeCycle/Updating/GetSnapshot'

// import UseStateEx from './ClassEvents.jsx/Hooks/Ex'
import CurrentTime from './HooksInReact/Hooks/HooksAssignment/CurrentTime'
import DisplayMsg from './HooksInReact/Hooks/HooksAssignment/DisplayMsg'
import FruitChange from './HooksInReact/Hooks/HooksAssignment/FruitChange'
import CounterWithDiffButton from './HooksInReact/Hooks/HooksAssignment/CounterWithDiffButton'
import StudentDetails from './HooksInReact/Hooks/HooksAssignment/StudentDetails'
import UpdateWithDestructoring from './HooksInReact/Hooks/UpdateWithDestructoring'
import Normalex from './HooksInReact/Hooks/Normalex'
import UnmoutingStd from './ReactLifeCycle/Unmounting/UnmountStd'
import DigitalClock from './HooksInReact/Hooks/HooksAssignment/DigitalClock'
import EffectUpdate from './HooksInReact/Hooks/UseEffect/UseEffectex'
import Header from './LayoutAssignnment/Header'
import ArrayCard from './LayoutAssignnment/ArrayCard'
import NormalEvent from './FunctionEvent/NormalEvent'
import FormEventEx from './FunctionEvent/FormEvent/FormEventEx'
import EventWithSameFunction from './FunctionEvent/FormEvent/EventWithSameFunction'
import FormEventCity from './FunctionEvent/FormEvent/FormEeventCity'
import FormEventForChecked from './FunctionEvent/FormEvent/FormEventForChecked'
import Assignment1 from './FunctionEvent/FormEvent/Assignment1'
import FormEeventAddress from './FunctionEvent/FormEvent/FormEventAddress'
import Hobbies from './FunctionEvent/FormEvent/Hobbies'
import EventWithObj from './FunctionEvent/FormEventWithObject/EventWithObj'
import LoginEvent from './FunctionEvent/AssignmentFormEvent/LoginEvent'
import RegistrationEvent from './FunctionEvent/AssignmentFormEvent/RegistrationEvent'
import Context from './HooksInReact/ContextAPI/Context'
import Usecontextex from './HooksInReact/UseContext/Usecontectex'
import NormalEX from './HooksInReact/UseRef/Normalex'
import WithUseRef from './HooksInReact/UseRef/WithUseRef'
import Normalcallback from './HooksInReact/UseCallback/Normalcallback'
import ParentCallback from './HooksInReact/UseCallback/Parentcallback'
import { Link, Links, Route, Routes } from 'react-router-dom'
import Home from './Routers/Home'
import Contact from './Routers/Contact'
import About from './Routers/About'
import UsenavigateEx from './HooksInReact/UseNavigate/UsenavigateEx'
import Extrapage from './HooksInReact/UseNavigate/Extrapage'
import Studentpara from './HooksInReact/Hooks/UseParams/Studentpara'
import searchParamsex from './HooksInReact/SearchParams/Searchparamsex'
import Querystring from './HooksInReact/SearchParams/Querystring'
import Registertest from './HooksInReact/UseNavigate/Assignment1/Registertest'
import Loginnav from './HooksInReact/UseNavigate/Assignment1/Loginnav'
import Dashboard from './HooksInReact/UseNavigate/Assignment1/Dashboard'
import Productpage from './HooksInReact/UseNavigate/Assignment2/Productpage'
import CarCards from './HooksInReact/UseNavigate/Assignment3/CarCards'
import DisplayCards from './HooksInReact/UseNavigate/Assignment3/DisplayCard'
import CarDetails from './HooksInReact/UseNavigate/Assignment3/CarDisplay'





function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     


      {/* <JsxsimpleEX /> */}
      {/* <Divex /> */}
      {/* <UseFragment /> */}

       {/* <NormalFunWithClassWithoutCunst />  */}
     {/* <ClassWithConstWithNormalFun /> */}
      {/* <ClassWithConstWithNormalFunBindInConst /> */}
      {/* <ClassWithConstWithArrowfun /> */}
      {/* <ClassWithConstCallUsingArrowFun /> */}
      {/* <ArrowFunction  />  */}

      {/* <Mount /> */}
      {/* <Constructor /> */}
      {/* <GetDeriver /> */}
      {/* <ComponentDidMount /> */}
      {/* <ShouldCompUpdate /> */}
      {/* <WithoutShouldUpdate/> */}
      {/* <GetSnapshot /> */}
      {/* <UnmoutingStd /> */}
      {/* <Normalex /> */}
     {/* <UpdateWithDestructoring /> */}
      {/* <StudentDetails/> */}
       {/* <CounterWithDiffButton /> */}
      
      {/* <FruitChange /> */}

     {/* <div  className='addmsg'>
        <DisplayMsg />
         
      </div>  */}


      {/* <CurrentTime /> */}
      {/* <DigitalClock /> */}

      {/* <EffectUpdate /> */}
      {/* <EffectUpdate /> */}


      {/* <Header />
      <div className="arrcardgrid">
          <ArrayCard />
      </div> */}


      {/* <NormalEvent /> */}

      {/* <FormEventEx /> */}

      {/* <EventWithSameFunction/> */}
      {/* <FormEventCity /> */}
      {/* <FormEventForChecked /> */}

      {/* <Assignment1/> */}
      {/* <FormEeventAddress /> */}
      {/* <Hobbies /> */}

      {/* <EventWithObj /> */}

  {/* <div className="login">
      <LoginEvent />
  </div> */}

{/* <div className="register">
    <RegistrationEvent />
</div> */}


{/* <Context /> */}

{/* <Usecontextex /> */}

{/* <NormalEX /> */}


{/* <WithUseRef /> */}


{/* <Normalcallback/> */}

{/* <ParentCallback/> */}

{/* <nav>
  <Link to={'/'}>Home</Link>
  <Link to={'/About'}>About</Link>
  <Link to={ '/Contact'}>Contact</Link>  
</nav>


<Routes>
   <Route path='/'   Component={Home}></Route>
<Route path='/About'   Component={About}></Route>
<Route path='/Contact'   Component={Contact}></Route> */}


{/* Usenavugate
<Route path='/extra'  Component={Extrapage}></Route>
<Route path='/Navigate'  Component={UsenavigateEx}></Route>
<Route path='/student/:studid'  Component={Studentpara}></Route>
<Route path='/student'    Component={searchParamsex}></Route>
<Route path='/product'   Component={Querystring}></Route>
</Routes> */}


{/* <Routes>
  <Route path='/'   Component={Registertest}></Route>
  <Route path='/login'  Component={Loginnav}></Route>
  <Route path='/dashboard'   Component={Dashboard}></Route>
</Routes> */}


{/* <Productpage /> */}

 



    
     
{/* <div className="regnav">
 
 <Registertest/>

 </div> */}

 {/* <Loginnav/> */}


<div className="arraycardgrid">
 {/* <CarCards /> */}

 <Routes>
  <Route path='/'   Component={CarCards}></Route>
  <Route path='/car/:id'   Component={CarDetails}></Route>
 </Routes>
 </div>
 
 
    
     
      
    </>
  )
}

export default App
