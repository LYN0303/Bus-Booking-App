import React from "react";
import { Col, Form, message, Modal, Row, Input, Select } from "antd";
import { axiosInstance } from "../helpers/axiosInstance";
import { useDispatch } from "react-redux";
import { HideLoading, ShowLoading } from "../redux/alertsSlice";

function BusForm({
  showBusForm,
  setShowBusForm,
  type = "add",
  getData,
  selectedBus,
  setSelectedBus,
}) {
  const dispatch = useDispatch();

  const onFinish = async (values) => {
    try {
      dispatch(ShowLoading());
      let response = null;
      if (type === "add") {
        response = await axiosInstance.post("/api/buses/add-bus", values);
      } else {
        response = await axiosInstance.post("/api/buses/update-bus", {
          ...values,
          _id: selectedBus._id,
        });
      }
      if (response.data.success) {
        message.success(response.data.message);
      } else {
        message.error(response.data.message);
      }
      getData();
      setShowBusForm(false);
      setSelectedBus(null);

      dispatch(HideLoading());
    } catch (error) {
      message.error(error.message);
      dispatch(HideLoading());
    }
  };

  return (
    <Modal
      width={800}
      title={
        <div style={{ fontSize: '20px', fontWeight: 600 }}>
          {type === "add" ? "Add New Bus" : "Update Bus"}
        </div>
      }
      open={showBusForm}
      onCancel={() => {
        setSelectedBus(null);
        setShowBusForm(false);
      }}
      footer={null}
    >
      <Form layout="vertical" onFinish={onFinish} initialValues={selectedBus}>
        <Row gutter={[16, 16]}>
          <Col lg={24} xs={24}>
            <Form.Item label="Bus Name" name="name" rules={[{ required: true }]}>
              <Input placeholder="Enter bus name" size="large" />
            </Form.Item>
          </Col>

          <Col lg={12} xs={24}>
            <Form.Item label="Bus Number" name="number" rules={[{ required: true }]}>
              <Input placeholder="Enter bus number" size="large" />
            </Form.Item>
          </Col>

          <Col lg={12} xs={24}>
            <Form.Item label="Capacity" name="capacity" rules={[{ required: true }]}>
              <Input type="number" placeholder="Enter capacity" size="large" />
            </Form.Item>
          </Col>

          <Col lg={12} xs={24}>
            <Form.Item label="From" name="from" rules={[{ required: true }]}>
              <Input placeholder="Departure city" size="large" />
            </Form.Item>
          </Col>

          <Col lg={12} xs={24}>
            <Form.Item label="To" name="to" rules={[{ required: true }]}>
              <Input placeholder="Arrival city" size="large" />
            </Form.Item>
          </Col>

          <Col lg={8} xs={24}>
            <Form.Item label="Journey Date" name="journeyDate" rules={[{ required: true }]}>
              <Input type="date" size="large" />
            </Form.Item>
          </Col>

          <Col lg={8} xs={24}>
            <Form.Item label="Departure Time" name="departure" rules={[{ required: true }]}>
              <Input type="time" size="large" />
            </Form.Item>
          </Col>

          <Col lg={8} xs={24}>
            <Form.Item label="Arrival Time" name="arrival" rules={[{ required: true }]}>
              <Input type="time" size="large" />
            </Form.Item>
          </Col>

          <Col lg={12} xs={24}>
            <Form.Item label="Type" name="type" rules={[{ required: true }]}>
              <Select placeholder="Select type" size="large">
                <Select.Option value="AC">AC</Select.Option>
                <Select.Option value="Non-AC">Non-AC</Select.Option>
              </Select>
            </Form.Item>
          </Col>

          <Col lg={12} xs={24}>
            <Form.Item label="Price (€)" name="price" rules={[{ required: true }]}>
              <Input type="number" placeholder="Enter price in euros" size="large" />
            </Form.Item>
          </Col>

          <Col lg={12} xs={24}>
            <Form.Item label="Status" name="status" rules={[{ required: true }]}>
              <Select placeholder="Select status" size="large">
                <Select.Option value="Yet To Start">Yet To Start</Select.Option>
                <Select.Option value="Running">Running</Select.Option>
                <Select.Option value="Completed">Completed</Select.Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <div className="d-flex justify-content-end mt-3" style={{ gap: '12px' }}>
          <button 
            type="button"
            className="secondary-btn" 
            onClick={() => {
              setSelectedBus(null);
              setShowBusForm(false);
            }}
          >
            Cancel
          </button>
          <button className="primary-btn" type="submit">
            {type === "add" ? "Add Bus" : "Update Bus"}
          </button>
        </div>
      </Form>
    </Modal>
  );
}

export default BusForm;