// api/websocket.ts
import { Client } from '@stomp/stompjs';

export const createStompClient = (onMessageReceived: (msg: any) => void) => {
  const client = new Client({
    // IMPORTANTE: Protocolo 'ws' y puerto de tu backend
    brokerURL: 'ws://localhost:8080/ws', 
    
    // Configuración de reconexión automática
    reconnectDelay: 5000,
    heartbeatIncoming: 4000,
    heartbeatOutgoing: 4000,
  });

  // Suscripción automática al conectar
  client.onConnect = (frame) => {
    client.subscribe('/topic/mensajes', (payload) => {
      if (payload.body) {
        onMessageReceived(JSON.parse(payload.body));
      }
    });
  };

  return client;
};