import { useParams } from "react-router-dom"

const Studentpara =()=>{
    
  
    let {studid}=useParams()
    

    return(<>
    <h1>hello  this is student details :</h1>

    <h1>Student Id is : {studid}</h1>
    
    </>)
}


export default Studentpara