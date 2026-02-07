import React from "react";
import { Row, Col } from "antd";

function SeatSelection({ selectedSeats, setSelectedSeats, bus }) {
  const capacity = bus.capacity;

  const selectOrUnselectSeats = (seatNumber) => {
    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter((seat) => seat !== seatNumber));
    } else {
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h3 style={{ marginBottom: '20px', fontSize: '18px', fontWeight: 600 }}>
        Select Your Seats
      </h3>
      
      <div className="seat-legend" style={{ 
        display: 'flex', 
        gap: '20px', 
        marginBottom: '24px',
        fontSize: '13px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ 
            width: '20px', 
            height: '20px', 
            background: '#e5e7eb', 
            borderRadius: '4px',
            border: '2px solid #d1d5db'
          }}></div>
          <span>Available</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ 
            width: '20px', 
            height: '20px', 
            background: '#10b981', 
            borderRadius: '4px' 
          }}></div>
          <span>Selected</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ 
            width: '20px', 
            height: '20px', 
            background: '#ef4444', 
            borderRadius: '4px' 
          }}></div>
          <span>Booked</span>
        </div>
      </div>

      <div className="bus-container" style={{
        background: 'white',
        padding: '24px',
        borderRadius: '12px',
        border: '1px solid #e5e7eb'
      }}>
        <Row gutter={[12, 12]}>
          {Array.from(Array(capacity).keys()).map((seat) => {
            const seatNumber = seat + 1;
            const isSelected = selectedSeats.includes(seatNumber);
            const isBooked = bus.seatsBooked.includes(seatNumber);
            
            let seatStyle = {
              height: '45px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '8px',
              cursor: isBooked ? 'not-allowed' : 'pointer',
              fontWeight: 600,
              fontSize: '14px',
              transition: 'all 0.2s ease',
              border: '2px solid',
            };

            if (isBooked) {
              seatStyle = {
                ...seatStyle,
                background: '#ef4444',
                color: 'white',
                borderColor: '#dc2626',
              };
            } else if (isSelected) {
              seatStyle = {
                ...seatStyle,
                background: '#10b981',
                color: 'white',
                borderColor: '#059669',
                transform: 'scale(1.05)',
              };
            } else {
              seatStyle = {
                ...seatStyle,
                background: '#f3f4f6',
                color: '#374151',
                borderColor: '#d1d5db',
              };
            }

            return (
              <Col span={6} key={seatNumber}>
                <div
                  style={seatStyle}
                  onClick={() => !isBooked && selectOrUnselectSeats(seatNumber)}
                  onMouseEnter={(e) => {
                    if (!isBooked) {
                      e.currentTarget.style.transform = 'scale(1.05)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isBooked && !isSelected) {
                      e.currentTarget.style.transform = 'scale(1)';
                    }
                  }}
                >
                  {seatNumber}
                </div>
              </Col>
            );
          })}
        </Row>
      </div>
    </div>
  );
}

export default SeatSelection;