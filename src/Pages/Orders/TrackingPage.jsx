import axios from 'axios';
import dayjs from 'dayjs';
import { useState, useEffect } from 'react';
import { useParams, NavLink } from 'react-router';
import { Header } from '../../Components/Header';
import './TrackingPage.css';

export const TrackingPage = ({ cart }) => {
    const [order, setOrder] = useState(null);
    const { orderId, productId } = useParams();

    useEffect(() => {
        const fetchTrackingData = async () => {
            try {
                const response = await axios.get(`/api/orders/${orderId}?expand=products`);
                setOrder(response.data);
            }
            catch (err) {
                console.log(err);
            }
        }
        fetchTrackingData();
    }, [orderId]);

    if (!order) return null;

    const orderProduct = order.products.find((orderProduct) => {
        return orderProduct.productId === productId;
    });

    const deliveryPercentMethod = () => {
        let totalDeliveryTime = orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
        let timePassed = dayjs().valueOf() - order.orderTimeMs;
        return (timePassed / totalDeliveryTime) * 100;
    }

    const deliveryPercent = deliveryPercentMethod();

    const isPreparing = deliveryPercent < 33;
    const isShipped = deliveryPercent >= 33 && deliveryPercent < 100;
    const isDelivered = deliveryPercent >= 100;

    return (
        <>
            <title>Tracking</title>
            <Header cart={ cart } />

            <div className="tracking-page">
                {order ? (
                    <div className="order-tracking">
                        <NavLink className="back-to-orders-link link-primary" to="/orders">View all orders</NavLink>

                        <div className="delivery-date">
                        { deliveryPercent >= 100 ? "Delivered On" : "Arriving On" } {dayjs(order.orderTimeMs).format('dddd, MMMM DD')}
                        </div>

                        <div className="product-info">{orderProduct.product.name}</div>

                        <div className="product-info">Quantity: {orderProduct.quantity}</div>

                        <img className="product-image" src={`/${orderProduct.product.image}`} alt={orderProduct.product.name} />

                        <div className="progress-labels-container">
                            <div className={`progress-label ${isPreparing && 'current-status'}`}>Preparing</div>
                            <div className={`progress-label ${isShipped && 'current-status'} `}>Shipped</div>
                            <div className={`progress-label ${isDelivered && 'current-status'}`}>Delivered</div>
                        </div>

                        <div className="progress-bar-container">
                            <div className="progress-bar" style={{ width: `${deliveryPercent}%` }}></div>
                        </div>
                    </div>
                ) : (null)}
            </div>
        </>
    )
}
