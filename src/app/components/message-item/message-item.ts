import { DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import type { Message } from '../../models/message.model';
import { MarkdownPipe } from '../../pipes/markdown.pipe';

@Component({
  selector: 'app-message-item',
  imports: [DatePipe, MarkdownPipe],
  templateUrl: './message-item.html',
  styleUrl: './message-item.css',
})
export class MessageItem {
  message = input.required<Message>();

  isUser = computed(() => this.message().role === 'user');
}
