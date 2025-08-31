import React, { useState } from "react";
import { Form, Input, Button, message } from "antd";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const onFinish = async (values) => {
        setLoading(true);
        try {
            await api.post("/register", values);
            message.success("注册成功，请登录！");
            navigate("/login");
        } catch (err) {
            message.error("注册失败，用户名可能已存在");
        }
        setLoading(false);
    };

    return (
        <div style={{ maxWidth: 400, margin: "60px auto" }}>
            <h2>注册</h2>
            <Form onFinish={onFinish}>
                <Form.Item name="username" rules={[{ required: true, message: "请输入用户名" }]}>
                    <Input placeholder="用户名" />
                </Form.Item>
                <Form.Item name="password" rules={[{ required: true, message: "请输入密码" }]}>
                    <Input.Password placeholder="密码" />
                </Form.Item>
                <Form.Item name="email" rules={[{ required: true, message: "请输入邮箱" }]}>
                    <Input placeholder="邮箱" />
                </Form.Item>
                <Form.Item>
                    <Button type="primary" htmlType="submit" loading={loading} block>
                        注册
                    </Button>
                </Form.Item>
                <Form.Item>
                    已有账号？<a href="/login">去登录</a>
                </Form.Item>
            </Form>
        </div>
    );
}