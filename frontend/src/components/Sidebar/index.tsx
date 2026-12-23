import { Button, Typography, Divider, Empty } from "antd";
import {
  PlusOutlined,
  MessageOutlined,
  RobotOutlined,
} from "@ant-design/icons";

import "./index.css";

const { Title, Text } = Typography;

const Sidebar = ({
  conversations = [],
  activeId,
  onNewChat,
  onSelectChat,
}) => {
  return (
    <div className="sidebar">
      <div className="sidebar__logo">
        <div className="sidebar__logoIcon">
          <RobotOutlined />
        </div>

        <div>
          <Title level={5} className="sidebar__title">
            Engineering AI
          </Title>

          <Text type="secondary">
            Intelligence Assistant
          </Text>
        </div>
      </div>

      <Button
        type="primary"
        icon={<PlusOutlined />}
        size="large"
        block
        className="sidebar__newChat"
        onClick={onNewChat}
      >
        New Chat
      </Button>

      <Divider />

      <Text className="sidebar__heading">
        Recent Chats
      </Text>

      <div className="sidebar__history">
        {conversations.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="No conversations yet"
          />
        ) : (
          conversations.map((chat) => (
            <div
              key={chat.id}
              className={`sidebar__item ${
                activeId === chat.id ? "active" : ""
              }`}
              onClick={() => onSelectChat(chat)}
            >
              <MessageOutlined />

              <span>{chat.title}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Sidebar;