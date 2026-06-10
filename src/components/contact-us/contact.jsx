import React from 'react';
import './contact.css';

function Contact() {
    return (
        <div className='Contact container-fluid row g-0'>
            <div className="form-side col-lg-6 col-12 ps-5 pe-5 gap-3">
                <h2 style={{ color: "rgb(255, 174, 0)", fontWeight: "700", }}>Contact us</h2>
                <div className="input-group text-dark gap-3 row g-0" style={{ height: "50px", }}>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Name:"
                        aria-label="Name"
                    />
                </div>
                <div className="input-group text-dark gap-3 row g-0" style={{ height: "50px", }}>
                    <input
                        type="email"
                        className="form-control"
                        placeholder="Email:"
                        aria-label="Email"
                    />
                </div>
                <div className="input-group input-group-lg" style={{ height: "140px" }}>
                    <input
                        type="text"
                        className="form-control"
                        aria-label="Sizing example input"
                        aria-describedby="inputGroup-sizing-lg"
                        placeholder="Message:"
                    />
                </div>
                <div className='button-send'>Send</div>
            </div>
            <div className="location-side col-lg-6 col-12">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2995.2923!2d69.2401!3d41.2995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sTashkent!5e0!3m2!1sen!2s!4v0000000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Google Map"
                />
            </div>
        </div>
    )
}
export default Contact;