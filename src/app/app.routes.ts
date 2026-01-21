import { Routes } from '@angular/router';
import { SongListComponent } from './components/song-list/song-list';
import { ArtistDetail } from './components/artist-detail/artist-detail';
import { PlaylistManager } from './components/playlist-manager/playlist-manager';

export const routes: Routes = [
  { path: '', component: SongListComponent }, // Default Home page
  { path: 'artists', component: ArtistDetail },
  { path: 'playlists', component: PlaylistManager },
  { path: '**', redirectTo: '' } // Redirect invalid URLs to Home
];