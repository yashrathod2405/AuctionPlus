import React, { useState } from "react";
import "./Login.css";

const LoginPopup = () => {
  const [isLoginPopupOpen, setLoginPopupOpen] = useState(true);
  const [isSignupPopupOpen, setSignupPopupOpen] = useState(true);
  const closeLoginPopup = () => {
    setLoginPopupOpen(false);
  };

  const openSignupPopup = () => {
    // Add logic to open the signup popup
  };

  return (
    <>
      {isLoginPopupOpen && (
        <div id="loginPopup" className="overlay">
          <div className="popup">
            <div className="login-Container">
              <span className="close" onClick={closeLoginPopup}>
                &times;
              </span>
              <i className="fa-solid fa-lock" style={{ marginTop: "10px" }}></i>
              <h1>Login</h1>
              <form>
                <input
                  type="email"
                  placeholder="Email Address *"
                  className="input"
                />
                <input
                  type="password"
                  placeholder="Password *"
                  className="input"
                />
                <div className="Remember">
                  <input type="checkbox" />
                  <p className="rememberme">Remember me</p>
                </div>
                <button className="submit">Login</button>
                <div className="bottom">
                  <p className="newaccount">
                    <a href="#" className="link">
                      Forgot password?
                    </a>{" "}
                    Don't have an account?
                    <span>
                      <a onClick={openSignupPopup} className="link">
                        Signup
                      </a>
                    </span>
                  </p>
                  <p className="Copyright">Copyright © Your Website 2023.</p>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LoginPopup;
