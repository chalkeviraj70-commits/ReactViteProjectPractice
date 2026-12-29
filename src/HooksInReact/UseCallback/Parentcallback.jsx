import { useCallback, useState } from "react"
import Student from "./Student"

const ParentCallback =()=>{


    let [data,setdata]=useState(0)

    let change=useCallback(()=>{

        console.log("this is callback");
    },[data])


    //  const change = () => {
    //     console.log("Student function called")
    // }




    



    return(<>
      <h1>count:-   {data}</h1>

      <button  onClick={()=>{setdata(data + 1)}}>Click</button>
      <Student change={change}/>
    </>)
}

export default ParentCallback