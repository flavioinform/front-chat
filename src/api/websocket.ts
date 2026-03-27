import { Client } from '@stomp/stompjs';

const SOCKET_URL = 'http://localhost:8080/ws'; // Tu endpoint de Spring

export const createStompClient = (onMessageReceived: (msg: any) => void) => {
  const client = new Client({
    webSocketFactory: () => SOCKET_URL,
    reconnectDelay: 5000,
    onConnect: () => {
      console.log('Conectado al WebSocket');
      // Nos suscribimos al canal público que definiste en Java
      client.subscribe('/topic/public', (message) => {
        onMessageReceived(JSON.parse(message.body));
      });
    },
    onStompError: (frame) => {
      console.error('Error de STOMP:', frame.headers['message']);
    },
  });

  return client;
};