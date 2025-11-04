import React from "react";
import { Link } from "react-router-dom";
import BottomBar from "./BottomNan";
import { useAuth0 } from "@auth0/auth0-react";

const Navbar = () => {
  const { user, isAuthenticated, isLoading, logout, loginWithRedirect } =
    useAuth0();
  return (
    <>
      <div className="nav">
        <div className="container-fluid">
          <nav className="navbar navbar-expand-md bg-dark navbar-dark">
            <Link to="#" className="navbar-brand">
              MENU
            </Link>
            <button
              type="button"
              className="navbar-toggler"
              data-toggle="collapse"
              data-target="#navbarCollapse">
              <span className="navbar-toggler-icon"></span>
            </button>

            <div
              className="collapse navbar-collapse justify-content-between"
              id="navbarCollapse">
              <div className="navbar-nav mr-auto">
                <Link to="/" className="nav-item nav-link active">
                  Home
                </Link>
                <Link to="product-list" className="nav-item nav-link">
                  Products
                </Link>

                <Link to="checkout.html" className="nav-item nav-link">
                  Checkout
                </Link>
                <Link to="my-account.html" className="nav-item nav-link">
                  My Account
                </Link>
              </div>
              <div className="navbar-nav ml-auto">
                {isAuthenticated && (
                  <div>
                    <span style={{ color: "#e5e5e5" }}>
                      {user.name}
                      {user.email}
                    </span>
                    &nbsp;
                  </div>
                )}
                {isAuthenticated ? (
                  <Link
                    to="/"
                    className="nav-item nav-link"
                    onClick={() =>
                      logout({
                        logoutParams: { returnTo: window.location.origin },
                      })
                    }>
                    <i class="fa-solid fa-right-from-bracket">&nbsp;</i>
                    <span>Log Out</span>
                  </Link>
                ) : (
                  <div className="nav-item dropdown">
                    <Link
                      to="#"
                      className="nav-link dropdown-toggle"
                      data-toggle="dropdown">
                      User Account
                    </Link>
                    <div className="dropdown-menu">
                      <Link
                        to="#"
                        className="dropdown-item"
                        onClick={() => loginWithRedirect()}>
                        Login
                      </Link>
                      <Link to="#" className="dropdown-item">
                        Register
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </nav>
        </div>
      </div>
      <BottomBar />
    </>
  );
};

export default Navbar;
