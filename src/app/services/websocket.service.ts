import { Client, IMessage, StompSubscription } from '@stomp/stompjs';
import { environment } from '../../environments/environment';

export class WebSocketService {
  private client: Client | null = null;

  connect(token: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const headers: Record<string, string> = { Authorization: `Bearer ${token}` };
      this.client = new Client({
        brokerURL: environment.websocketUrl,
        connectHeaders: headers,
        reconnectDelay: 5000,
        heartbeatIncoming: 0,
        heartbeatOutgoing: 15000,
      });
      this.client.onConnect = () => resolve();
      this.client.onStompError = (frame) => reject(new Error(frame.headers['message'] || 'STOMP error'));
      this.client.activate();
    });
  }

  subscribe(destination: string, listener: (message: IMessage) => void): StompSubscription {
    if (!this.client || !this.client.connected) throw new Error('WebSocket not connected');
    return this.client.subscribe(destination, listener);
  }

  publish(destination: string, body: string) {
    if (!this.client || !this.client.connected) throw new Error('WebSocket not connected');
    this.client.publish({ destination, body });
  }

  disconnect() {
    if (this.client) this.client.deactivate();
    this.client = null;
  }
}

