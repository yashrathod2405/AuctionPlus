import React from "react";
import "./BidHistory.css";
import review2 from "../../img/review-1.jpg";
import review1 from "../../img/review-2.jpg";
import review3 from "../../img/review-3.jpg";

const BidHistory = ({ historyAmount }) => {
  const UpdatesData = [
    {
      img: review1,
      name: "Raiyyan",
      noti: "Place bid of Rs.",
      time: "30 sec ago",
    },
  ];
  return (
    <div className="Updates">
      {UpdatesData.map((update) => {
        return (
          <div className="childupdate">
            {historyAmount.map((amount, index) => (
              <div key={index} className="BidUpdate">
                <img src={update.img}></img>
                <div className="noti">
                  <div style={{ marginBottom: "0.5rem" }}>
                    <span>{update.name}</span>

                    <span> {update.noti}</span>
                  </div>
                  <span>{update.time}</span>
                </div>
                {amount}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
};

export default BidHistory;
