import { useState } from "react"

const Hobbies =()=>{

        let [hobby, sethobby]=useState()
        let[nhobby,setnhobby]=useState()

        let change=(event)=>{

            sethobby(...sethobby,event.target.checked)
        }

        let submit=()=>{
             setnhobby(hobby)
        }

    return(<>
    
   <h3>Select Your Hobbies</h3>

   <form action=""  onSubmit={submit}>

    <input type="checkbox" value="Playing Cricket" />Playing Cricket
    <br />
    
<input type="checkbox" value="Singing"  onChange={change} />Singing
<br />

<input type="checkbox" value="Sleeping" onChange={change} />Sleeping

<br />
<input type="checkbox" value="Playing Kho-kho" onChange={change} />Playing Kho-kho

<button type="submit">submit</button>


<h3>you select {nhobby}</h3>

</form>


    </>)
}

export default Hobbies