import React, { useRef } from "react";
import "./NovaOverlayBottomBar.css";

const quickActions = [
  {
    label: "Bloomberg Report",
    query: "Bloomberg report about Orion Financial?"
  },
  {
    label: "Core threat analysis",
    query: "What is the core threat from Orion Financial?"
  },
  {
    label: "Financial impact",
    query: "What is the financial impact of acquiring Orion?"
  },
  {
    label: "Risk summary",
    query: "What are the top risks of this acquisition?"
  },
  {
    label: "Delay scenario",
    query: "What happens if we delay by 6 months?"
  },
  {
    label: "Recommendation",
    query: "What is the recommended decision?"
  }
];

export default function NovaOverlayBottomBar({
  askNova,
  isSpeaking,
  disabled
}) {
  const inputRef = useRef();

  // Handle Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !disabled) {
      handleAsk();
    }
  };

  // Handle ASK button
  const handleAsk = () => {
    if (!disabled && inputRef.current && inputRef.current.value.trim()) {
      askNova(inputRef.current.value.trim());
      inputRef.current.value = "";
    }
  };

  // Handle chip click
  const handleChip = (query) => {
    if (!disabled) {
      askNova(query);
    }
  };

  return (
    <div className="nova-bottom-bar">
      {/* Row 1: Quick action chips */}
      <div className="nova-bottom-bar__chips">
        {quickActions.map((chip) => (
          <button
            key={chip.label}
            className="nova-chip"
            type="button"
            tabIndex={disabled ? -1 : 0}
            disabled={disabled}
            onClick={() => handleChip(chip.query)}
          >
            {chip.label}
          </button>
        ))}
      </div>
      {/* Row 2: Input, mic, ask */}
      <div className="nova-bottom-bar__input-row">
        <input
          ref={inputRef}
          className="nova-bottom-bar__input"
          type="text"
          placeholder="Ask NOVA..."
          onKeyDown={handleKeyDown}
          disabled={disabled}
          aria-label="Ask NOVA"
        />
        <button
          className="nova-bottom-bar__mic"
          type="button"
          aria-label="Voice input"
          tabIndex={disabled ? -1 : 0}
          disabled={disabled}
        >
          <span className="nova-bottom-bar__mic-ring" />
          <span className="nova-bottom-bar__mic-icon">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="6" y="3" width="6" height="10" rx="3" fill="currentColor" />
              <rect x="4" y="13" width="10" height="2" rx="1" fill="currentColor" />
              <rect x="8" y="15" width="2" height="2" rx="1" fill="currentColor" />
            </svg>
          </span>
        </button>
        <button
          className="nova-bottom-bar__ask"
          type="button"
          tabIndex={disabled ? -1 : 0}
          disabled={disabled}
          onClick={handleAsk}
        >
          ASK
        </button>
      </div>
    </div>
  );
}
