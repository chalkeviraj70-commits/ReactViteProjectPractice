import { useState } from "react"

const FormEventCity =()=>{

    let [cityname,setcityname]=useState()

    const change=(event)=>{
        setcityname(event.target.value)
    }


    return(<>
    {/* <select value={cityname} name="" id=""  onChange={(event)=>{setcityname(event.target.value)}}> */}

    <select name="" id="" value={cityname}   onChange={change}>

        <option value="">select city</option>
        <option value="pune">pune</option>
        <option value="mumbai">mumbai</option>
        <option value="Ratnagiri">Ratnagiri</option>

    </select>

<h1>{cityname}</h1>
    
    
    </>)


}

export default FormEventCity