import { useState } from "react"

const FormEeventAddress =()=>{

    let [add ,setadd]=useState("")

    let change=(event)=>{

        setadd(event.target.value)
    }




    return(<>
    <textarea name="" id=""onChange={change}></textarea>
    <h3>{add}</h3>
    
    </>)
}
export default FormEeventAddress