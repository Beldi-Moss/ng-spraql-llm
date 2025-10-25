import { Component, output } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-chat-composer',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './chat-composer.html',
  styleUrl: './chat-composer.scss',
})
export class ChatComposer {
  onSend = output<string>()

  form = new FormControl<string>('', [Validators.required]);


  send(){
    this.onSend.emit(this.form.value!);
    this.form.setValue('');
  }
}
