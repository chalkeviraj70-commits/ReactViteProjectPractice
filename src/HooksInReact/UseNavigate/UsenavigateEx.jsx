import { useNavigate } from "react-router-dom"

const UsenavigateEx =()=>{

 

  let navigate=useNavigate()

let change=()=>{
    alert("use navigation")
    navigate('/extra')


 }



    return(<>
    <h1>this is Navigation page</h1>

    <button onClick={change}>click</button>
    
    
    </>)
}


export default UsenavigateEx