import { createContext } from "react"
import ClassX from "./ClassX"

let fname=createContext()
let mname=createContext()
let lname=createContext()
const Context=()=>{


    return(<>
<h1>Context API</h1>


<fname.Provider  value={"viraj"}  >
    <mname.Provider value={"Vivek"}   >
        <lname.Provider value={"Chalke"} >


             <ClassX/>
        </lname.Provider>


  
    </mname.Provider>
    
 
    
    </fname.Provider>   
    
    </>)
}


export default Context
export {fname,mname,lname}