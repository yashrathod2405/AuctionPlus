import React from "react";
import { Link } from "react-router-dom";
import Logo from "../../img/Logo3.png";
const BottomBar = () => {
  return (
    <div className="bottom-bar">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-md-3">
            <div className="logo">
              <i class="fa fa">
                <Link to="index.html">
                  <img src={Logo} alt="Logo" style={{ height: "60px" }} />
                  <span
                    style={{
                      color: "black",
                      fontSize: "29px",
                      fontWeight: "99",
                    }}>
                    A
                  </span>
                  uction
                </Link>{" "}
                <span style={{ fontSize: "1rem" }}> +</span>
              </i>
            </div>
          </div>
          <div className="col-md-6">
            <div className="search">
              <input type="text" placeholder="Search" className="Search" />
              <button className="btn btn-primary">
                <i className="fa fa-search"></i>
              </button>
            </div>
          </div>
          <div className="col-md-3">
            <div className="user">
              <Link to="wishlist.html" className="btn wishlist">
                <i class="fa-regular fa-bell"></i>
                <span>(0)</span>
              </Link>
              <Link to="/ProfilePage" className="btn cart">
                <i class="fa-solid fa-user"></i>
                {/* <span>(0)</span> */}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BottomBar;
