import { Injectable } from '@angular/core';
import { Message, MessageType } from './message.model';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  private messages: Message[] = [];
  private nextId: number = 1;

  addMessage(text: string, type: MessageType): void {
    const newMessage: Message = {
      id: this.nextId,
      text: text,
      type: type
    };
    this.nextId = this.nextId++;

    this.messages.unshift(newMessage);

    setTimeout(() => {
      this.closeMessage(newMessage.id);
    }, 5000);
  }
  closeMessage(id: number): void {
      this.messages = this.messages.filter(msg => msg.id !== id);
    }
    getMessages(): Message[] {
      return this.messages;
    }
}
