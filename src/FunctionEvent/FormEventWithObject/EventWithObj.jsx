import { useState } from "react"

const EventWithObj =()=>{

let [detail,setdetails]=useState({
    fname:"",
    lname:"",
    email:""
})


let change=(event)=>{
    // console.log(event.target.value);

    let {name,value}=event.target

    setdetails({
        ...detail,
        [name]:value
    })
    
}

let submit=(event)=>{
    event.preventDefault()
    alert("successfull")
    // value(true)

}


    return(<>
    <form action="" onSubmit={submit}>
    <h2>hello {detail.fname}  {detail.lname}  {detail.email}</h2>

    <input type="text"  name="fname"  onChange={change} />
    <input type="text"  name="lname"  onChange={change} />
    <input type="text" name="email"  onChange={change} />

    <button type="submit">click</button>

    </form>

    
    </>)
}


export default EventWithObj