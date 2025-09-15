import React, { useState } from "react";
import { ArrowLeft, Send, Sparkles, MessageSquare } from "lucide-react";


const conversations = {
  1: [
    { id: 1, sender: "Yash", message: "Standup at 10?", time: "9:30 AM", isMe: false },
    { id: 2, sender: "You", message: "Yes, I will join.", time: "9:32 AM", isMe: true },
  ],
  2: [
    { id: 1, sender: "Suchita", message: "Did you finish the PPT?", time: "11:00 AM", isMe: false },
    { id: 2, sender: "You", message: "Almost done, give me 5 mins.", time: "11:05 AM", isMe: true },
  ],
  3: [
    { id: 1, sender: "Suraj", message: "Who will join client call?", time: "12:15 PM", isMe: false },
    { id: 2, sender: "You", message: "I will join.", time: "12:17 PM", isMe: true },
  ],
  4: [
    { id: 1, sender: "Tejas", message: "Deployment went fine?", time: "2:20 PM", isMe: false },
    { id: 2, sender: "You", message: "Yes, all good now.", time: "2:25 PM", isMe: true },
  ],
  5: [
    { id: 1, sender: "Meenal", message: "I uploaded the new design.", time: "3:10 PM", isMe: false },
    { id: 2, sender: "You", message: "Great, I will check.", time: "3:12 PM", isMe: true },
  ],
  6: [
    { id: 1, sender: "Pravin", message: "Server restarted.", time: "4:00 PM", isMe: false },
    { id: 2, sender: "You", message: "Okay, thanks.", time: "4:02 PM", isMe: true },
  ],
  7: [
    { id: 1, sender: "Ankita", message: "Budget file shared.", time: "5:15 PM", isMe: false },
    { id: 2, sender: "You", message: "Got it, checking now.", time: "5:17 PM", isMe: true },
  ],
  8: [
    { id: 1, sender: "Omkar", message: "Support ticket closed.", time: "6:00 PM", isMe: false },
    { id: 2, sender: "You", message: "Nice, good work.", time: "6:02 PM", isMe: true },
  ],
  9: [
    { id: 1, sender: "Neha", message: "Any idea for Fun Friday?", time: "7:00 PM", isMe: false },
    { id: 2, sender: "You", message: "No Antakshari please 😅", time: "7:05 PM", isMe: true },
  ],
  10: [
    { id: 1, sender: "Rohan", message: "Closed 3 deals today!", time: "8:00 PM", isMe: false },
    { id: 2, sender: "You", message: "Wow, congrats!", time: "8:02 PM", isMe: true },
  ],
  11: [
    { id: 1, sender: "Priya", message: "Holiday list confirmed.", time: "9:15 AM", isMe: false },
    { id: 2, sender: "You", message: "Okay, noted.", time: "9:20 AM", isMe: true },
  ],
  12: [
    { id: 1, sender: "Rahul", message: "Logistics for Pune confirmed.", time: "10:00 AM", isMe: false },
    { id: 2, sender: "You", message: "Good, thanks.", time: "10:05 AM", isMe: true },
  ],
};


export default function ChatWindow({ selectedChat, onBack }) {
  const [newMessage, setNewMessage] = useState("");
  const [showSummary, setShowSummary] = useState(false);
  const [showReply, setShowReply] = useState(false);

  const messages = conversations[selectedChat?.id] || [];

  const sendMessage = () => {
    if (newMessage.trim()) {
     
      messages.push({
        id: messages.length + 1,
        sender: "You",
        message: newMessage,
        time: "Now",
        isMe: true,
      });
      setNewMessage("");
    }
  };

  return (
    <div className="h-screen bg-white flex flex-col">
    
      <div className="bg-blue-600 text-white p-4 flex items-center gap-3">
        <button onClick={onBack} className="hover:bg-blue-500 p-1 rounded">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-semibold">{selectedChat?.name || "Chat"}</h1>
      </div>

     
      <div className="bg-gray-50 p-3 border-b flex gap-2">
        <button
          onClick={() => setShowSummary(!showSummary)}
          className="flex items-center gap-2 bg-purple-100 text-purple-700 px-3 py-2 rounded-lg text-sm hover:bg-purple-200"
        >
          <Sparkles size={16} /> Summarize
        </button>
        <button
          onClick={() => setShowReply(!showReply)}
          className="flex items-center gap-2 bg-green-100 text-green-700 px-3 py-2 rounded-lg text-sm hover:bg-green-200"
        >
          <MessageSquare size={16} /> Smart Reply
        </button>
      </div>

     
      {showSummary && (
        <div className="bg-purple-50 border-l-4 border-purple-400 p-4 mx-4 mt-3 rounded text-sm text-purple-700">
          Conversation summary: key updates shared, progress confirmed, next steps discussed.
        </div>
      )}
      {showReply && (
        <div className="bg-green-50 border-l-4 border-green-400 p-4 mx-4 mt-3 rounded text-sm space-y-2">
          <button className="block w-full text-left bg-white border p-2 rounded hover:bg-green-100">
            "Thanks everyone, I’ll follow up shortly."
          </button>
          <button className="block w-full text-left bg-white border p-2 rounded hover:bg-green-100">
            "Great! Looking forward to the next steps."
          </button>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-4">
        {messages.map((m) => (
          <div key={m.id} className={`mb-4 flex ${m.isMe ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-xs px-4 py-2 rounded-lg ${
                m.isMe ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-800"
              }`}
            >
              {!m.isMe && <p className="text-xs font-medium text-gray-600">{m.sender}</p>}
              <p className="text-sm">{m.message}</p>
              <p className={`text-xs mt-1 ${m.isMe ? "text-blue-100" : "text-gray-500"}`}>{m.time}</p>
            </div>
          </div>
        ))}
      </div>

   
      <div className="p-4 border-t bg-gray-50 flex gap-2">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
