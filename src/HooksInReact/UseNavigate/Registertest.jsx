import { useState } from "react"
// import { fname } from "../ContextAPI/Context"

const Registertest =()=>{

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

        let [name,type,checked ,value]=event.target


        setdata({
            ...data,
            [name]:type === "checkbox"   ? checked : value
        })



    }


    let submit=(e)=>{
      e.preventDefault()
      console.log(data);

    }



    return(<>
    
    <h1>Register page</h1>
    <form  onSubmit={submit}>
   Name :- 
    <input type="text"  placeholder="Enter your name..."  name="fname" value={data.fname } onChange={change} /> <br />

    Email :-   

    <input type="email" placeholder="Enter your Email ..." name="email" value={data.email} onChange={change} /> <br />

    Password :-  
    <input type="password"  placeholder=" Enter Password ..."  name="pass"  value={data.pass}  onChange={change}/><br />

    Date of Birth :-
    <input type="date"  name="dob" value={data.dob} /><br />

    Contact:-
    <input type="tel"  placeholder="Enter number" name="number"  value={data.number}  onChange={change}/><br />

    Address:-
    <textarea name="addr" id=""  value={data.addr}></textarea><br />

    <input type="checkbox" name="term" id=""  checked={data.term}  onChange={change} />

    I Accept Terms & Condition  .

    <br />

    <button type="submit">Submit</button>

    </form>



    
    
    </>)
}

export default Registertest