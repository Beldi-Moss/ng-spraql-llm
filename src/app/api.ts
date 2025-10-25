import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LLMResponse } from './types';

@Injectable({
  providedIn: 'root'
})
export class Api {
   baseUrl = "https://llm-fed-sparql-9lxwl.ondigitalocean.app";
   constructor(private http: HttpClient) {}

     sendMessage(message: string): Observable<LLMResponse> {
          const url = `${this.baseUrl}/query`;

          const headers = new HttpHeaders({
            'Content-Type': 'application/json',
            // 'Authorization': `Bearer ${token}`
          });

          const body = {
            question: message,
          };

          return this.http.post<LLMResponse>(url, body, { headers });
  }
}
