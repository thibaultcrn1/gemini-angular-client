import { FormsModule } from '@angular/forms';
import { Component, output } from '@angular/core';

@Component({
  selector: 'app-message-input',
  imports: [FormsModule],
  templateUrl: './message-input.html',
  styleUrl: './message-input.css',
})
export class MessageInput {
  sendMessage = output<string>();

  text = '';

  onSubmit() {
    const value = this.text.trim();
    if (!value) return;

    this.sendMessage.emit(value);
    this.text = '';
  }

  onEnter(event: Event) {
    const e = event as KeyboardEvent;
    if (e.shiftKey) return;
    e.preventDefault();
    this.onSubmit();
  }
}
