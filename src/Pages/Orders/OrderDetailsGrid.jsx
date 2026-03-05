import axios from 'axios';
import { Fragment } from "react";
import { Link } from "react-router";
import dayjs from "dayjs";
import Buyagain from '../../assets/images/icons/buy-again.png';

export const OrderDetailsGrid = ({ order, loadCart }) => {
    
    const addToCart = async (productId) => {
        await axios.post('/api/cart-items', {
            productId: productId,
            quantity: 1
        });

        await loadCart();
    } 

    return (
        <div className="order-details-grid">
            {order.products.map(orderProduct => {
                return (
                    <Fragment key={orderProduct.product.id} >
                        <div className="product-image-container">
                            <img src={orderProduct.product.image} />
                        </div>

                        <div className="product-details">
                            <div className="product-name">{orderProduct.product.name}</div>
                            <div className="product-delivery-date">Arriving on: {dayjs(orderProduct.estimatedDeliveryTimeMs).format("MMMM D")}</div>
                            <div className="product-quantity">Quantity: {orderProduct.quantity}</div>
                            <button className="buy-again-button button-primary">
                                <img className="buy-again-icon" src={Buyagain} />
                                <span className="buy-again-message" onClick={() => addToCart(orderProduct.productId) }>Add to Cart</span>
                            </button>
                        </div>

                        <div className="product-actions">
                            <Link to={`/tracking/${order.id}/${orderProduct.productId}`}>
                                <button className="track-package-button button-secondary">Track package</button>
                            </Link>
                        </div>            
                    </Fragment>
                );
            })
            }                                     
        </div>
    )
}
