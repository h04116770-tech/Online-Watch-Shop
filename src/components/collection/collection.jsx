import React from 'react';
import './collection.css'
import image1 from "./image1.jpg"
import image2 from "./image2.jpg"
import image3 from "./image3.jpg"
import image4 from "./image4.jpg"
let collections = [
    {
        id: 17,
        name: "Graff Diamonds Hallucination",
        info: "Rare multi-colored diamonds set in platinum base.",
        price: "$55,000,000",
        image: image1,
    },
    {
        id: 18,
        name: "Graff Diamonds",
        info: "Versatile diamond watch with removable center piece.",
        price: "$40,000,000",
        image: image2,
    },
    {
        id: 19,
        name: "Patek Philippe Grandmaster",
        info: "Highly complicated watch with twenty unique functions.",
        price: "$31,000,000",
        image: image3,
    },
    {
        id: 20,
        name: "Breguet Marie-Antoinette",
        info: "Historic pocket watch taking forty years completion.",
        price: "$30,000,000",
        image: image4,
    },
];
function Collection() {
    return (
        <div className='Collection container-fluid row g-0 gap-3'>
         <div className="header col-12 text-light gap-3">
            <h2 style={{color: "rgb(255, 174, 0)",fontWeight: "700",}}>Our Collections</h2>
            <h5 style={{maxWidth: "1000px",textAlign: "center",}}>Introducing our exquisite collection of watches, each timepiece is a masterpiece of craftsmanship and style. From sleek and modern designs to timeless classics, our collection offers something for every discerning individual.</h5>
         </div>
         <div className="collections-card col-12 gap-3">
            {collections.map((product) => (
                <div key={product.id} className='card-collection'>
                    <div className='card-img' style={{
                        width: "100%",
                        height: "200px",
                        background: `url(${product.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                    }}></div>
                    <div className='card-body'>
                            <h5 className='card-title'>{product.name}</h5>
                            <p className='card-text'>{product.info}</p>
                            <p className='card-price'>{product.price}</p>
                            <div className='button-order' onClick={(e) => AddCard(product)}>Add to Basket</div>
                        </div>
                </div>
            ))}
         </div>
        </div>
    )
    function AddCard(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let alreadyAdded = cart.find(
        (item) => item.id === product.id
    );

    if (alreadyAdded) {
        alert("collection already added");
        return;
    }

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to the Basket.");
}
}
export default Collection;