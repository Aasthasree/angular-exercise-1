import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// components
import { InlineComponent } from './components/inline-component/inline-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, InlineComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('angular-exercise');
}
