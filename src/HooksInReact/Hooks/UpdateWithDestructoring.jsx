import { useState } from "react"

const UpdateWithDestructoring =()=>{
    let [fname , setname]= useState("viraj")


   let change=()=>{
    setname("viraj chalke")
   }

   let change2=()=>{
    setname("hello dear")
   }
   let show=()=>{

   if(fname== "viraj chalke"){
     change2()
   }
   else{
    change()
   }
}

    return(<>
    <h1>this is name  {fname}</h1>
    <button onClick={show} >click</button>
    
    </>)
}


export default UpdateWithDestructoring