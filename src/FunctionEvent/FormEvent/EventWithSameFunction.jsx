import { useState } from "react"

const EventWithSameFunction =()=>{


let[name,setname]=useState("")
let[email, setemail]=useState()


let change=(event)=>{

    console.log(event.target.value);
    setname(event.target.value)
    // setemail(event.target.value)
}

    return(<>


    <input type="text" placeholder="enter name"  onChange={change} />
    <h1>{name}</h1>


     <input type="email" placeholder="enter email"  onChange={change} />
     <h1>{email}</h1>



    {/* <input  type="email"></input> */}
    
    
    
    </>)
}

export default EventWithSameFunction