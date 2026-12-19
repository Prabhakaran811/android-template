import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly platform = Capacitor.getPlatform();
  readonly count = signal(0);
  increment() { this.count.update(value => value + 1); }
}
