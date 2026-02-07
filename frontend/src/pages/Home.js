import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { axiosInstance } from "../helpers/axiosInstance";
import { HideLoading, ShowLoading } from "../redux/alertsSlice";
import { message, Row, Col, DatePicker } from "antd";
import Bus from "../components/Bus";
import moment from "moment";

function Home() {
  const [buses, setBuses] = useState([]);
  const [filters, setFilters] = useState({
    from: "",
    to: "",
    journeyDate: moment().format("YYYY-MM-DD"),
  });
  const dispatch = useDispatch();

  const getBuses = async () => {
    try {
      dispatch(ShowLoading());
      const response = await axiosInstance.post("/api/buses/get-all-buses", filters);
      dispatch(HideLoading());
      if (response.data.success) {
        setBuses(response.data.data);
      } else {
        message.error(response.data.message);
      }
    } catch (error) {
      dispatch(HideLoading());
      message.error(error.message);
    }
  };

  useEffect(() => {
    getBuses();
  }, []);

  return (
    <div>
      <h1 className="page-title">Available Buses</h1>
      
      <div className="filters-section">
        <Row gutter={[15, 15]} className="filters-row">
          <Col lg={6} sm={12} xs={24}>
            <div className="filter-item">
              <label>From</label>
              <input
                type="text"
                className="ant-input"
                placeholder="Enter source"
                value={filters.from}
                onChange={(e) => setFilters({ ...filters, from: e.target.value })}
              />
            </div>
          </Col>
          
          <Col lg={6} sm={12} xs={24}>
            <div className="filter-item">
              <label>To</label>
              <input
                type="text"
                className="ant-input"
                placeholder="Enter destination"
                value={filters.to}
                onChange={(e) => setFilters({ ...filters, to: e.target.value })}
              />
            </div>
          </Col>
          
          <Col lg={6} sm={12} xs={24}>
            <div className="filter-item">
              <label>Journey Date</label>
              <DatePicker
                className="ant-input"
                value={moment(filters.journeyDate)}
                onChange={(date) =>
                  setFilters({ ...filters, journeyDate: date.format("YYYY-MM-DD") })
                }
                format="DD/MM/YYYY"
              />
            </div>
          </Col>
          
          <Col lg={6} sm={12} xs={24}>
            <button className="filter-button" onClick={getBuses}>
              Search Buses
            </button>
          </Col>
        </Row>
      </div>

      <div className="buses-grid">
        {buses
          .filter((bus) => bus.status === "Yet To Start")
          .map((bus) => (
            <Bus bus={bus} key={bus._id} />
          ))}
      </div>

      {buses.filter((bus) => bus.status === "Yet To Start").length === 0 && (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <h2>No buses found for the selected route and date</h2>
        </div>
      )}
    </div>
  );
}

export default Home;