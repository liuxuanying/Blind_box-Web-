import React, { useState } from "react";
import { Form, Input, Button, message } from "antd";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const onFinish = async (values) => {
        setLoading(true);
        try {
            const res = await api.post("/login", values);
            localStorage.setItem("token", res.data.token);
            message.success("登录成功！");
            navigate("/"); // 登录后跳转首页
        } catch (err) {
            message.error("用户名或密码错误");
        }
        setLoading(false);
    };

    return (
        <div style={{ maxWidth: 400, margin: "60px auto" }}>
            <h2>登录</h2>
            <Form onFinish={onFinish}>
                <Form.Item name="username" rules={[{ required: true, message: "请输入用户名" }]}>
                    <Input placeholder="用户名" />
                </Form.Item>
                <Form.Item name="password" rules={[{ required: true, message: "请输入密码" }]}>
                    <Input.Password placeholder="密码" />
                </Form.Item>
                <Form.Item>
                    <Button type="primary" htmlType="submit" loading={loading} block>
                        登录
                    </Button>
                </Form.Item>
                <Form.Item>
                    没有账号？<a href="/register">去注册</a>
                </Form.Item>
            </Form>
        </div>
    );
}