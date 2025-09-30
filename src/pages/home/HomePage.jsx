import axios from 'axios'
import { useEffect, useState } from 'react'
import { Header } from '../../components/HeaderComp'
import './homepage.css'
import { ProductsGrid } from './ProductsGrid'

export function HomePage({cart, loadCart}) {

    const [products, setProducts] = useState([])
    


    useEffect(() => {
        const getHomeData =async()=>{
            const response = await axios.get('/api/products')
            setProducts(response.data)
        }
        getHomeData();
        // axios.get('/api/products')
        //     .then((response) => {
        //         setProducts(response.data)
        //     })
        //     .catch(err => err.message)
    }, []) //the empty arrays make sure that the code runs only once



    return (
        <>

            <title>Ecommerce Project</title>
            <Header cart={cart} />
            <div className="home-page">
                <ProductsGrid products={products} loadCart={loadCart} />
            </div>
        </>


    )
}


