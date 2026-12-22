import { useState } from "react"

const Assignment1 =()=>{

    let [name, setname]=useState("")
    let [fname,setfname]=useState()

    let[mail,setmail]=useState("")
    let[fmail,setfmail]=useState()

    let[pass,setpass]=useState("")
     let[fpass,setfpass]=useState()

    let change=(event)=>{
        setname(event.target.value)
    }

    let changemail=(event)=>{
        setmail(event.target.value)
    }

    let changepass=(event)=>{
        setpass(event.target.value)
    }

    let submit=(event)=>{
        event.preventDefault()
        setfname(name)
        setfmail(mail)
        setfpass(pass)
    }

    return(<>
    <form action="" onSubmit={submit}>
    <div className="">
        <label htmlFor="">Full Name :   </label>
           <input type="text"  placeholder="Enter Your Name...." onChange={change}/>
    <br /><br />

    <label htmlFor="">Enter Email: </label>
    <input type="email" placeholder="Enter Your Email"  onChange={changemail} />
   

    <br /><br />


    <label htmlFor="">Enter Your Password</label>
    <input type="password"  placeholder="Enter password"  onChange={changepass} />

    <br /><br />

    <button type="sumit">submit</button>

    <h1>Your name is :  {fname}</h1>
    <h1>Your Email is :  {fmail}</h1>
<h1> Your Password : {fpass}</h1>

    </div>
    </form>

    
    
    </>)
}


export default Assignment1