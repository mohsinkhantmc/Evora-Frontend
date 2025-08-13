import { Component, input, Signal, signal } from '@angular/core';
import { Sign } from 'crypto';

@Component({
  selector: 'app-greeting',
  standalone: true,
  imports: [],
  templateUrl: './greeting.html',
  styleUrl: './greeting.scss'
})
export class Greeting {
  message = input<Signal<string>>(signal('hello hello hello'));

}
