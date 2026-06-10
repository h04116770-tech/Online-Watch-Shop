import React from 'react'
import "./sign.css"

function Sign() {
  return (
    <div className='Sign'>
        <div className="sign-con gap-3">
            <h2>Log in</h2>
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
                <div className="input-group text-dark gap-3 row g-0" style={{ height: "50px" }}>
                    <input
                        type="email"
                        className="form-control"
                        placeholder="Password:"
                        aria-label="Password"
                    />
                </div>
                <div className='button-login'>Login</div>
        </div>
    </div>
  )
}

export default Sign;