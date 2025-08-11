import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navb } from './common/navb/navb';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navb],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular2');
}
