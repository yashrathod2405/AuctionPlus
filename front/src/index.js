import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// import PopupComponent from "./Component/Login";
import { Auth0Provider } from "@auth0/auth0-react";
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Auth0Provider
        domain="dev-7vj6a6prfsk7w3ut.us.auth0.com"
        clientId="4QcG6jpoiCqQqdThc5SfmJhUNliWmd9m"
        authorizationParams={{
          redirect_uri: window.location.origin,
        }}>
        <App />
      </Auth0Provider>
      {/* <PopupComponent /> */}
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();
