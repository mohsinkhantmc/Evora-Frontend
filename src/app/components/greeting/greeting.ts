import { Component, input, model, Signal, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Sign } from 'crypto';

@Component({
  selector: 'app-greeting',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './greeting.html',
  styleUrl: './greeting.scss'
})
export class Greeting {
  message = input<Signal<string>>(signal('hello hello hello'));

}
