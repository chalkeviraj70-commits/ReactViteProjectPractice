import { useNavigate } from 'react-router-dom';
import './CarCardsstyle.css'

const DisplayCards = (props) => {
    let Navigate=useNavigate()

    return (
        <>
            <div className="card">
                <div className="photo">
                      <img src={props.data.image} alt="" />
                </div>
                  <div className="content">

                <h2>Model Name:  {props.data.name}</h2>

                <h5>0–100 KM/H : {props.data.speed}</h5>
                <h5>Engine : {props.data.engine}</h5>
                <h5>FUEL: {props.data.fuel} </h5>
                <h3>Market price: {props.data.price}</h3>
                  <button id='book'onClick={()=> Navigate()}>Book</button>
                
                </div>
                
              

            </div>
        </>
    )
}

export default DisplayCards;