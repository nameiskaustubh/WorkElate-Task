import React, { useState } from "react";
import { Plus, Search } from "lucide-react";

const chats = [
  { id: 1, name: "Yash", lastMessage: "Standup at 10?", time: "9:30 AM", unread: 1 },
  { id: 2, name: "Suchita", lastMessage: "Did you finish the PPT?", time: "11:00 AM", unread: 0 },
  { id: 3, name: "Suraj", lastMessage: "Client call today?", time: "12:15 PM", unread: 2 },
  { id: 4, name: "Tejas", lastMessage: "Deployment done.", time: "2:20 PM", unread: 0 },
  { id: 5, name: "Meenal", lastMessage: "Uploaded new designs.", time: "3:10 PM", unread: 3 },
  { id: 6, name: "Pravin", lastMessage: "Server issue fixed.", time: "4:00 PM", unread: 0 },
  { id: 7, name: "Ankita", lastMessage: "Shared budget file.", time: "5:15 PM", unread: 1 },
  { id: 8, name: "Omkar", lastMessage: "Support ticket closed.", time: "6:00 PM", unread: 0 },
  { id: 9, name: "Neha", lastMessage: "Fun Friday ideas?", time: "7:00 PM", unread: 4 },
  { id: 10, name: "Rohan", lastMessage: "Closed 3 deals today!", time: "8:00 PM", unread: 0 },
  { id: 11, name: "Priya", lastMessage: "Holiday list shared.", time: "9:15 AM", unread: 0 },
  { id: 12, name: "Rahul", lastMessage: "Logistics confirmed.", time: "10:00 AM", unread: 2 },
];


const avatarColors = ["bg-blue-500", "bg-green-500", "bg-pink-500", "bg-purple-500", "bg-orange-500"];

function ChatRow({ chat, onSelect }) {
  const handleClick = () => {
    onSelect(chat);
  };

  const avatarColor = avatarColors[chat.id % avatarColors.length];

  return (
    <div
      className={`p-3 mx-2 my-2 rounded-xl flex items-center gap-3 cursor-pointer transition ${
        chat.unread > 0 ? "bg-blue-50 shadow-sm" : "hover:bg-gray-50"
      }`}
      onClick={handleClick}
    >
    
      <div
        className={`w-12 h-12 flex items-center justify-center rounded-full text-white font-bold ${avatarColor}`}
      >
        {chat.name[0]}
      </div>

   
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <h3 className={`font-medium ${chat.unread > 0 ? "font-bold text-gray-900" : "text-gray-800"}`}>
            {chat.name}
          </h3>
          <span className="text-gray-400 text-xs">{chat.time}</span>
        </div>
        <div className="flex justify-between items-center">
          <p className={`text-sm truncate max-w-[200px] ${chat.unread > 0 ? "font-semibold" : "text-gray-600"}`}>
            {chat.lastMessage}
          </p>
          {chat.unread > 0 && (
            <span className="ml-2 bg-blue-600 text-white text-[10px] px-2 py-0.5 rounded-full">
              {chat.unread}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function ChatList({ onChatSelect, onNewChat }) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleNewChatClick = () => {
    onNewChat();
  };

  const filteredChats = chats.filter(
    (chat) =>
      chat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      chat.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-100">
     
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white p-4 flex justify-between items-center shadow">
        <h1 className="text-lg font-semibold">Hello Team</h1>
        <button
          onClick={handleNewChatClick}
          className="bg-blue-500 hover:bg-blue-400 p-2 rounded-full transition"
        >
          <Plus size={20} />
        </button>
      </div>

     
      <div className="bg-white px-3 py-2 flex items-center gap-2 border-b">
        <Search size={16} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search chats..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 outline-none text-sm bg-transparent"
        />
      </div>

      
      <div className="flex-1 overflow-y-auto">
        {filteredChats.length > 0 ? (
          filteredChats.map((chat) => (
            <ChatRow key={chat.id} chat={chat} onSelect={onChatSelect} />
          ))
        ) : (
          <p className="text-center text-gray-500 mt-6">No chats found</p>
        )}
      </div>
    </div>
  );
}

export default ChatList;
