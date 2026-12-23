import { Layout } from "antd";

import Sidebar from "./components/Sidebar/index";
import ChatLayout from "./components/Chat/ChatLayout";
import { useState } from "react";

const { Sider, Content } = Layout;
const initialConversation = {
  id: Date.now(),
  title: "New Chat",
  messages: [],
};

const App = () => {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [conversations, setConversations] = useState([
    initialConversation,
  ]);

  const [activeId, setActiveId] = useState(
    initialConversation.id
  );

  const title =
    question.length > 40
      ? question.substring(0, 40) + "..."
      : question;

  const handleNewChat = () => {
    const id = Date.now();

    const newConversation = {
      id,
      title: "New Chat",
      messages: [],
    };

    setConversations((prev) => [
      newConversation,
      ...prev,
    ]);

    setActiveId(id);
    setMessages([]);
    setQuestion("");
  };

  const handleSelectChat = (chat) => {
    setActiveId(chat.id);
    setMessages(chat.messages || []);
  };

  return (
    <Layout
      style={{
        height: "80vh",
      }}
    >
      <Sider
        width={280}
        theme="light"
        style={{
          background: "#fff",
          borderRight: "1px solid #f0f0f0",
        }}
      >
        <Sidebar
          conversations={conversations}
          activeId={activeId}
          onNewChat={handleNewChat}
          onSelectChat={handleSelectChat}
        />
      </Sider>

      <Content
        style={{
          background: "#F5F7FB",
        }}
      >
        <ChatLayout
          setQuestion={setQuestion}
          messages={messages}
          question={question}
          onMessagesChange={(updatedMessages) => {
            setMessages(updatedMessages);

            setConversations((prev) =>
              prev.map((chat) =>
                chat.id === activeId
                  ? {
                    ...chat,
                    title:
                      chat.title === "New Chat"
                        ? title
                        : chat.title,
                    messages: updatedMessages,
                  }
                  : chat
              )
            );
          }} />
      </Content>
    </Layout>
  );
}

export default App;