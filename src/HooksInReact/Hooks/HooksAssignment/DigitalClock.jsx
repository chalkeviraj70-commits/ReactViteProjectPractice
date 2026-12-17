import { useState } from "react"

const DigitalClock =()=>{

    let[time,settime]=useState()

    let change=()=>{
        let a= new Date()
       settime(a.toLocaleTimeString())
        console.log(a.toLocaleTimeString());

        
    }

    setInterval(change,1000)


    return(<>
    <h1> Time is :  {time}</h1>
    {/* <button onClick={change}>click</button> */}
    
    </>)
}

export default DigitalClock