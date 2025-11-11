import React, { useState, useEffect } from "react";
import ChatHeader from "./ChatHeader";
import CrisisBanner from "./CrisisBanner";
import SupportCard from "./SupportCard";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";

const crisisKeywords = [
  "suicide",
  "kill myself",
  "end it all",
  "want to die",
  "hurt myself",
];

export default function ChatContainer() {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: `Hello, and welcome. I'm here to listen and support you. Whatever you're going through, you don't have to face it alone. How are you feeling today?`,
      quickActions: [
        { label: "I need help now", type: "urgent" },
        { label: "Feeling overwhelmed" },
        { label: "Depression struggles" },
        { label: "Anxiety support" },
        { label: "Coping strategies" },
      ],
    },
  ]);

  const [isTyping, setIsTyping] = useState(false);

  const addMessage = (text, sender) => {
    setMessages((prev) => [...prev, { sender, text }]);
  };

  const handleSend = (text) => {
    if (!text.trim()) return;
    addMessage(text, "user");

    setIsTyping(true);

    const isCrisis = crisisKeywords.some((k) =>
      text.toLowerCase().includes(k)
    );

    setTimeout(() => {
      setIsTyping(false);
      if (isCrisis) {
        addMessage(
          `I'm really concerned about you, and I want you to know that your life matters. Please reach out to a crisis counselor immediately - they're trained to help and available 24/7:\n\n🆘 National Suicide Prevention Lifeline: 9152987821\n\nYou don't have to go through this alone. These counselors care and want to help you through this moment. Will you reach out to them right now?`,
          "bot"
        );
      } else {
        addMessage(
          `Thank you for sharing that with me. I hear you, and what you're feeling is valid. While I'm here to listen and provide support, connecting with a mental health professional can provide the personalized care you deserve. Would you like me to share some coping strategies or resources that might help?`,
          "bot"
        );
      }
    }, 2000);
  };

  const handleQuickAction = (label) => handleSend(label);

  return (
    <div className="chat-container">
      <ChatHeader />
      <CrisisBanner onClick={() => handleSend("I need crisis resources")} />
      <SupportCard />
      <MessageList
        messages={messages}
        isTyping={isTyping}
        onQuickAction={handleQuickAction}
      />
      <ChatInput onSend={handleSend} />
    </div>
  );
}
