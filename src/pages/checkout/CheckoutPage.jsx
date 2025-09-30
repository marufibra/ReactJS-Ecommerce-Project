import { useState, useEffect } from 'react'
import axios from 'axios'
import './checkoutpage.css'

import { OrderSummary } from './OrderSummary'
import { CheckOutHeader } from '../../components/CheckOutHeader'
import { PaymentSummary } from './PaymentSummary'

export function CheckOut({ cart,loadCart }) {
    const [deliveryOptions, setDeliveryOptions] = useState([]) // if data is an array initiate with []
    const [paymentSummary, setPaymentSummary] = useState(null) //if data is object initiate with null


    useEffect(() => {
        const fetcDeliveryData = async ()=>{
            let response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
            setDeliveryOptions(response.data)

            response = await axios.get('/api/payment-summary')
            setPaymentSummary(response.data)
        }
        fetcDeliveryData();

        // axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
        //     .then((response) => {
        //         setDeliveryOptions(response.data)
        //     })

        

        // axios.get('/api/payment-summary')
        //     .then((response) => {
        //         setPaymentSummary(response.data)
        //     })
    }, [cart])
    return (
        <>
            <title>Check Out</title>

            <CheckOutHeader />
            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart} />

                    <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart}/>
                </div>
            </div>

        </>
    )
}