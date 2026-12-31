import React from 'react'
import { useSearchParams } from 'react-router-dom'

const Querystring = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    // Read the current query parameter
    const category = searchParams.get('category') || 'All';

    return (
        <div>

            <h2>Category: {category}</h2>

            {/* Update the query string in the URL */}
            <button onClick={() => setSearchParams({ category: 'shoes' })}>
                Show Shoes
            </button>

            <button onClick={() => setSearchParams({ category: 'electronics' })}>
                Show Electronics
            </button>

            <button onClick={() => setSearchParams({})}>
                Clear Filter
            </button>

        </div>
    )
}

export default Querystring