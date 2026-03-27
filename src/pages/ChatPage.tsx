import React, { useEffect, useState, useRef } from 'react';
import { createStompClient } from '../api/websocket';
import { useAuth } from '../context/AuthContext';

export const ChatPage = () => {
  // Corregimos: Usamos 'username' directamente si viene de tu AuthContext
  const { username } = useAuth(); 
  const [messages, setMessages] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [stompClient, setStompClient] = useState<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Iniciamos el cliente
    const client = createStompClient((newMessage) => {
      setMessages((prev) => [...prev, newMessage]);
    });

    client.onConnect = () => {
      console.log("Conectado al servidor de chat");
      // 2. Al conectar, enviamos el evento JOIN con tu 'username'
      client.publish({
        destination: '/app/addUser',
        body: JSON.stringify({
          sender: username || 'WebUser', // Usamos la variable del context
          type: 'JOIN'
        }),
      });
    };

    client.activate();
    setStompClient(client);

    return () => {
      if (client) client.deactivate();
    };
    // Dependencia corregida a 'username'
  }, [username]); 

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    // Validamos que el cliente esté conectado y haya texto
    if (stompClient && stompClient.connected && inputValue.trim()) {
      stompClient.publish({
        destination: '/app/sendMessage',
        body: JSON.stringify({
          sender: username || 'WebUser',
          content: inputValue,
          type: 'CHAT'
        }),
      });
      setInputValue('');
    }
  };

  return (
    <div className="chat-container" style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial' }}>
      <h2 style={{ color: 'orange' }}>Chat en Vivo: {username}</h2>
      
      <div className="messages-log" style={{ height: '400px', overflowY: 'auto', border: '1px solid #ddd', borderRadius: '10px', marginBottom: '10px', padding: '15px', backgroundColor: '#f9f9f9' }}>
        {messages.map((msg, index) => (
          <div key={index} style={{ marginBottom: '12px', textAlign: msg.type === 'JOIN' || msg.type === 'LEAVE' ? 'center' : 'left' }}>
            {msg.type === 'JOIN' || msg.type === 'LEAVE' ? (
              <span style={{ color: '#888', fontSize: '0.85em', fontStyle: 'italic' }}>
                {msg.sender} {msg.type === 'JOIN' ? 'se unió' : 'salió'} del chat
              </span>
            ) : (
              <div style={{ 
                display: 'inline-block', 
                padding: '8px 12px', 
                borderRadius: '15px', 
                backgroundColor: msg.sender === username ? '#fff3e0' : '#e3f2fd',
                border: msg.sender === username ? '1px solid orange' : '1px solid #2196f3'
              }}>
                <strong style={{ color: msg.sender === username ? 'orange' : '#2196f3', display: 'block', fontSize: '0.8em' }}>
                  {msg.sender}
                </strong>
                <span>{msg.content}</span>
              </div>
            )}
          </div>
        ))}
        <div ref={scrollRef} />
      </div>

      <form onSubmit={handleSend} style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Escribe un mensaje..."
          style={{ flex: 1, padding: '12px', borderRadius: '25px', border: '1px solid #ddd', outline: 'none' }}
        />
        <button type="submit" style={{ padding: '10px 25px', borderRadius: '25px', backgroundColor: 'orange', color: 'white', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>
          Enviar
        </button>
      </form>
    </div>
  );
};