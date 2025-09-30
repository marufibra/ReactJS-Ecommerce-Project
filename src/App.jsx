import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import './App.css'
import { CheckOut } from "./pages/checkout/CheckoutPage";
import { HomePage } from "./pages/home/HomePage"
import { Orders } from "./pages/orders/OrdersPage";
import { TrackingPage } from "./pages/TrackingPage";


function App() {
  const [cart, setCart] = useState([])

  const loadCart = async () => {
    const response = await axios.get('/api/cart-items?expand=product')
    setCart(response.data)
    
  }
  useEffect(() => {

    loadCart()
    // axios.get('/api/cart-items?expand=product')
    //     .then((response) => {
    //         setCart(response.data)

    //     })
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<HomePage cart={cart} loadCart={loadCart} />} />
        <Route path='/checkout' element={<CheckOut cart={cart} loadCart={loadCart} />} />
        <Route path='/orders' element={<Orders cart={cart} />} />
        <Route path='/tracking' element={<TrackingPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
