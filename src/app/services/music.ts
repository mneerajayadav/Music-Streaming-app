import { Injectable, signal } from '@angular/core';
import { Song } from '../models/music.model';

@Injectable({
  providedIn: 'root'
})
export class MusicService {
  // Signals track the current track globally
  currentTrack = signal<Song | null>(null);

  play(song: Song) {
    this.currentTrack.set(song);
  }
}