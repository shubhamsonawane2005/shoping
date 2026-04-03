import React, { useEffect, useState } from 'react'
import DealsCard from '../../ui/DealsCard'
import axios from 'axios'
import { Link } from 'react-router-dom'

const DealBar = () => {

    const [deal, setDeal] = useState([])
    useEffect(() => {
        const fetchDeal = async () => {
            try {
                let response = await axios.get("https://dummyjson.com/products?limit=10&skip=5");
                console.log(response.data.products);
                setDeal(response.data.products);
            } catch (error) {
                console.log(error)
            }
        }
        fetchDeal();
    }, []);

    return (
        <>
            <section className='px-10 mt-5 mx-10 overflow-x-auto w-full max-auto '>
                <div className='flex gap-6'>
                    {deal.map((data) => {
                        return (
                            <Link to={`/product/${data.id}`} key={data.id}>
                                <DealsCard productData={data}/>
                            </Link>
                        )
                    })}
                </div>

            </section>
        </>
    )
}

export default DealBar
