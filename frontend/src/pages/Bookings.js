import { message, Modal, Table } from "antd";
import moment from "moment";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import PageTitle from "../components/PageTitle";
import { axiosInstance } from "../helpers/axiosInstance";
import { HideLoading, ShowLoading } from "../redux/alertsSlice";
import { useReactToPrint } from "react-to-print";

function Bookings() {
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [bookings, setBookings] = useState([]);
  const dispatch = useDispatch();

  const getBookings = async () => {
    try {
      dispatch(ShowLoading());
      const response = await axiosInstance.post(
        "/api/bookings/get-bookings-by-user-id",
        {}
      );
      dispatch(HideLoading());
      if (response.data.success) {
        const mappedData = response.data.data.map((booking) => {
          return {
            ...booking,
            ...booking.bus,
            key: booking._id,
          };
        });
        setBookings(mappedData);
      } else {
        message.error(response.data.message);
      }
    } catch (error) {
      dispatch(HideLoading());
      message.error(error.message);
    }
  };

  const columns = [
    {
      title: "Bus Name",
      dataIndex: "name",
      key: "bus",
    },
    {
      title: "Bus Number",
      dataIndex: "number",
      key: "number",
    },
    {
      title: "Journey Date",
      dataIndex: "journeyDate",
      render: (text) => moment(text).format("DD/MM/YYYY"),
    },
    {
      title: "Journey Time",
      dataIndex: "departure",
    },
    {
      title: "Seats",
      dataIndex: "seats",
      render: (seats) => {
        return seats.join(", ");
      },
    },
    {
      title: "Action",
      dataIndex: "action",
      render: (text, record) => (
        <div>
          <button
            className="secondary-btn"
            style={{ padding: "5px 15px", fontSize: "14px" }}
            onClick={() => {
              setSelectedBooking(record);
              setShowPrintModal(true);
            }}
          >
            Print Ticket
          </button>
        </div>
      ),
    },
  ];

  useEffect(() => {
    getBookings();
  }, []);

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  return (
    <div>
      <PageTitle title="My Bookings" />
      <div className="bookings-table">
        <Table dataSource={bookings} columns={columns} />
      </div>

      {showPrintModal && (
        <Modal
          title="Print Ticket"
          onCancel={() => {
            setShowPrintModal(false);
            setSelectedBooking(null);
          }}
          open={showPrintModal}
          okText="Print"
          onOk={handlePrint}
        >
          <div className="ticket-print" ref={componentRef}>
            <div style={{ padding: "30px", border: "2px solid #ddd", borderRadius: "10px" }}>
              <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#AC4425" }}>
                Bus Ticket
              </h2>
              <hr />
              <p><strong>Bus Name:</strong> {selectedBooking.name}</p>
              <p><strong>Bus Number:</strong> {selectedBooking.number}</p>
              <p><strong>Route:</strong> {selectedBooking.from} → {selectedBooking.to}</p>
              <hr />
              <p><strong>Journey Date:</strong> {moment(selectedBooking.journeyDate).format("DD/MM/YYYY")}</p>
              <p><strong>Departure Time:</strong> {selectedBooking.departure}</p>
              <p><strong>Arrival Time:</strong> {selectedBooking.arrival}</p>
              <hr />
              <p><strong>Seat Numbers:</strong> {selectedBooking.seats.join(", ")}</p>
              <hr />
              <p><strong>Total Amount:</strong> €{selectedBooking.price * selectedBooking.seats.length}</p>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Bookings;