import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SongListComponent } from "./components/song-list/song-list";
import { SongPlayerComponent } from "./components/song-player/song-player"; // Line 4 updated
import { NavbarComponent } from "./components/navbar/navbar";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SongPlayerComponent, NavbarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('music-streaming-app');
}
