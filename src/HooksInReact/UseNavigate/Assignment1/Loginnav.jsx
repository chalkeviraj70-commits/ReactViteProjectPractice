import { useState } from "react"
import { useNavigate } from "react-router-dom"

const  Loginnav =()=>{
    let navigate2=useNavigate()
  
    
    let [ldata,lsetdata]= useState({
        email:"",
        pass:"",
        agree:false
    })

    let change=(event)=>{
        let {name,type,value,checked}=event.target

        lsetdata({
            ...ldata,
            [name]:type === "checkbox" ?  checked : value 
        })
    }

    let submit=(e)=>{

   e.preventDefault()
     let user=JSON.parse(localStorage.getItem("user"))
     if(
        user &&
        user.email === ldata.email && 
        user.pass  === ldata.pass
     ){
        alert("data submited")
        console.log(ldata);
        navigate2('/dashboard')
     }
     else{

        alert("Invalid details ")
     }

        // e.target.reset()
    }




    return(<>
        
        <h1> Login Form</h1>
        <form action="" onSubmit={submit}>
            <label htmlFor="">Enter Your Email :-   </label><br />
            <input type="email" placeholder="Enter Email" name="email" value={ldata.email}  onChange={change} /><br /><br />


            <label htmlFor="">Enter Your Password :-</label><br />
            <input type="password"  placeholder="Password" name="pass" value={ldata.pass}  onChange={change} /><br /><br />

            <input type="checkbox" name="agree" id="" checked={ldata.agree}  onChange={change} required/>
            <label htmlFor=""> Accept Terms and Conditions</label><br /><br />


            <button type="submit">Login</button>
        </form>

    </>)
}

export default Loginnav