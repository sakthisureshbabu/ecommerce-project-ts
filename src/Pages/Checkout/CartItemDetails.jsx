import axios from "axios";
import { useState } from "react";
import { Fragment } from "react";
import { formatMoney } from "../../utils/money";

export const CartItemDetails = ({ cartItem, loadCart }) => {
    const [updateCart, setUpdateCart] = useState(false);
    const [quantity, setQuantity] = useState(cartItem.quantity);

    const deleteCartItem = async () => {
        try {
            await axios.delete(`/api/cart-items/${cartItem.productId}`);
            loadCart();
        }
        catch (err) {
            console.log(err);
        }
    }

    const updateCartItem = async () => {
        try {
            await axios.put(`/api/cart-items/${cartItem.productId}`, {
                quantity: quantity
            });
        }
        catch (err) {
            console.log(err);
        }
    }

    const update = async () => {
        if (updateCart) {
            updateCartItem();
            await loadCart();
            setUpdateCart(false);
        }
        setUpdateCart(!updateCart);
    }

    const handleKey = (e) => {
        let keyPressed = e.key;
        if (keyPressed === "Enter") {
            update();
        }
        if (keyPressed === "Escape") {
            setUpdateCart(false);
        }
    }

    return (
        <Fragment>
            <img className="product-image"
                src={cartItem.product.image} />

            <div className="cart-item-details">
                <div className="product-name">{cartItem.product.name}</div>
                <div className="product-price">{formatMoney(cartItem.product.priceCents)}</div>
                <div className="product-quantity">
                    <span>
                        Quantity: 
                            { updateCart ? 
                                <input 
                                    className="quantity-input" 
                                    type="text" 
                                    value={quantity} 
                                    onChange={e => setQuantity(Number(e.target.value))}
                                    onKeyDown={handleKey}
                                /> : 
                                <span className="quantity-label">{cartItem.quantity}</span> }                            
                    </span>
                    <span className="update-quantity-link link-primary" onClick={update}>
                        Update
                    </span>
                    <span className="delete-quantity-link link-primary"
                        onClick={deleteCartItem}
                    >
                        Delete
                    </span>
                </div>
            </div>
        </Fragment>
  )
}
