import { useState } from "react"

const CurrentTime =()=>{

    let[date,settime]=useState()
    
    
    let timing=()=>{
        let a=new Date()
        settime(a.toLocaleTimeString())
        console.log(a.toLocaleTimeString());
        
    }

    let increase=()=>{
        
      let b=settime(timing)
       console.log(b+1);
    }


    return(<>
    <h1>  time = {date}  </h1>
    <button onClick={timing}>click</button>
    <button onClick={increase}>increase</button>
    
    
    </>)
}

export default CurrentTime