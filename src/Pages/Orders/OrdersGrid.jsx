import { Fragment } from "react";
import { OrderHeader } from "./OrderHeader";
import { OrderDetailsGrid } from "./OrderDetailsGrid";

export const OrdersGrid = ({ orders, loadCart }) => {
    return (
        <div className="orders-grid">
            {orders.map(order => {
                    return (
                        <Fragment key={order.id} >
                            <div className="order-container">
                                <OrderHeader order={order} />

                                <OrderDetailsGrid order={order} loadCart={loadCart} />
                            </div>
                        </Fragment>
                    )
                })
            }
        </div>
  )
}
