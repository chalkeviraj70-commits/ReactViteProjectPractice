import { createContext, use, useContext } from "react"
import ClassA from "./ClassA"

let fname=createContext()
let lname=createContext()
let mname=createContext()
const Usecontextex=()=>{

    return(<>

    

  <fname.Provider  value={"viru"}>
    <lname.Provider value={"Chalke"}>
    <mname.Provider value={"vivek"}>

         <ClassA/>
    </mname.Provider>

       
    </lname.Provider>


  </fname.Provider>
    
    </>)
}


export default Usecontextex
export {fname, lname,mname}