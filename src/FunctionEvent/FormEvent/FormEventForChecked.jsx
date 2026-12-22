import { useState } from "react"

const FormEventForChecked =()=>{

    let [check,setcheck] = useState()



    return(<>
    {/* <select name="" id="" value={check}> */}

        <input type="checkbox" value="FY"></input>
        <label htmlFor="">hello</label>
    {/* </select> */}
    
    </>)
}

export default FormEventForChecked