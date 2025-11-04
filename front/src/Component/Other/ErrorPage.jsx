import React from "react";
import "./ErrorPage.css";

export const ErrorPage = () => {
  return (
    <div className="ErrorSection">
      <div className="ErrorIconSection">
        <div className="ErrorIcon">
          {" "}
          <i class="fa-solid fa-triangle-exclamation"></i>
        </div>
        <h1>&nbsp;&nbsp;Page Not Found</h1>
      </div>
      <hr />
      <span> This page is no longer in Existance</span>
    </div>
  );
};
