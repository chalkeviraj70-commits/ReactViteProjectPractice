import { fname,mname,lname } from "./Context"

const ClassZ =()=>{

    return(<>
      <h1>Class z</h1>


      <fname.Consumer >
        {(firstname)=>{


return(


    <mname.Consumer>
        {(middlename)=>{


return(

    <lname.Consumer>
        {(lastname)=>{
            return(<>
             <>
    <h1>first name is :  {firstname}</h1>
    <h1>Middle name is : {middlename}</h1>
    <h1>last name is : {lastname}</h1>

    </>
            
            </>)
        }}
    </lname.Consumer>
   
)
        }}

    </mname.Consumer>
)
        }}

      </fname.Consumer>
    </>)

}

export default ClassZ