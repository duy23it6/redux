import { useDispatch, useSelector } from "react-redux";
import {
    addToCart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    clearCart,
} from "../stores/cartSlice";
import { Button } from "antd";
import "../App.css";
import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai";
import { FaTrash } from "react-icons/fa";


const products = [
    { id: 1, name: "iPhone 15", price: 1000 },
    { id: 2, name: "Macbook Pro", price: 2000 },
    { id: 3, name: "AirPods Pro", price: 300 },
];

export default function App() {
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.cart.items);

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="app-container">
            <h1>Redux Cart Demo</h1>

            <h2>Products</h2>
            <ul className="product-list">
                {products.map((p) => (
                    <li key={p.id} className="product-item">
                        <span className="product-name">{p.name}</span>
                        <span className="product-price">${p.price}</span>
                        <Button
                            type="primary"
                            size="small"
                            onClick={() => dispatch(addToCart(p))}
                        >
                            Add to Cart
                        </Button>
                    </li>
                ))}
            </ul>

            <h2>Cart</h2>
            {cart.length === 0 ? (
                <p>Cart is empty</p>
            ) : (
                <ul className="cart-list">
                    {cart.map((item) => (
                        <li key={item.id} className="cart-item">
                            <span className="cart-name">
                                {item.name} × {item.quantity}
                            </span>
                            <span className="cart-price">${item.price * item.quantity}</span>
                            <div className="cart-actions">
                                <Button
                                    size="small"
                                    onClick={() => dispatch(increaseQty(item.id))}
                                    icon={<AiOutlinePlus />}
                                />

                                <Button
                                    size="small"
                                    onClick={() => dispatch(decreaseQty(item.id))}
                                    icon={<AiOutlineMinus />}
                                />

                                <Button
                                    danger
                                    size="small"
                                    onClick={() => dispatch(removeFromCart(item.id))}
                                    icon={<FaTrash />}
                                />
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            <p className="total">Total: ${total}</p>
            <Button
                className="clear-btn"
                onClick={() => dispatch(clearCart())}
                danger
            >
                Clear Cart
            </Button>
        </div>
    );
}
