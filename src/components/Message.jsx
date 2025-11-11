export default function Message({ sender, text, quickActions, onQuickAction }) {
  return (
    <div className={`message ${sender}`}>
      <div className="message-avatar">{sender === "bot" ? "💙" : "😊"}</div>
      <div className="message-content">
        {text.split("\n").map((line, i) => (
          <p key={i}>{line}</p>
        ))}

        {quickActions && (
          <div className="quick-actions">
            {quickActions.map((btn, i) => (
              <button
                key={i}
                className={`quick-action-btn ${btn.type || ""}`}
                onClick={() => onQuickAction(btn.label)}
              >
                {btn.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
