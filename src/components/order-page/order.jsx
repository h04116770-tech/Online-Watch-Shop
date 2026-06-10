import React, { useState, useEffect } from 'react';
import "./order.css";

function Order() {

    const [cart, setCart] = useState([]);

    useEffect(() => {
        let savedCart = JSON.parse(localStorage.getItem("cart")) || [];
         setCart(savedCart) ;
    }, []);

    return (
        <div className='Order'>

            {cart.length === 0 ? (
                <h2>There is nothing in your shopping basket</h2>
            ) : (
                cart.map((item) => (
                    <div key={item.id} className='card-con'>

                        <div
                            className='card-image'
                            style={{
                                width: "100%",
                                height: "200px",
                                backgroundImage: `url(${item.image})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center"
                            }}
                        />

                        <div className='card-info'>
                            <h5 className='card-title'>{item.name}</h5>
                            <p className='card-price'>{item.price}</p>
                            <div className='con-buttons'>
                            <div className='button-order'>Order</div>
                            <div className='button-delete' onClick={() => Delete(item.id)}>Delete</div>
                            </div>
                        </div>

                    </div>
                ))
            )}

        </div>
    );
    function Delete(itemId) {

    const updatedCart = cart.filter(item => item.id !== itemId);

    setCart(updatedCart);

    localStorage.setItem("cart", JSON.stringify(updatedCart));
}
}

export default Order;