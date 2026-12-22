import { useState } from "react"

const NormalEvent =()=>{
let color="yellow"
    let[name,setname]=useState(color)
    let[bgcolor,setbgcolor]=useState("click")


   const change=()=>{
        setname("viraj")
    }

    const colorchange=()=>
    {
        setbgcolor(color)
    }



    return(
    <div className="">
        <h1>hello {name}</h1>
    <div className=""  style={{backgroundColor:bgcolor}}>
        <button  onClick={change}  onMouseLeave={colorchange}>{bgcolor}</button>
    </div>
    </div>
    
    
    
   )
}

export default NormalEvent