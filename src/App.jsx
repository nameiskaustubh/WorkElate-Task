import React, { useState } from "react";
import ChatList from "./screens/ChatList";
import ChatWindow from "./screens/ChatWindow";
import NewChat from "./screens/NewChat";

function App() {
  const [screen, setScreen] = useState("list");
  const [selectedChat, setSelectedChat] = useState(null);

  const handleChatSelect = (chat) => {
    setSelectedChat(chat);
    setScreen("chat");
  };

  return (
    <div className="h-screen w-screen bg-gray-100">
      {screen === "list" && (
        <ChatList
          onChatSelect={handleChatSelect}
          onNewChat={() => setScreen("new")}
        />
      )}

      {screen === "chat" && (
        <ChatWindow
          selectedChat={selectedChat}
          onBack={() => setScreen("list")}
        />
      )}

      {screen === "new" && <NewChat onBack={() => setScreen("list")} />}
    </div>
  );
}

export default App;
