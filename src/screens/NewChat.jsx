import React, { useState } from "react";
import { ArrowLeft, Sparkles } from "lucide-react";

export default function NewChat({ onBack }) {
  const [name, setName] = useState("");
  const [showIcebreaker, setShowIcebreaker] = useState(false);

  const startChat = () => {
    if (name.trim()) {
      setName("");
      onBack();
    }
  };

  return (
    <div className="h-screen bg-white flex flex-col">
     
      <div className="bg-blue-600 text-white p-4 flex items-center gap-3">
        <button onClick={onBack} className="hover:bg-blue-500 p-1 rounded">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-semibold">Start New Chat</h1>
      </div>

    
      <div className="flex-1 p-6 max-w-md mx-auto w-full">
        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-medium mb-2">
            Participant Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name or email..."
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
          />
        </div>

       
        <button
          onClick={() => setShowIcebreaker(!showIcebreaker)}
          className="flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-3 rounded-lg hover:bg-orange-200 w-full mb-6"
        >
          <Sparkles size={18} /> Generate Icebreaker
        </button>

        {showIcebreaker && (
  <div className="bg-orange-50 border-l-4 border-orange-400 p-4 rounded text-sm text-orange-700 mb-4">
    Hey, how are you? Let’s get started on this work 
  </div>
)}


        <button
          onClick={startChat}
          disabled={!name.trim()}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300"
        >
          Start Chat
        </button>
      </div>
    </div>
  );
}
