import { useState } from "react"
import './register.css'

const RegistrationEvent =()=>{
    let [data,setdata]=useState({
        fname:"",
        email:"",
        pass:"",
        gender:"",
        class:"",
        subject:[],
        number:"",
        add:""
    })

    let change=(event)=>{

        let {name,value,type,checked}=event.target


            // setdata({
            //     ...data,
            //     [name]:type === "checkbox" ? checked :value
            // })

             if (type === "checkbox") {
        setdata({
            ...data,
            [name]: checked
                ? [...data[name], value]                   // ticked: add
                : data[name].filter((item) => item !== value) // unticked: remove
        })
    } else {
        setdata({ ...data, [name]: value })
    }
        
    }

    let submit=(event)=>{
       event.preventDefault()

       console.log(data);
    }

    return(<>
  <h1>Registration Form</h1><br /><br />
    <form action=""   onSubmit={submit}>
        <h3>Enter Your Name:</h3>
        <input type="text" name="fname" value={data.fname} onChange={change}/><br /><br />

        <h3>Enter yout email:</h3>
        <input type="text"  name="email" value={data.email} onChange={change} /><br /><br />
          

          <h3>Gender:</h3>
        <input type="radio" name="gender" value="Male" checked={data.gender === "Male"} onChange={change} />Male  
        <input type="radio" name="gender" value="Female" checked={data.gender === "Female"} onChange={change} />Female   <br /><br />


         <h3>Your Class:</h3>
        <input type="radio" name="class" value="FY" checked={data.class === "FY"}    onChange={change}/>FY  <br />
        <input type="radio" name="class" value="SY" checked={data.class === "SY"} onChange={change} />SY  <br />
        <input type="radio" name="class" value="TY"  checked={data.class === "TY"}  onChange={change}/>TY  <br /><br />
            

        <h3>Select Your Subject:</h3>
        <input type="checkbox"  name="subject" value="Marathi"  checked={data.subject.includes( "Marathi")} onChange={change} />Marathi  <br />
        <input type="checkbox"  name="subject" value="Hindi" checked={data.subject.includes( "Hindi")} onChange={change} />Hindi  <br />
        <input type="checkbox"  name="subject" value="English"  checked={data.subject.includes("English")} onChange={change} />English   <br /><br />

        

        <h3>Enter Your Address:</h3>
        <textarea name="add" id="" onChange={change}></textarea><br /><br />

        <h3>Enter your Number:</h3>
        <input type="tel"  name="number" value={data.number}  onChange={change} />
        <br /><br /><br />


        <button  type="submit">submit</button>
    </form>
    </>)
}

export default RegistrationEvent