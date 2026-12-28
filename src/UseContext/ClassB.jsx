import { useContext } from "react"
import { fname, lname, mname } from "./Usecontectex"



const ClassB =()=>{
 let first=useContext(fname)
 let last=useContext(lname)
 let middle=useContext(mname)

    return(<>
    <h1>this is  name: {first} {middle} {last}  </h1>

    
    </>)
}


export default ClassB