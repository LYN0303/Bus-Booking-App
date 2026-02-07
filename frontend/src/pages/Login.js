import React from "react";
import { Form, Input, Button, message } from "antd";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
    const navigate = useNavigate();
    
    const onFinish = async (values) => {
        try {
            const response = await axios.post("/api/users/login", values);

            if (response.data.success) {
                message.success(response.data.message);
                localStorage.setItem("token", response.data.data);
                navigate("/");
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
                <h1 className="auth-title">Booking Bus - Login</h1>
                <Form layout="vertical" onFinish={onFinish} className="auth-form">
                    <Form.Item 
                        label="Email" 
                        name="email"
                        rules={[{ required: true, message: 'Please input your email!' }]}
                    >
                        <Input type="email" placeholder="Enter your email" />
                    </Form.Item>
                    
                    <Form.Item 
                        label="Password" 
                        name="password"
                        rules={[{ required: true, message: 'Please input your password!' }]}
                    >
                        <Input.Password placeholder="Enter your password" />
                    </Form.Item>

                    <div className="auth-actions">
                        <Link to="/register" className="auth-link">
                            Click Here To Register
                        </Link>
                        <Button type="primary" htmlType="submit" className="auth-button">
                            LOGIN
                        </Button>
                    </div>
                </Form>
            </div>
        </div>
    );
}

export default Login;