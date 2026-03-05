import { useState, type KeyboardEvent } from 'react';
import { NavLink, useNavigate } from 'react-router';
import WhiteLogo from '../assets/images/logo-white.png'
import SearchIcon from '../assets/images/icons/search-icon.png'
import CartIcon from '../assets/images/icons/cart-icon.png'
import MobileLogoWhite from '../assets/images/mobile-logo-white.png'
import "./Header.css";

type HeaderProps = {
    cart: {
        productId: string,
        quantity: number,
        deliveryOptionId: string
    }[]
}

export function Header({ cart }: HeaderProps) {
    const [searchText, setSearchText] = useState('');
    const navigate = useNavigate();

    let totalQuantity = 0;
    cart.forEach(cartItem => {
        totalQuantity += cartItem.quantity;
    });

    const handleSearch = () => {
        setSearchText('');
        navigate(`/?search=${searchText}`);
    }

    const handleKey = (e: KeyboardEvent<HTMLElement>) => {
        const keyPressed = e.key;
        if (keyPressed === 'Enter') {
            handleSearch();
        }
    }

    return(
        <>
            <div className="header">
                <div className="left-section">
                    <NavLink to="/" className="header-link">
                        <img className="logo"
                            src={WhiteLogo} />
                        <img className="mobile-logo"
                        src={MobileLogoWhite} />
                    </NavLink>
                </div>

                <div className="middle-section">
                    <input className="search-bar" type="text" placeholder="Search" value={searchText} onChange={(e) => setSearchText(e.target.value)} onKeyDown={handleKey} />

                    <button className="search-button" onClick={handleSearch}>
                        <img className="search-icon" src={SearchIcon} />
                    </button>
                </div>

                <div className="right-section">
                    <NavLink className="orders-link header-link" to="/orders">
                        <span className="orders-text">Orders</span>
                    </NavLink>

                    <NavLink className="cart-link header-link" to="/Checkout">
                        <img className="cart-icon" src={CartIcon} />
                        <div className="cart-quantity">{totalQuantity}</div>
                        <div className="cart-text">Cart</div>
                    </NavLink>
                </div>
            </div>
        </>
    )
}