import React from 'react'
import { useSearchParams } from 'react-router-dom'

const searchParamsex = () => {

    const [searchParams, setparam] = useSearchParams();

    const name = searchParams.get("names");
    const id = searchParams.get("id");

    return (
        <div>
            <h1>Student Details</h1>

            <h2>Student Name: {name}</h2>
            <h2>Student id: {id}</h2>

            <button onClick={() => setparam({ names: 'react' })}>
                name
            </button>

            <button onClick={() => setparam({ id: '101' })}>
                id
            </button>

            <button onClick={() => setparam({})}>
                Clear Filter
            </button>
        </div>
    )
}

export default searchParamsex