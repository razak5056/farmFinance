import React, { useState, useRef, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import './Chatbot.css';

const Chatbot = () => {
  const location = useLocation();
  const email = location.state?.email;
  const API_KEY = "AIzaSyALN9fpdAlCnr2Gdy4p21nBaeL9LMz_8dI"; // replace with your actual key
  const [messages, setMessages] = useState([
    {
      text: "🌾 Hello! I'm your Agricultural Finance Assistant. How can I help you today? I can assist with loan applications, subsidies, farming tips, and more!",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const appendMessage = (text, isUser = false) => {
    setMessages((prev) => [...prev, { 
      text, 
      isUser, 
      timestamp: new Date()
    }]);
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const sendMessageToGoogleAI = async (message) => {
    appendMessage(message, true);
    setIsTyping(true);

    const enhancedPrompt = `You are an Agricultural Finance Assistant helping farmers with loans, subsidies, and farming advice. 
    Please provide helpful, accurate information about agricultural finance, farming practices, and government schemes. 
    Keep responses concise but informative. User question: ${message}`;

    const requestBody = {
      contents: [
        {
          parts: [{ text: enhancedPrompt }],
        },
      ],
    };

    try {
      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-goog-api-key": API_KEY,
          },
          body: JSON.stringify(requestBody),
        }
      );

      const data = await response.json();

      if (data.candidates && data.candidates.length > 0) {
        const botReply = data.candidates[0].content.parts[0].text;
        setTimeout(() => {
          setIsTyping(false);
          appendMessage(botReply);
        }, 1000);
      } else {
        setIsTyping(false);
        appendMessage("Sorry, I didn't get a response. Please try asking again.");
      }
    } catch (error) {
      setIsTyping(false);
      appendMessage("I'm having trouble connecting right now. Please try again in a moment.");
      console.error(error);
    }
  };

  const handleSend = () => {
    if (input.trim()) {
      sendMessageToGoogleAI(input.trim());
      setInput("");
    }
  };

  const quickQuestions = [
    "How do I apply for an agricultural loan?",
    "What subsidies are available for farmers?",
    "Tell me about crop insurance",
    "Best practices for organic farming",
    "How to improve soil health?"
  ];

  const handleQuickQuestion = (question) => {
    sendMessageToGoogleAI(question);
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chatbot-page">
      {/* Animated Background */}
      <div className="bg-animation">
        <div className="leaf leaf1">🍃</div>
        <div className="leaf leaf2">🌿</div>
        <div className="leaf leaf3">🍀</div>
        <div className="leaf leaf4">🌱</div>
        <div className="leaf leaf5">🍃</div>
        <div className="leaf leaf6">🌿</div>
      </div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand">
            <span className="nav-icon">🌾</span>
            <h4>AI Assistant</h4>
          </div>
          <div className="nav-links">
            <Link to="/farmer_dashboard" state={{ email }} className="nav-link">
              <span className="link-icon">🏠</span>
              Dashboard
            </Link>
            <Link to="/apply_loan" state={{ email }} className="nav-link">
              <span className="link-icon">💰</span>
              Apply Loan
            </Link>
            <Link to="/repay_loan" state={{ email }} className="nav-link">
              <span className="link-icon">💳</span>
              Repay Loan
            </Link>
            <Link to="/track_requests" state={{ email }} className="nav-link">
              <span className="link-icon">📊</span>
              Track Requests
            </Link>
            <Link to="/" className="nav-link logout">
              <span className="link-icon">🚪</span>
              Logout
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Page Header */}
          <div className="page-header">
            <div className="header-content">
              <h1 className="page-title">
                <span className="title-icon">🤖</span>
                Agricultural AI Assistant
              </h1>
              <p className="page-subtitle">
                Get instant help with farming, loans, and subsidies
              </p>
              <div className="user-info">
                <span className="user-label">Logged in as:</span>
                <span className="user-email">{email}</span>
              </div>
            </div>
          </div>

          {/* Chatbot Container */}
          <div className="chatbot-container">
            {/* Chat Header */}
            <div className="chatbot-header">
              <div className="chat-header-content">
                <div className="bot-avatar">🌾</div>
                <div className="bot-info">
                  <h3>Agri Assistant</h3>
                  <span className="status-indicator">
                    <span className="status-dot"></span>
                    Online
                  </span>
                </div>
              </div>
              <div className="chat-actions">
                <button 
                  className="action-btn"
                  onClick={() => setMessages([{
                    text: "🌾 Hello! I'm your Agricultural Finance Assistant. How can I help you today?",
                    isUser: false,
                    timestamp: new Date()
                  }])}
                >
                  🔄 Clear Chat
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="chatbot-messages">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`message-container ${msg.isUser ? "user-container" : "bot-container"}`}
                >
                  {!msg.isUser && (
                    <div className="message-avatar bot-avatar-small">🌾</div>
                  )}
                  <div className={`message ${msg.isUser ? "user-message" : "bot-message"}`}>
                    <div className="message-content">
                      {msg.text}
                    </div>
                    <div className="message-time">
                      {formatTime(msg.timestamp)}
                    </div>
                  </div>
                  {msg.isUser && (
                    <div className="message-avatar user-avatar-small">👤</div>
                  )}
                </div>
              ))}
              
              {isTyping && (
                <div className="message-container bot-container">
                  <div className="message-avatar bot-avatar-small">🌾</div>
                  <div className="message bot-message typing-message">
                    <div className="typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            {messages.length === 1 && (
              <div className="quick-questions">
                <h4>Quick Questions:</h4>
                <div className="questions-grid">
                  {quickQuestions.map((question, idx) => (
                    <button
                      key={idx}
                      className="quick-question-btn"
                      onClick={() => handleQuickQuestion(question)}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="chatbot-input-container">
              <div className="input-wrapper">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                  placeholder="Ask me about loans, subsidies, farming tips..."
                  className="chat-input"
                  disabled={isTyping}
                />
                <button 
                  onClick={handleSend}
                  className="send-button"
                  disabled={!input.trim() || isTyping}
                >
                  <span className="send-icon">📤</span>
                </button>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="features-info">
            <h3>What I can help you with:</h3>
            <div className="features-grid">
              <div className="feature-item">
                <span className="feature-icon">💰</span>
                <span>Loan Applications & Requirements</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🎯</span>
                <span>Government Subsidies & Schemes</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🌱</span>
                <span>Farming Tips & Best Practices</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">📊</span>
                <span>Market Prices & Trends</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🛡️</span>
                <span>Crop Insurance Information</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🔬</span>
                <span>Soil Health & Crop Care</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Agricultural Finance Platform. AI-powered farming assistance. 🌱</p>
        </div>
      </footer>
    </div>
  );
};

export default Chatbot;