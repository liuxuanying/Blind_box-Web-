// src/components/NavBar.jsx
import React from "react";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";

export default function NavBar() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    return (
        <div style={{
            padding: 16,
            borderBottom: "1px solid #eee",
            marginBottom: 24,
            display: "flex",
            justifyContent: "flex-end"
        }}>
            {token ? (
                <Button type="link" onClick={() => {
                    localStorage.removeItem("token");
                    navigate("/login");
                }}>退出登录</Button>
            ) : (
                <>
                    <Button type="link" onClick={() => navigate("/login")}>登录</Button>
                    <Button type="link" onClick={() => navigate("/register")}>注册</Button>
                </>
            )}
        </div>
    );
}