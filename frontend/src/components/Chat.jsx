import { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import './Chat.css';

const SOCKET_URL = 'http://localhost:5000';

function Chat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [username, setUsername] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState(0);
  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Initialize username
    const storedUsername = localStorage.getItem('chat_username') || `User${Math.floor(Math.random() * 1000)}`;
    setUsername(storedUsername);

    // Connect to socket
    socketRef.current = io(SOCKET_URL);

    socketRef.current.on('connect', () => {
      console.log('Connected to WebSocket server');
      setIsConnected(true);
      socketRef.current.emit('join', storedUsername);
    });

    socketRef.current.on('message', (message) => {
      setMessages(prev => [...prev, message]);
    });

    socketRef.current.on('onlineUsers', (count) => {
      setOnlineUsers(count);
    });

    socketRef.current.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
      setIsConnected(false);
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (inputMessage.trim() && socketRef.current) {
      const message = {
        text: inputMessage,
        username: username,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      socketRef.current.emit('message', message);
      setInputMessage('');
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleUsernameChange = (newUsername) => {
    if (newUsername.trim()) {
      localStorage.setItem('chat_username', newUsername.trim());
      setUsername(newUsername.trim());
      if (socketRef.current) {
        socketRef.current.emit('join', newUsername.trim());
      }
    }
  };

  return (
    <>
      {!isOpen && (
        <button className="chat-toggle" onClick={toggleChat}>
          💬
        </button>
      )}

      {isOpen && (
        <div className="chat-container">
          <div className="chat-header">
            <div>
              <h3>Live Chat</h3>
              <span className="online-users">
                {isConnected ? `🟢 ${onlineUsers} online` : '🔴 Disconnected'}
              </span>
            </div>
            <button className="close-btn" onClick={toggleChat}>×</button>
          </div>

          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`message ${msg.username === username ? 'own' : 'other'}`}
              >
                <div>{msg.text}</div>
                <span className="message-info">
                  {msg.username} • {msg.timestamp}
                </span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-input" onSubmit={sendMessage}>
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type your message..."
              disabled={!isConnected}
            />
            <button type="submit" disabled={!isConnected || !inputMessage.trim()}>
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}

export default Chat;