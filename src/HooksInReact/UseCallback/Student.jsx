import React from "react"
const Student=({change})=>{

    console.log("this is student ");


    return(<>
    
    <h1>student comp</h1>
    <button  onClick={change}>show</button>
    </>)
}

export default React.memo( Student)