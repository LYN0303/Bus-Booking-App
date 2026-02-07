import React from "react";
import { Form, Input, Button, message } from "antd";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
    const navigate = useNavigate();

    const onFinish = async (values) => {
        try {
            const response = await axios.post("/api/users/register", values);

            if (response.data.success) {
                message.success(response.data.message);
                navigate("/login");
            } else {
                message.error(response.data.message);
            }
        } catch (error) {
            message.error(error.message);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1 className="auth-title">SheyBus - Register</h1>
                <Form layout="vertical" onFinish={onFinish} className="auth-form">
                    <Form.Item 
                        label="Name" 
                        name="name"
                        rules={[{ required: true, message: 'Please input your name!' }]}
                    >
                        <Input type="text" placeholder="Enter your name" />
                    </Form.Item>

                    <Form.Item 
                        label="Email" 
                        name="email"
                        rules={[
                            { required: true, message: 'Please input your email!' },
                            { type: 'email', message: 'Please enter a valid email!' }
                        ]}
                    >
                        <Input type="email" placeholder="Enter your email" />
                    </Form.Item>
                    
                    <Form.Item 
                        label="Password" 
                        name="password"
                        rules={[
                            { required: true, message: 'Please input your password!' },
                            { min: 6, message: 'Password must be at least 6 characters!' }
                        ]}
                    >
                        <Input.Password placeholder="Enter your password" />
                    </Form.Item>

                    <div className="auth-actions">
                        <Link to="/login" className="auth-link">
                            Click Here To Login
                        </Link>
                        <Button type="primary" htmlType="submit" className="auth-button">
                            REGISTER
                        </Button>
                    </div>
                </Form>
            </div>
        </div>
    );
}

export default Register;