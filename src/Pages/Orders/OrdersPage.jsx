import axios from "axios";
import { useState, useEffect } from "react";
import { Header } from "../../Components/Header";
import { OrdersGrid } from "./OrdersGrid";
import "./OrdersPage.css";

export const OrdersPage = ({ cart, loadCart }) => {
    const [orders, setOrders] = useState([]);

    // Windows axios to use axios globally outside the file
    window.axios = axios;

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await axios.get('/api/orders?expand=products');
                setOrders(response.data)
            }
            catch (err) {
                console.log(err);
            }
        }
        fetchOrders();
    }, []);

    return (
        <>
            <title>Orders</title>
            <link rel="icon" type="image/svg+xml" href="orders-favicon.png" />

            <Header cart={ cart } />

            <div className="orders-page">
                <div className="page-title">Your Orders</div>
                <OrdersGrid orders={orders}  loadCart={loadCart} />
            </div>
        </>
  )
}
