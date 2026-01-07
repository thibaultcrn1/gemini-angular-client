import { Component, ElementRef, effect, inject, input } from '@angular/core';
import type { Message } from '../../models/message.model';
import { MessageItem } from '../message-item/message-item';

@Component({
  selector: 'app-message-list',
  imports: [MessageItem],
  templateUrl: './message-list.html',
  styleUrl: './message-list.css',
})
export class MessageList {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  messages = input<Message[]>([]);

  constructor() {
    effect(() => {
      this.messages();
      this.scheduleScrollToBottom();
    });
  }

  private scheduleScrollToBottom() {
    queueMicrotask(() => {
      requestAnimationFrame(() => this.scrollToBottom());
    });
  }

  private scrollToBottom() {
    const el = this.host.nativeElement;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }
}
