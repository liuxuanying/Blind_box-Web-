import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Button, message, List, Image, Modal, Form, Input } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import api from "../api";

export default function BlindBoxDetail() {
    const { id } = useParams();
    const [box, setBox] = useState(null);
    const [drawResult, setDrawResult] = useState(null);
    const [shows, setShows] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);

    // 获取盲盒详情
    useEffect(() => {
        api.get(`/blindboxes/${id}`).then(res => setBox(res.data));
        loadShows();
    }, [id]);

    const loadShows = () => {
        api.get(`/shows?blindBoxId=${id}`).then(res => setShows(res.data));
    };

    // 抽盒
    const handleDraw = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await api.post(`/blindboxes/${id}/draw`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setDrawResult(res.data.item);
            message.success("抽盒成功！");
        } catch (err) {
            message.error("请先登录或抽盒失败");
        }
    };

    // 发布玩家秀
    const handlePublishShow = async (values) => {
        setLoading(true);
        try {
            const token = localStorage.getItem("token");
            await api.post("/shows", {
                blindBoxId: id,
                content: values.content
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            message.success("发布成功！");
            setShowModal(false);
            loadShows(); // 重新加载玩家秀
        } catch (err) {
            message.error("发布失败：" + (err.response?.data || err.message));
        }
        setLoading(false);
    };

    if (!box) return <div>加载中...</div>;

    return (
        <div style={{ maxWidth: 800, margin: "30px auto" }}>
            <Card
                title={box.name}
                cover={box.image && <img alt={box.name} src={box.image} />}
            >
                <p>{box.description}</p>
                <p>价格：{box.price} 元</p>
                <Button type="primary" onClick={handleDraw}>抽一个盲盒</Button>
                {drawResult && (
                    <div style={{ marginTop: 20, padding: 16, border: '1px solid #d9d9d9', borderRadius: 8 }}>
                        <h3>🎉 抽盒结果</h3>
                        <div style={{ fontSize: 18, marginBottom: 8 }}>
                            <b>你抽到的是：</b> {drawResult.name}
                        </div>
                        {drawResult.rarity && (
                            <div style={{
                                display: 'inline-block',
                                padding: '4px 8px',
                                borderRadius: 4,
                                fontSize: 12,
                                fontWeight: 'bold',
                                color: '#fff',
                                backgroundColor:
                                    drawResult.rarity === 'SSR' ? '#FFD700' :
                                        drawResult.rarity === 'SR' ? '#C0C0C0' :
                                            drawResult.rarity === 'R' ? '#CD7F32' : '#666'
                            }}>
                                {drawResult.rarity}
                            </div>
                        )}
                    </div>
                )}
            </Card>

            <Card
                title="玩家秀"
                extra={
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={() => setShowModal(true)}
                    >
                        发布玩家秀
                    </Button>
                }
                style={{ marginTop: 24 }}
            >
                <List
                    dataSource={shows}
                    renderItem={item => (
                        <List.Item>
                            <List.Item.Meta
                                title={`玩家 ${item.userId?.username || item.userId}`}
                                description={item.content}
                            />
                            {item.images && item.images.length > 0 && (
                                <Image.PreviewGroup>
                                    {item.images.map((img, idx) => (
                                        <Image key={idx} width={80} src={img} />
                                    ))}
                                </Image.PreviewGroup>
                            )}
                        </List.Item>
                    )}
                />
            </Card>

            <Modal
                title="发布玩家秀"
                open={showModal}
                onCancel={() => setShowModal(false)}
                footer={null}
            >
                <Form onFinish={handlePublishShow} layout="vertical">
                    <Form.Item
                        name="content"
                        label="分享你的抽盒体验"
                        rules={[{ required: true, message: "请输入内容" }]}
                    >
                        <Input.TextArea rows={4} placeholder="说说你抽到了什么，有什么感受..." />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={loading}>
                            发布
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}