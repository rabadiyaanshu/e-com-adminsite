import React, { useRef } from "react";
import useChart from "../Componet/SalesChart";

function SalesCard({ title, value, percentage, since, thisWeek, lastWeek }) {
  const canvasRef = useRef(null);
  
  
  useChart(canvasRef, ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], [12, 19, 3, 5, 2, 3, 7]);

  return (
    <div className="card">
      <div className="card-header border-0">
        <div className="d-flex justify-content-between">
          <h3 className="card-title">{title}</h3>
          <a href="#">{/* javascript:void(0); */}View Report</a>
        </div>
      </div>
      <div className="card-body">
        <div className="d-flex">
          <p className="d-flex flex-column">
            <span className="text-bold text-lg">{value}</span>
            <span>{title} Over Time</span>
          </p>
          <p className="ml-auto d-flex flex-column text-right">
            <span className={percentage >= 0 ? "text-success" : "text-danger"}>
              <i className={`fas ${percentage >= 0 ? "fa-arrow-up" : "fa-arrow-down"}`} /> {percentage}%
            </span>
            <span className="text-muted">{since}</span>
          </p>
        </div>
        
      
        <div className="position-relative mb-4" style={{ height: "200px" }}>
          <canvas ref={canvasRef} />
        </div>

        <div className="d-flex flex-row justify-content-end">
          <span className="mr-2">
            <i className="fas fa-square text-primary" /> {thisWeek}
          </span>
          <span>
            <i className="fas fa-square text-gray" /> {lastWeek}
          </span>
        </div>
      </div>
    </div>
  );
}

export default SalesCard;
