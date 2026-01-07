import { DestroyRef, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { ChatHeader } from '../chat-header/chat-header';
import { MessageInput } from '../message-input/message-input';
import { MessageList } from '../message-list/message-list';
import type { Message } from '../../models/message.model';
import { GeminiService } from '../../services/gemini.service';
import { LoadingService } from '../../services/loading.service';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-chat-container',
  imports: [ChatHeader, MessageInput, MessageList],
  templateUrl: './chat-container.html',
  styleUrl: './chat-container.css',
})
export class ChatContainer {
  private gemini = inject(GeminiService);
  private destroyRef = inject(DestroyRef);
  private loading = inject(LoadingService);
  private storage = inject(StorageService);

  messages = signal<Message[]>(this.storage.loadMessages());
  isLoading = this.loading.isLoading;
  error = signal<string | null>(null);

  clearError() {
    this.error.set(null);
  }

  onSendMessage(text: string) {
    const prompt = text.trim();
    if (!prompt) return;
    if (this.isLoading()) return;

    this.error.set(null);

    this.messages.update((ms) => [
      ...ms,
      {
        id: crypto.randomUUID(),
        text: prompt,
        role: 'user',
        timestamp: new Date(),
      },
    ]);
    this.storage.saveMessages(this.messages());

    this.loading.start();

    this.gemini
      .sendMessage(prompt)
      .pipe(
        finalize(() => this.loading.stop()),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (answer) => {
          this.messages.update((ms) => [
            ...ms,
            {
              id: crypto.randomUUID(),
              text: answer || '(Aucune réponse)',
              role: 'assistant',
              timestamp: new Date(),
            },
          ]);
          this.storage.saveMessages(this.messages());
        },
        error: (err) => {
          const msg =
            err instanceof Error
              ? err.message
              : "Une erreur est survenue lors de l'appel à l'API Gemini.";
          this.error.set(msg);
        },
      });
  }
}
