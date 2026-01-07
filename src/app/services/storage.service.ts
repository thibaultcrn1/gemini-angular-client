import { Injectable } from '@angular/core';
import type { Message } from '../models/message.model';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  private readonly storageKey = 'gemini-chat:history:v1';

  loadMessages(): Message[] {
    if (typeof localStorage === 'undefined') return [];

    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return [];

      const parsed = JSON.parse(raw) as Array<{
        id: string;
        text: string;
        role: 'user' | 'assistant';
        timestamp: string;
      }>;

      return (parsed ?? []).map((m) => ({
        id: m.id,
        text: m.text,
        role: m.role,
        timestamp: new Date(m.timestamp),
      }));
    } catch {
      return [];
    }
  }

  saveMessages(messages: Message[]): void {
    if (typeof localStorage === 'undefined') return;

    try {
      const serializable = messages.map((m) => ({
        ...m,
        timestamp: m.timestamp.toISOString(),
      }));
      localStorage.setItem(this.storageKey, JSON.stringify(serializable));
    } catch {
    }
  }

  clearMessages(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.removeItem(this.storageKey);
    } catch {
    }
  }
}


