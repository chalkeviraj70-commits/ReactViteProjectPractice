const Dashboard =()=>{
  

    let user=JSON.parse(localStorage.getItem("user"))


    return(<>
    <h1>Your Details</h1>
     

     <h2>Welcome:  {user.fname}</h2>
     <h2>your Email id :  {user.email}</h2>
     <h2>your password is : {user.pass}</h2>
     <h2>Your dob :- {user.dob}</h2>
     <h2>Your number is {user.number}</h2>
     <h2>your address is : {user.addr}</h2>
    
    </>)
}


export default  Dashboard