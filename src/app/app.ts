import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Leela } from './leela/leela';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Leela],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('studentProj');
}
