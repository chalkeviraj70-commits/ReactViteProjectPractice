import { useState } from "react"
import { useParams, useSearchParams } from "react-router-dom"

const Productpage =()=>{
 
    let [urlparam, seturlparam]=useSearchParams()


    let [name, setname]=useState(
        urlparam.get("name") || ""
    )

    let searchname= urlparam.get("name") || ""


    let car =[
        {
            id: 1,
            name: "BMW M4",
            speed: "3.9 Sec",
            image: "carlogo.png",
            engine:  "2993 cc",
            fuel: "Petrol", 
            price: "₹1.53 Cr",
            image:"first.webp"
            
        },
      {
            id: 2,
            name: "BMW M8",
            price: "₹2.44 Cr",
            speed: "3.2 Sec",
            image: "/cars/bmw2.jpg",
            engine: "4395 cc",
            fuel: "Petrol",
            image:"id1.jpg"
        },
        {
            id: 3,
            name: "BMW X6",
            price: "₹1.40 Cr",
            speed: "4.3 Sec",
            image: "/cars/bmw3.jpg",
            engine: "2998 cc",
            fuel: "Petrol",
            image:"id2.jpg"
        },
        {
            id: 4,
            name: "BMW i4",
            price: "₹72.50 Lakh",
            speed: "3.9 Sec",
            image: "/cars/bmw4.jpg",
            engine: "Electric Motor",
            fuel: "Electric",
            image:"id3.jpg"
        },
        
        {
            id: 5,
            name: "BMW X5",
            speed: "5.4 Sec",
            engine: "2998 cc",
            fuel: "Petrol",
            price: "₹1.00 Cr",
            image:"id4.jpg"
        },
        {
            id: 6,
            name: "BMW 7 Series",
            speed: "5.4 Sec",
            engine: "2998 cc",
            fuel: "Petrol",
            price: "₹1.80 Cr",
            image:"id5.jpg"
        },
        {
            id: 7,
            name: "BMW XM",
            speed: "4.3 Sec",
            engine: "4395 cc",
        fuel: "Petrol Hybrid",
        price: "₹2.60 Cr",
        image:"id6.jpg"
    },
    {
        id: 8,
        name: "BMW i7",
        speed: "4.7 Sec",
        engine: "Electric Motor",
        fuel: "Electric",
        price: "₹2.05 Cr",
        image:"id7.jpg"
    }
]
let filteredata = car.filter((cars)=>cars.name.toLowerCase().includes(searchname.toLowerCase()))


let change=()=>{
    seturlparam(name ? {name } :{} )
}

return(<>
    <input type="text" value={name}  onChange={(e)=>{setname(e.target.value)}}/>
     <button onClick={change}>search</button>

    {filteredata.length >0 ?
          filteredata.map((item)=>(

            <div key={item.id}>
                <h2>{item.name}</h2>
                {/* <h2>{item}</h2> */}
            </div>
          ))   :
          (
            <h2>data not found</h2>
          ) }
        
        </>)
}

export default Productpage