import React from 'react';
import './about.css'

function About() {
    return (
        <div className="About container-fluid g-0 row">
         <div className="about-side col-xl-7 col-12 gap-3 ps-5 pe-5">
            <h2 style={{color: "rgb(255, 174, 0)",fontWeight: "700",paddingTop: "20px",}}>About us</h2>
            <h5 style={{maxWidth: "760px",}}>Welcome to Karious watches, where time beats with style and sophistication. At Karious watches, we believe that a watch is more than just a timekeeping device-it's an expression of your Karious watches, your rhythm, and your individuality. Founded with a passion for horology and a dedication to excellence, Karious watches is committed to crafting exceptional timepieces that resonate with your unique Karious watches.</h5>
            <h5 style={{maxWidth: "760px",}}>Our journey began with a vision to infuse the heartbeat of innovation into every watch we create-a fusion of cutting-edge design, precision engineering, and timeless elegance. Each Karious watches timepiece is meticulously crafted to the highest standards of quality, embodying the Karious watches of modern horology and the spirit of timeless craftsmanship.</h5>
         </div>
        <div className="images-side pt-3 col-xl-5 col-12 ps-0 ps-xl-5 d-flex align-items-center justify-content-center align-items-xl-start justify-content-xl-start">
    <div className="main-picture">
    </div>
         </div>
        </div>
    )
}
export default About;