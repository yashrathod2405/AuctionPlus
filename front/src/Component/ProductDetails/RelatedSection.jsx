import React from "react";
// import Product1 from "../img/product-1.jpg";
import Product2 from "../../img/antique1.jpeg";
import Product3 from "../../img/antique2.jpeg";
// import Product4 from "../img/product-4.jpg";
import Product5 from "../../img/antique7.jpg";
// import Product6 from "../img/product-6.jpg";
import Product7 from "../../img/antique5.jpeg";
// import Product8 from "../img/product-8.jpg";
import Product9 from "../../img/antique3.jpeg";
import Product10 from "../../img/antique6.jpg";

export const RelatedSection = () => {
  const Data = [
    {
      productName: "An Antique Table",
      imageSource: Product10,
      price: "120",
    },
    {
      productName: "A HandGun -Show Piece",
      imageSource: Product7,
      price: "200",
    },
    {
      productName: "Globe",
      imageSource: Product9,
      price: "340",
    },
    {
      productName: "A Look Lady Face",
      imageSource: Product3,
      price: "120",
    },
    {
      productName: "A Antique Catel",
      imageSource: Product5,
      price: "406",
    },
    {
      productName: "A Vintage Watch",
      imageSource: Product2,
      price: "90",
    },
  ];
  return (
    <div className="product">
      <div className="section-header">
        <h1>Related Auctions</h1>
      </div>

      <div className="row align-items-center product-slider product-slider-3">
        {Data.map((Data, index) => {
          return (
            <div className="col-lg-4">
              <div className="product-item">
                <div key={index} className="product-title">
                  <a href="#">{Data.productName}</a>
                  <div className="ratting">
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                  </div>
                </div>
                <div className="product-image">
                  <a href="product-detail.html">
                    <img src={Data.imageSource} alt="Product Image" />
                  </a>
                  <div className="product-action">
                    <a href="#">
                      <i className="fa fa-cart-plus"></i>
                    </a>
                    <a href="#">
                      <i className="fa fa-heart"></i>
                    </a>
                    <a href="#">
                      <i className="fa fa-search"></i>
                    </a>
                  </div>
                </div>
                <div className="product-price">
                  <h3>
                    <span>$</span>
                    {Data.price}
                  </h3>
                  <a className="btn" href="">
                    <i className="fa fa-shopping-cart"></i>Join Bid
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
