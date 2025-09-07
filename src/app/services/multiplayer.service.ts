import { WebSocketService } from './websocket.service';

export class MultiplayerService {
  private ws = new WebSocketService();
  async connectWaiting(): Promise<void> {
    const token = localStorage.getItem('token') || '';
    await this.ws.connect(token);
  }
  subscribeWaiting(handler: (payload: any) => void) {
    return this.ws.subscribe('/topic/waiting', msg => handler(JSON.parse(msg.body)));
  }
  sendConnectRandom(username: string) {
    this.ws.publish('/app/connect/random', JSON.stringify({ username }));
  }
  sendCreate(username: string) {
    this.ws.publish('/app/connect', JSON.stringify({ username }));
  }
  sendDestroy(gameId: number) {
    this.ws.publish('/app/game/destroy', JSON.stringify({ gameId }));
  }
  subscribeGame(gameId: number, handler: (payload: any) => void) {
    return this.ws.subscribe(`/topic/game-progress/${gameId}`, msg => handler(JSON.parse(msg.body)));
  }
  sendGameplay(body: any) {
    this.ws.publish('/app/gameplay', JSON.stringify(body));
  }
  disconnect() { this.ws.disconnect(); }
}


