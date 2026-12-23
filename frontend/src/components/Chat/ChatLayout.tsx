import { useEffect, useRef, useState } from "react";

import {
    Avatar,
    Button,
    Input,
    Spin,
    Typography,
} from "antd";

import {
    RobotOutlined,
    UserOutlined,
    SendOutlined,
} from "@ant-design/icons";

import ReactMarkdown from "react-markdown";

import { analyzeRequirement } from "../../services/api";

import "./ChatLayout.css";

const { Title, Text } = Typography;

const ChatLayout = ({
    messages, question, setQuestion, onMessagesChange
}) => {

    const [loading, setLoading] = useState(false);

    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages, loading]);

    const handleSend = async () => {
        if (!question.trim() || loading) return;

        const currentQuestion = question;

        const userMessage = {
            id: Date.now(),
            role: "user",
            content: currentQuestion,
        };

        const messagesWithUser = [...messages, userMessage];

        onMessagesChange(messagesWithUser);

        setQuestion("");
        setLoading(true);

        try {
            const response = await analyzeRequirement(currentQuestion);

            const aiMessage = {
                id: Date.now() + 1,
                role: "assistant",
                content: response?.result || "No response received.",
            };

            onMessagesChange([...messagesWithUser, aiMessage]);

        } catch (error) {

            const errorMessage = {
                id: Date.now() + 1,
                role: "assistant",
                content:
                    error?.response?.data?.error ||
                    "Something went wrong. Please try again.",
            };

            onMessagesChange([...messagesWithUser, errorMessage]);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="chat-layout">
            <div className="chat-body">

                {messages.length === 0 ? (
                    <div className="welcome-screen">
                        <Avatar
                            size={72}
                            icon={<RobotOutlined />}
                            className="welcome-avatar"
                        />

                        <Title level={2}>
                            Engineering Intelligence Assistant
                        </Title>

                        <Text type="secondary">
                            Ask anything about React, Vue, JavaScript,
                            Docker, Kubernetes, OAuth, Jenkins, AI,
                            Requirement Analysis and more.
                        </Text>
                    </div>
                ) : (
                    messages.map((message) => {
                        const isUser = message.role === "user";

                        return (
                            <div
                                key={message.id}
                                className={`message-row ${isUser ? "user-row" : "assistant-row"
                                    }`}
                            >
                                {!isUser && (
                                    <Avatar
                                        icon={<RobotOutlined />}
                                        className="assistant-avatar"
                                    />
                                )}

                                <div
                                    className={`message-bubble ${isUser
                                        ? "user-bubble"
                                        : "assistant-bubble"
                                        }`}
                                >
                                    {isUser ? (
                                        message.content
                                    ) : (
                                        <ReactMarkdown>
                                            {message.content}
                                        </ReactMarkdown>
                                    )}
                                </div>

                                {isUser && (
                                    <Avatar
                                        icon={<UserOutlined />}
                                        className="user-avatar"
                                    />
                                )}
                            </div>
                        );
                    })
                )}

                {loading && (
                    <div className="thinking">

                        <Avatar
                            icon={<RobotOutlined />}
                            className="assistant-avatar"
                        />

                        <div className="thinking-box">
                            <Spin size="small" />

                            <span>Thinking...</span>
                        </div>

                    </div>
                )}

                <div ref={bottomRef} />

            </div>

            <div className="chat-footer">
                <div className="chat-input-container">
                    <Input
                        className="input-text-area"
                        value={question}
                        placeholder="Ask anything..."
                        // variant="borderless"
                        onChange={(e) => setQuestion(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                    />

                    <Button
                        type="primary"
                        shape="circle"
                        icon={<SendOutlined />}
                        loading={loading}
                        disabled={!question.trim()}
                        onClick={handleSend}
                    />
                </div>
            </div>
        </div>
    );
};

export default ChatLayout;