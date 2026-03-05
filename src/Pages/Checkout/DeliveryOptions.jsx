import axios from 'axios';
import { formatMoney } from "../../utils/money";
import dayjs from "dayjs";

export const DeliveryOptions = ({ cartItem, deliveryOptions, loadCart }) => {

    return (
        <div className="delivery-options">
            <div className="delivery-options-title">Choose a delivery option:</div>
            {deliveryOptions.map((deliveryOption) => {
                let priceString = "Free Shipping";

                if (deliveryOption.priceCents > 0) {
                    priceString = formatMoney(deliveryOption.priceCents);
                }

                const updateDeliveryOption = async () => {
                    try {
                        await axios.put(`/api/cart-items/${cartItem.productId}`, {
                            deliveryOptionId: deliveryOption.id
                        });
                        await loadCart();
                    }
                    catch (err) {
                        console.log(err);
                    }
                }

                return(                                                   
                    <div 
                        key={deliveryOption.id} 
                        className="delivery-option"
                        onClick={() => {updateDeliveryOption()}}
                    >
                        <input type="radio" checked={deliveryOption.id === cartItem.deliveryOptionId}
                            onChange={() => {}} // A dummy onChange handler to prevent React warning about controlled input without onChange handler
                            className="delivery-option-input"
                            name={`delivery-option-${cartItem.productId}`
                            
                        } 
                        />
                        <div>
                            <div className="delivery-option-date">{dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}</div>
                            <div className="delivery-option-price">{priceString}</div>
                        </div>
                    </div>
                )
            })}
        </div>
  )
}
