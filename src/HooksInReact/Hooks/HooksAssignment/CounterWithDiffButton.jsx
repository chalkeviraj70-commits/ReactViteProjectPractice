import { useState } from "react"

const CounterWithDiffButton =()=>{
     let[number,setnum]=useState(0)

     let increase=()=>{
        setnum(number++)
     }
     let decrease=()=>{
        setnum(number--)
     }






     return(<>
     <h1>{number}</h1>
     <button onClick={increase}>increase</button>
     <button  onClick={decrease}>Decrease</button>
     </>)



}


export default CounterWithDiffButton