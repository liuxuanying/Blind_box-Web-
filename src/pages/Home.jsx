import React, { useEffect, useState } from "react";
import { Card, Input, Button, Row, Col } from "antd";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Home() {
    const [blindBoxes, setBlindBoxes] = useState([]);
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        api.get("/blindboxes", { params: { search } }).then(res => {
            setBlindBoxes(res.data);
        });
    }, [search]);

    return (
        <div style={{ maxWidth: 1200, margin: "30px auto" }}>
            {/* 登录/注册按钮区域 */}
            <Input.Search
                placeholder="搜索盲盒"
                onSearch={setSearch}
                style={{ width: 300, marginBottom: 30 }}
                allowClear
            />
            <Row gutter={[24, 24]}>
                {blindBoxes.map(box => (
                    <Col key={box._id} xs={24} sm={12} md={8} lg={6}>
                        <Card
                            hoverable
                            title={box.name}
                            cover={box.image && <img alt={box.name} src={box.image} style={{ height: 200, objectFit: "cover" }} />}
                            onClick={() => navigate(`/blindbox/${box._id}`)}
                            style={{ cursor: "pointer" }}
                        >
                            <p>{box.description}</p>
                            <p>价格：{box.price} 元</p>
                            <Button type="primary" onClick={e => {e.stopPropagation(); navigate(`/blindbox/${box._id}`);}}>
                                查看详情
                            </Button>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
}