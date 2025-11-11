import Message from "./Message";

export default function MessageList({ messages, isTyping, onQuickAction }) {
  return (
    <div className="chat-messages">
      {messages.map((msg, idx) => (
        <Message key={idx} {...msg} onQuickAction={onQuickAction} />
      ))}

      {isTyping && (
        <div className="message bot">
          <div className="message-avatar">💙</div>
          <div className="message-content">
            <div className="typing-indicator">
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
