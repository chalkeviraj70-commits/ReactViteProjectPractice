import { useState } from "react"
import { useNavigate } from "react-router-dom"
// import { fname } from "../ContextAPI/Context"

const Registertest =()=>{
    let navigate=useNavigate()

    let [data,setdata]=useState({
        fname:"",
        email:"",
        pass:"",
        dob:"",
        number:"",
        addr:"",
        term:false
    })

    let change=(event)=>{

        let {name,type,checked ,value}=event.target


        setdata({
            ...data,
            [name]:type === "checkbox"   ? checked : value
        })



    }


    let submit=(e)=>{
      e.preventDefault()
      alert("successfull")
      console.log(data);
      localStorage.setItem("user",JSON.stringify(data))
      navigate('/login')

    }



    return(<>
    
    <h1>Register page</h1>
    <form  onSubmit={submit}>
   Name :- 
    <input type="text"  placeholder="Enter your name..."  name="fname" value={data.fname } onChange={change} /> <br /><br />

    Email :-   

    <input type="email" placeholder="Enter your Email ..." name="email" value={data.email} onChange={change} /> <br /><br />

    Password :-  
    <input type="password"  placeholder=" Enter Password ..."  name="pass"  value={data.pass}  onChange={change}/><br /><br />

    Date of Birth :-
    <input type="date"  name="dob" value={data.dob} onChange={change} /><br /><br />

    Contact:-
    <input type="tel"  placeholder="Enter number" name="number"  value={data.number}  onChange={change}/><br /><br />

    Address:-
    <textarea name="addr" id=""  value={data.addr}  onChange={change}></textarea><br /><br />   

    <input type="checkbox" name="term" id=""  checked={data.term}  onChange={change} required/>

    I Accept Terms & Condition  .

    <br />

    <button type="submit">Submit</button>

    </form>



    
    
    </>)
}

export default Registertest