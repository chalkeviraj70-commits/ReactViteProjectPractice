// import { useState } from "react"
import React,  {useState} from "react"

const Normalex =()=>{
    let fname=useState("viraj")

    let newname=fname[0]
    let setname=fname[1]
    console.log(newname);

    console.log(setname);
    return(<>
    <h1>this is {newname}</h1>
    <button  onClick={()=>setname("chalke")}>click</button>
    
    </>)
}

export default Normalex