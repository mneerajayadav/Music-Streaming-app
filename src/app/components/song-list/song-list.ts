import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Song, Genre } from '../../models/music.model';
import { MusicService } from '../../services/music';

@Component({
  selector: 'app-song-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './song-list.html',
  styleUrl: './song-list.css'
})
export class SongListComponent {
  songs: Song[] = [
  { 
    id: '1', title: 'Tum hi ho', artist: 'Arijit Singh', 
    coverUrl: 'https://i.pinimg.com/1200x/e0/e6/40/e0e6403095a8956225e217c52363a17c.jpg', 
    duration: '4:22', genre: Genre.Romantic, audioUrl: '' 
  },
  { 
    id: '2', title: 'Hukum', artist: 'Anirudh Ravichander', 
    coverUrl: 'https://i.pinimg.com/736x/4d/5a/73/4d5a7378b16e9da078963be5a30dc8cc.jpg', 
    duration: '3:27', genre: Genre.Rock, audioUrl: '' 
  },
  { 
    id: '3', title: 'Marali Manasaagide', artist: 'Sanjith Hegde', 
    coverUrl: 'https://i.pinimg.com/736x/5b/cd/0d/5bcd0d42c7e7d4868dc3e8a3d403b68f.jpg', 
    duration: '4:11', genre: Genre.Romantic, audioUrl: '' 
  },
  { 
    id: '4', title: 'Arabic Kuthu', artist: 'Anirudh Ravichander', 
    coverUrl: 'https://i.pinimg.com/736x/7a/85/b9/7a85b9e1a80d62c0e96f811577f01c0b.jpg', 
    duration: '4:40', genre: Genre.Pop, audioUrl: '' 
  },
  { 
    id: '5', title: 'Rowdy Baby', artist: 'Dhanush & Dhee', 
    coverUrl: 'https://i.pinimg.com/1200x/4f/a5/c2/4fa5c283694296faf9447159cccd7843.jpg', 
    duration: '4:44', genre: Genre.Pop, audioUrl: '' 
  },
  { 
    id: '6', title: 'Fear Song', artist: 'Anirudh Ravichander', 
    coverUrl: 'https://i.pinimg.com/1200x/68/4e/64/684e64769d3a4f502bbb49458be6c137.jpg', 
    duration: '3:15', genre: Genre.Rock, audioUrl: '' 
  },
  { 
    id: '7', title: 'Butta Bomma', artist: 'Armaan Malik', 
    coverUrl: 'https://i.pinimg.com/1200x/44/48/84/444884d4175aa5d0646f181aa8d88733.jpg', 
    duration: '3:17', genre: Genre.Pop, audioUrl: '' 
  },
  { id: '8', title: 'Kurchi Madathapetti', artist: 'Thaman S',
   coverUrl: 'https://i.pinimg.com/736x/de/c7/b5/dec7b51006ba02563a14569ea02efc2f.jpg', 
   duration: '3:35', genre: Genre.Pop, audioUrl: '' 
  },
  { id: '9', title: 'Manasilaayo', artist: 'Anirudh Ravichander', 
    coverUrl: 'https://i.pinimg.com/736x/0f/9e/55/0f9e55055d6917497eac74614c184b7e.jpg', 
    duration: '4:10', genre: Genre.Rock, audioUrl: '' 
  },
  { id: '10', title: 'Katchi Sera', artist: 'Sai Abhyankkar', 
    coverUrl: 'https://i.pinimg.com/736x/c5/cb/b8/c5cbb8f53ed493aae4a1aa4a23fa3f1d.jpg', 
    duration: '3:05', genre: Genre.Pop, audioUrl: '' 
  },
  { 
    id: '11', title: 'Beevi', artist: 'Sushin Shyam', 
    coverUrl: 'https://s.mxmcdn.net/images-storage/albums2/0/5/4/6/3/3/78336450_350_350.jpg', 
    duration: '3:52', genre: Genre.Pop, audioUrl: '' 
  },
  { 
    id: '12', title: 'Illuminati', artist: 'Sushin Shyam', 
    coverUrl: 'https://i.pinimg.com/1200x/03/c6/84/03c684a36cb174b3adf2c0230afdc901.jpg', 
    duration: '3:45', genre: Genre.Rock, audioUrl: '' 
  }
];

  constructor(private musicService: MusicService) {}

  playSong(song: Song) {
    this.musicService.play(song);
  }
}