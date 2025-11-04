import React, { useState, useRef } from "react";
import BidHistory from "./BidHistory";
import review from "../../img/review-2.jpg";
import Product11 from "../../img/SSJ4lim.jpg";
import Product12 from "../../img/SSJBK.jpeg";
import Product13 from "../../img/SSJBK2.jpg";
import handgun1 from "../../img/handgun1.jpg";
import handgun2 from "../../img/handgun2.jpg";
import handgun3 from "../../img/handgun3.jpg";

import "slick-carousel/slick/slick.css";
import { Carousel } from "react-bootstrap";
import "slick-carousel/slick/slick-theme.css";
import { RelatedSection } from "./RelatedSection";

const SliderPanel = () => {
  // THIS IS THE CODE FOR RANGE BAR
  const [selectedAmount, setSelectedAmount] = useState(0);
  const [history, setHistory] = useState([]);
  const [currentBid, setCurrentBid] = useState(0);
  const [showPopover, setShowPopover] = useState(false);
  const [manualInput, setManualInput] = useState("");
  const images = [handgun1, handgun2, handgun3];

  const popoverRef = useRef(null);

  const handleInputChange = (event) => {
    const amount = Math.max(0, parseInt(event.target.value));
    setSelectedAmount(amount);
    setManualInput(amount.toString());
  };

  const handleManualInputChange = (event) => {
    const inputValue = event.target.value;
    setManualInput(inputValue);

    // Parse the input value as an integer
    const amount = Math.max(0, parseInt(inputValue, 10));

    if (amount >= parseInt(document.getElementById("moneyScrollbar").min)) {
      setSelectedAmount(amount);
    }
  };

  const handleMouseEnter = () => {
    setShowPopover(true);
  };

  const handleMouseLeave = () => {
    setShowPopover(false);
  };

  const handleButtonClick = () => {
    if (
      manualInput !== "" &&
      parseInt(manualInput) >=
        parseInt(document.getElementById("moneyScrollbar").min)
    ) {
      const newAmount = parseInt(manualInput);
      setHistory((prevHistory) => [...prevHistory, newAmount]);
      setCurrentBid(newAmount);

      const scrollbar = document.getElementById("moneyScrollbar");
      const newMin = Math.max(newAmount * 1.01, 0);
      scrollbar.min = newMin;
      scrollbar.max = newAmount * 2;

      setSelectedAmount(newAmount);
      setManualInput("");
    }
  };

  const handlePopoverTimeout = () => {
    setTimeout(() => {
      setShowPopover(false);
    }, 3000); // Adjust the timeout duration as needed
  };

  return (
    <>
      <div className="breadcrumb-wrap">
        <div className="container-fluid">
          <ul className="breadcrumb">
            <li className="breadcrumb-item">
              <a href="#">Home</a>
            </li>
            <li className="breadcrumb-item">
              <a href="#">Products</a>
            </li>
            <li className="breadcrumb-item active">
              3 Antique handguns from 90's
            </li>
          </ul>
        </div>
      </div>

      <div className="product-detail">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-8">
              <div className="product-detail-top">
                <div className="row align-items-center">
                  <div className="col-md-5">
                    <Carousel
                      interval={3000}
                      pause={false}
                      className="carousel-fade normal-slider">
                      {images.map((image, index) => (
                        <Carousel.Item key={index}>
                          <img
                            className="d-block w-100 carousel-image"
                            src={image}
                            alt={`Slide ${index + 1}`}
                          />
                        </Carousel.Item>
                      ))}
                    </Carousel>

                    <style jsx>{`
                      .carousel-image {
                        max-width: 100%;
                        height: 400px;
                        object-fit: contain;
                        border-radius: 8px;
                        aspect-ratio: 3/2;
                        border: 1px solid #fff;
                        background-color: #fff;
                        mix-blend-mode: multiply;
                      }
                      .carousel-control-prev,
                      .carousel-control-next {
                        transition: 0.1s;
                        width: 20%;
                        font-size: 3rem;
                      }

                      .carousel-control-prev-icon,
                      .carousel-control-next-icon {
                        background-color: #167d7f;
                        border-radius: 50%;
                        padding: 10px;
                        margin: 7px;
                        border: 1px solid #167d7f;
                        border-radius: 4px;
                      }

                      .carousel-indicators {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                      }

                      .carousel-indicators img {
                        width: 50px;
                        height: 50px;
                        border-radius: 50%;
                        margin: 0 5px;
                        cursor: pointer;
                      }
                    `}</style>
                  </div>
                  <div className="col-md-6">
                    <div className="product-content">
                      <div className="title">
                        <h2>3 Antique handguns from 90's</h2>
                      </div>
                      <div className="ratting">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                      </div>
                      <a href="/ProfilePage" className="HostProfile">
                        <img src={review} className="HostProfileimg"></img>
                        <span>Jishan</span>
                      </a>
                      <hr></hr>
                      <div className="price">
                        <h4>Current&nbsp;Bid:</h4>
                        <p style={{ fontSize: "23px", paddingLeft: "20px" }}>
                          Rs.{currentBid}
                        </p>
                      </div>
                      <div className="price">
                        <div>
                          <div
                            style={{
                              float: "left",
                              marginRight: "20px",
                              position: "relative",
                            }}>
                            <input
                              type="range"
                              id="moneyScrollbar"
                              min="100"
                              max="1200"
                              step="1"
                              value={selectedAmount}
                              onInput={handleInputChange}
                              onMouseEnter={() => {
                                handleMouseEnter();
                                handlePopoverTimeout();
                              }}
                              onMouseLeave={handleMouseLeave}
                            />
                            {showPopover && (
                              <div
                                ref={popoverRef}
                                style={{
                                  position: "absolute",
                                  top: "-30px",
                                  left: "50%",
                                  transform: "translateX(-50%)",
                                  backgroundColor: "#fff",
                                  padding: "5px",
                                  borderRadius: "5px",
                                  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                                }}>
                                {selectedAmount}
                              </div>
                            )}
                          </div>

                          <span></span>

                          <div></div>
                        </div>
                      </div>
                      <div className="placeBId">
                        <h4>Place&nbsp;Bid:&nbsp;</h4>
                        <div className="plb">
                          <button className="btn-minus">
                            <i className="fa fa-minus"></i>
                          </button>
                          <input
                            type="number"
                            value={manualInput}
                            onChange={handleManualInputChange}
                            style={{ textAlign: "center", width: "50%" }}
                          />
                          <button className="btn-plus">
                            <i className="fa fa-plus"></i>
                          </button>
                        </div>
                      </div>

                      <div className="action">
                        <div className="btn" onClick={handleButtonClick}>
                          <i class="fa-solid fa-gavel"></i>&nbsp;
                          <span>Bid Now</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row product-detail-bottom">
                <div className="col-lg-12">
                  <ul className="nav nav-pills nav-justified">
                    <li className="nav-item">
                      <a
                        className="nav-link active"
                        data-toggle="pill"
                        href="#description">
                        Description
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link"
                        data-toggle="pill"
                        href="#specification">
                        Chat
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link"
                        data-toggle="pill"
                        href="#reviews">
                        Reviews (1)
                      </a>
                    </li>
                  </ul>

                  <div className="tab-content">
                    <div id="description" className="container tab-pane active">
                      <h4>Product description</h4>
                      <p>
                        Introducing the ultimate collector's item for all
                        devoted Goku fans - the Limited Edition Goku Figurine
                        Set featuring both the awe-inspiring Super Saiyan Blue
                        Kaioken and the legendary Super Saiyan 4 forms! Crafted
                        with meticulous attention to detail, this exclusive set
                        captures the essence of Goku's most powerful
                        transformations in a dynamic and captivating display.
                        The Super Saiyan Blue Kaioken form showcases Goku's
                        intensity and raw power as he unleashes the combined
                        might of Super Saiyan Blue and the Kaio-Ken technique.
                        The figurine perfectly encapsulates the fiery aura and
                        heightened energy, making it a true centerpiece for any
                        Dragon Ball Z enthusiast.
                      </p>
                      <h4>Product specification</h4>
                      <ul>
                        <li>Lorem ipsum dolor sit amet</li>
                        <li>Lorem ipsum dolor sit amet</li>
                        <li>Lorem ipsum dolor sit amet</li>
                        <li>Lorem ipsum dolor sit amet</li>
                        <li>Lorem ipsum dolor sit amet</li>
                      </ul>
                    </div>
                    <div id="specification" className="container tab-pane fade">
                      <div className="reviewer">
                        Phasellus Gravida - <span>01 Jan 2020</span>
                      </div>
                      <div className="ratting">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star"></i>
                      </div>
                      <p>
                        Sed ut perspiciatis unde omnis iste natus error sit
                        voluptatem accusantium doloremque laudantium, totam rem
                        aperiam.
                      </p>
                    </div>
                    <div id="reviews" className="container tab-pane fade">
                      <div className="reviews-submitted">
                        <div className="reviewer">
                          Phasellus Gravida - <span>01 Jan 2020</span>
                        </div>
                        <div className="ratting">
                          <i className="fa fa-star"></i>
                          <i className="fa fa-star"></i>
                          <i className="fa fa-star"></i>
                          <i className="fa fa-star"></i>
                          <i className="fa fa-star"></i>
                        </div>
                        <p>
                          Sed ut perspiciatis unde omnis iste natus error sit
                          voluptatem accusantium doloremque laudantium, totam
                          rem aperiam.
                        </p>
                      </div>
                      <div className="reviews-submit">
                        <h4>Give your Review:</h4>
                        <div className="ratting">
                          <i className="far fa-star"></i>
                          <i className="far fa-star"></i>
                          <i className="far fa-star"></i>
                          <i className="far fa-star"></i>
                          <i className="far fa-star"></i>
                        </div>
                        <div className="row form">
                          <div className="col-sm-12">
                            <textarea placeholder="Review"></textarea>
                          </div>
                          <div className="col-sm-12">
                            <button>Submit</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <RelatedSection />
            </div>
            <div className="col-lg-4 sidebar">
              <div className="sidebar-widget category">
                <h2
                  className="title"
                  style={{
                    backgroundColor: "#167d7f",
                    fontSize: "2.1rem",
                    color: "white",
                    padding: "20px",
                    marginTop: "-20px",

                    justifyItems: "center",
                  }}>
                  Bid History:
                </h2>
                <div>
                  <BidHistory historyAmount={history} />
                </div>
                {/* <nav className="navbar bg-light">
                  <ul className="navbar-nav">
                    <li className="nav-item">
                      <a className="nav-link" href="#">
                        <i className="fa fa-female"></i>Fashion & Beauty
                      </a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="#">
                        <i className="fa fa-child"></i>Kids & Babies Clothes
                      </a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="#">
                        <i className="fa fa-tshirt"></i>Men & Women Clothes
                      </a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="#">
                        <i className="fa fa-mobile-alt"></i>Gadgets &
                        Accessories
                      </a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="#">
                        <i className="fa fa-microchip"></i>Electronics &
                        Accessories
                      </a>
                    </li>
                  </ul>
                </nav> */}
              </div>

              {/* <div className="sidebar-widget widget-slider">
                <div className="sidebar-slider normal-slider">
                  <div className="product-item">
                    <div className="product-title">
                      <a href="#">Product Name</a>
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
                        <img src="img/product-7.jpg" alt="Product Image" />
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
                        <span>$</span>99
                      </h3>
                      <a className="btn" href="">
                        <i className="fa fa-shopping-cart"></i>Buy Now
                      </a>
                    </div>
                  </div>
                  <div className="product-item">
                    <div className="product-title">
                      <a href="#">Product Name</a>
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
                        <img src="img/product-8.jpg" alt="Product Image" />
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
                        <span>$</span>99
                      </h3>
                      <a className="btn" href="">
                        <i className="fa fa-shopping-cart"></i>Buy Now
                      </a>
                    </div>
                  </div>
                  <div className="product-item">
                    <div className="product-title">
                      <a href="#">Product Name</a>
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
                        <img src="img/product-9.jpg" alt="Product Image" />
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
                        <span>$</span>99
                      </h3>
                      <a className="btn" href="">
                        <i className="fa fa-shopping-cart"></i>Buy Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="sidebar-widget brands">
                <h2 className="title">Our Brands</h2>
                <ul>
                  <li>
                    <a href="#">Nulla </a>
                    <span>(45)</span>
                  </li>
                  <li>
                    <a href="#">Curabitur </a>
                    <span>(34)</span>
                  </li>
                  <li>
                    <a href="#">Nunc </a>
                    <span>(67)</span>
                  </li>
                  <li>
                    <a href="#">Ullamcorper</a>
                    <span>(74)</span>
                  </li>
                  <li>
                    <a href="#">Fusce </a>
                    <span>(89)</span>
                  </li>
                  <li>
                    <a href="#">Sagittis</a>
                    <span>(28)</span>
                  </li>
                </ul>
              </div> */}

              {/* <div className="sidebar-widget tag">
                <h2 className="title">Tags Cloud</h2>
                <a href="#">Lorem ipsum</a>
                <a href="#">Vivamus</a>
                <a href="#">Phasellus</a>
                <a href="#">pulvinar</a>
                <a href="#">Curabitur</a>
                <a href="#">Fusce</a>
                <a href="#">Sem quis</a>
                <a href="#">Mollis metus</a>
                <a href="#">Sit amet</a>
                <a href="#">Vel posuere</a>
                <a href="#">orci luctus</a>
                <a href="#">Nam lorem</a>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SliderPanel;
