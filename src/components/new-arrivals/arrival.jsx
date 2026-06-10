import React from 'react';
import './arrival.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState, useEffect } from 'react'

import watch1 from './watch1.jpg'
import watch2 from './watch2.jpg'
import watch3 from './watch3.jpg'
import watch4 from './watch4.jpg'
import watch5 from './watch5.jpg'
import watch6 from './watch6.jpg'
import watch7 from './watch7.jpg'
import watch8 from './watch8.jpg'
import watch9 from './watch9.jpg'
import watch10 from './watch10.jpg'
import watch11 from './watch11.jpg'
import watch12 from './watch12.jpg'
import watch13 from './watch13.jpg'
import watch14 from './watch14.jpg'
import watch15 from './watch15.jpg'
import watch16 from './watch16.jpg'

let products = [
    {
        id: 1,
        name: "Rolex Submariner",
        info: "Ultra-durable diving icon that matches any outfit and retains value.",
        price: "$15,000",
        image: watch1,
    },
    {
        id: 2,
        name: "Patek Philippe Nautilus",
        info: "The ultimate status symbol of luxury watches, featuring sleek profiles.",
        price: "$30,000",
        image: watch2,
    },
    {
        id: 3,
        name: "Audemars Piguet Royal Oak",
        info: "Bold octagonal design paired with an intricately hand-crafted elite dial.",
        price: "$35,000",
        image: watch3,
    },
    {
        id: 4,
        name: "Omega Speedmaster",
        info: "Legendary mechanical timepiece carrying an incredible historic legacy.",
        price: "$8,000",
        image: watch4,
    },
    {
        id: 5,
        name: "Grand Seiko Kodo",
        info: "Breathtaking open masterpiece delivering mechanical precision.",
        price: "$350,000",
        image: watch5,
    },
    {
        id: 6,
        name: "Cartier Santos",
        info: "Elegant, square-cased historical pilot watch featuring strap systems.",
        price: "$9,500",
        image: watch6,
    },
    {
        id: 7,
        name: "Overseas",
        info: "High-end, anti-magnetic luxury watch with interchangeable straps.",
        price: "$32,000",
        image: watch7,
    },
    {
        id: 8,
        name: "A. Lange & Söhne Lange 1",
        info: "Beautiful engineering showcasing an asymmetric layout dial faces.",
        price: "$45,000",
        image: watch8,
    },
    {
        id: 9,
        name: "Jaeger-LeCoultre Reverso",
        info: "Unique flipping case designed to protect crystal on elite dress watches.",
        price: "$11,000",
        image: watch9,
    },
    {
        id: 10,
        name: "Richard Mille RM 65-01",
        info: "Futuristic, virtually weightless carbon construct built for heavy shocks.",
        price: "$220,000",
        image: watch10,
    },
    {
        id: 11,
        name: "IWC Portugieser",
        info: "Clean, intellectual, and highly legible classic corporate business model.",
        price: "$8,500",
        image: watch11,
    },
    {
        id: 12,
        name: "Breitling Navitimer B01",
        info: "Legendary aviation equipped with a striking slide-rule bezel.",
        price: "$9,500",
        image: watch12,
    },
    {
        id: 13,
        name: "Tissot PRX Powermatic 80",
        info: "Best value watch worldwide, offering iconic luxury style and power reserves.",
        price: "$700",
        image: watch13,
    },
    {
        id: 14,
        name: "Tudor Black Bay 58",
        info: "Offers near-Rolex build quality and classic vintage dive charms.",
        price: "$3,900",
        image: watch14,
    },
    {
        id: 15,
        name: "Zenith Chronomaster Sport",
        info: "High-frequency automatic capable of measuring time accurately.",
        price: "$10,500",
        image: watch15,
    },
    {
        id: 16,
        name: "Omega Diver 300M",
        info: "Modern luxury featuring lightweight materials and precision engineering.",
        price: "$6,500",
        image: watch16,
    },
];

function Arrival() {
    return (
        <div className="Arrival container-fluid g-0 row">
            <div className='arrival-text col-12' style={{
                height: "100px",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                fontSize: "30px",
                fontWeight: "bold",
                color: "rgb(255, 174, 0)"
            }}>
                New Arrivals
            </div>

            <div className='text-con pt-2' style={{
                minHeight: "80px",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "center",
            }}>
                <div className='info-text' style={{
                    maxWidth: "1000px",
                    textAlign: "center",
                    fontSize: "18px",
                    color: "black"
                }}>
                    Discover our latest arrivals, where innovation meets sophistication in every timepiece. Unveiling cutting-edge designs and revolutionary technologie, our new arrivals redefine the boundaries of luxury watchmaking.
                </div>
            </div>

            <div className='container-cards container-fluid row g-0 gap-3 pb-5'>
                {products.map((product) => (
                    <div key={product.id} className='card'>

                        <div className='card-image'
                            style={{
                                width: "100%",
                                height: "200px",
                                backgroundImage: `url(${product.image})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center"
                            }}>
                        </div>

                        <div className='card-body'>
                            <h5 className='card-title'>{product.name}</h5>
                            <p className='card-text'>{product.info}</p>
                            <p className='card-price'>{product.price}</p>
                            <div className='button-pay' onClick={(e) => AddCard(product)}>Add to Basket</div>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    )
}
function AddCard(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let alreadyAdded = cart.find(
        (item) => item.id === product.id
    );

    if (alreadyAdded) {
        alert("Product already added");
        return;
    }

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to the Basket.");
}
export default Arrival;