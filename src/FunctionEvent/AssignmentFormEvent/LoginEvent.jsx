import { useState } from "react"
import './LoginEvent.css'

const LoginEvent =()=>{
   
    let [data,setdata]=useState({
        email:"",
        pass:""
    })

    let change=(event)=>{
        let {name,value}=event.target
        setdata({
            ...data,
            [name]:value
        })
        // console.log(event.target.value);
    }

    let submit =(event)=>{
        event.preventDefault()
        alert("successfully submited")

        console.log(data);



    }




    return(<>
    <div className="loginform">
       <h1>Login Form</h1>
       <br /><br />
    <form action=""  onSubmit={submit}>

        <input type="text"  name="email" id="email" onChange={change}/>
        <br /><br />
        <input type="password"  name="pass" id="pass" onChange={change} />

        <br /><br /><br />
        <button  type="submit"  id="but">submit</button>
    </form>

    </div>
    
    </>)
}

export default LoginEvent