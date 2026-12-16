import { useState } from "react"

const  DisplayMsg  =()=>{
    let[msg ,setshowmsg]=useState("this is tetsing phase")

let change=()=>{
    if(msg==""){
        setshowmsg("this is updated msg")
    }
    else{
        setshowmsg("")
    }
}






















    return(<>

    <div className="box">

    <h1>{msg}</h1>
    <button  onClick={change}>click me</button>

    </div>
    
    
    </>)
}


export default DisplayMsg