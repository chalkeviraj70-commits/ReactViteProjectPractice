import { useState } from "react"

const CurrentTime =()=>{

    let[date,settime]=useState()
    
    
    let timing=()=>{
        let a=new Date()
        settime(a.toLocaleTimeString())
        console.log(a.toLocaleTimeString());
    }


    return(<>
    <h1>  time = {date}  </h1>
    <button onClick={timing}>click</button>
    
    
    </>)
}

export default CurrentTime