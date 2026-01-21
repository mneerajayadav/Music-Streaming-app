import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MusicService } from '../../services/music'; // Updated to your filename

@Component({
  selector: 'app-song-player',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './song-player.html',
  styleUrl: './song-player.css'
})
export class SongPlayerComponent {
  // Inject the service as public so the HTML can see it
  constructor(public musicService: MusicService) {}
}