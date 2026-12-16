import { useState } from "react"

const StudentDetails =()=>{
    let [fname ,setName]=useState("Viraj")
    let [lname, setlname]=useState("chalke")
    let[age,setage]=useState(21)
    let [jobroll,setroll]=useState("Software Devloper")

    let show=()=>{
    
        setName("Ved")
        setlname("Salunkhe")
        setage(20)  
        setroll("Google CEO")
    }

    


    return(<>
    <h1>  first Name:  {fname}  </h1>
    <h1>Last Name  :  {lname}</h1>
    <h1>age is :      {age}</h1>
    <h1>Job roll :  {jobroll}</h1>


    <button  onClick={show}>click me</button>
    
    </>)
}

export default StudentDetails