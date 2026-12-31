import { useParams } from 'react-router-dom'
import CarCards from './CarCards'

const CarDetails = () => {

    let { id } = useParams()

    return (
        <>
            {
                CarCards.map((item) => {

                    if (item.id === Number(id)) {

                        return (
                            <div key={item.id}>

                                <img
                                    src={item.image}
                                    width="400px"
                                    alt={item.name}
                                />

                                <h1>{item.name}</h1>

                                <h3>Speed: {item.speed}</h3>

                                <h3>Engine: {item.engine}</h3>

                                <h3>Fuel: {item.fuel}</h3>

                                <h2>Price: {item.price}</h2>

                            </div>
                        )
                    }

                    return null

                })
            }
        </>
    )
}

export default CarDetails