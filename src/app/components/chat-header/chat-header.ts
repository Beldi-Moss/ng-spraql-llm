import { Component } from '@angular/core';

@Component({
  selector: 'app-chat-header',
  imports: [],
  templateUrl: './chat-header.html',
  styleUrl: './chat-header.scss',
})
export class ChatHeader {

  darkMode(){
     const btn = document.getElementById('themeToggle');
     document.getElementById('body')?.classList.toggle('dark');
     btn!.textContent = document.body.classList.contains('dark') ? '☀️ Light' : '🌙 Dark';
  }
}
