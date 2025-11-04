import logo from "./logo.svg";
import "./App.css";
import "./Component/Footer/Footer.css";
import "./Component/Head&Bottom/Nav&Bottom.css";
import "./Component/User/Profile/ProfilePage.css";
import { Route, Routes } from "react-router-dom";
import Navbar from "./Component/Head&Bottom/Navbar2";

import React, { useEffect } from "react";

import SliderPanel from "./Component/ProductDetails/ProductDetails";
import Footer from "./Component/Footer/Footer";
import PrivacyPolicy from "./Component/Other/PrivaryPolicy";
import { ProfilePage } from "./Component/User/Profile/ProfilePage";
import { ErrorPage } from "./Component/Other/ErrorPage";
import SignInSide from "./Component/Forms/Signin";
import Signup from "./Component/Forms/Signup";
import Home from "./Component/Home/Home";

function App() {
  return (
    <div className="App">
      {/* <Navbar /> */}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ProductDetail" element={<SliderPanel />} />

        <Route path="/Signin" element={<SignInSide />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/ProfilePage" element={<ProfilePage />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
