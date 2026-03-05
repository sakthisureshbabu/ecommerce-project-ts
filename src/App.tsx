import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router'
import axios from 'axios';
import { HomePage } from './Pages/Home/HomePage';
import { CheckoutPage } from './Pages/Checkout/CheckoutPage';
import { OrdersPage } from './Pages/Orders/OrdersPage';
import { TrackingPage } from './Pages/Orders/TrackingPage';
import { ErrorPage } from './Pages/ErrorPage';

function App() {
  const [cart, setCart] = useState([]);

  const loadCart = async () => {
    try {
      const response = await axios.get('/api/cart-items?expand=product')
      setCart(response.data);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    loadCart();
  }, []);

  return (
    <Routes>
      <Route index element={<HomePage cart={cart} loadCart={loadCart} />} /> # index - alternate of path='/'
      <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart} />} />
      <Route path="orders" element={<OrdersPage cart={cart} loadCart={loadCart} />} />
      <Route path="tracking/:orderId/:productId" element={<TrackingPage cart={cart} />} />
      <Route path="*" element={<ErrorPage />} />
    </Routes>
  );
}

export default App
