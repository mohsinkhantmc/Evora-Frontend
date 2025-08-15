import { Component, signal } from '@angular/core';
import { Greeting } from '../components/greeting/greeting';
import { FormsModule } from '@angular/forms';
import { Counter } from '../components/counter/counter';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Greeting, FormsModule, Counter],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  homeMessage = signal<string>('Hello World!');
  name = 'mohsin';
  bgColor = 'red';

  keyHandler(event: KeyboardEvent) {
    console.log(event.key);
    if (event.key === 'Enter') {
      this.bgColor = this.getRandomColor();
    }
  }

  private getRandomColor(): string {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }
}
