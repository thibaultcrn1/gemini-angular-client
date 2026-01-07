import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import type { GeminiResponse } from '../models/gemini-response.model';

@Injectable({
  providedIn: 'root',
})
export class GeminiService {
  private http = inject(HttpClient);

  private apiUrl = environment.geminiApiUrl;
  private apiKey = environment.geminiApiKey;

  sendMessage(prompt: string): Observable<string> {
    const url = `${this.apiUrl}?key=${this.apiKey}`;

    const body = {
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    };

    return this.http.post<GeminiResponse>(url, body).pipe(
      map((res) => {
        const parts = res.candidates?.[0]?.content?.parts ?? [];
        const text = parts.map((p) => p.text).filter(Boolean).join('');
        return text || '';
      }),
      catchError((err) => {
        console.error('Gemini API error:', err);
        return throwError(
          () => new Error("Une erreur est survenue lors de l'appel à l'API Gemini."),
        );
      }),
    );
  }
}


