import React from "react";
import { useNavigate } from "react-router-dom";

function Bus({ bus }) {
  const navigate = useNavigate();
  
  return (
    <div className="bus-card">
      <h3>{bus.name}</h3>
      <hr style={{ border: 'none', borderTop: '1px solid #e5e7eb', margin: '12px 0' }} />
      
      <div className="bus-info">
        <div className="bus-info-item">
          <span className="bus-info-label">From</span>
          <span className="bus-info-value">{bus.from}</span>
        </div>
        <div className="bus-info-item">
          <span className="bus-info-label">To</span>
          <span className="bus-info-value">{bus.to}</span>
        </div>
        <div className="bus-info-item">
          <span className="bus-info-label">Price</span>
          <span className="bus-info-value">€{bus.price}</span>
        </div>
        <div className="bus-info-item">
          <span className="bus-info-label">Journey Date</span>
          <span className="bus-info-value">{bus.journeyDate}</span>
        </div>
      </div>
      
      <button 
        className="book-button"
        onClick={() => navigate(`/book-now/${bus._id}`)}
      >
        Book Now
      </button>
    </div>
  );
}

export default Bus;