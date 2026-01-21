// 1. Enums: Restricting data to specific categories
export enum Genre {
  Pop = 'Pop',
  Rock = 'Rock',
  Jazz = 'Jazz',
  Classical = 'Classical',
  Romantic = 'Romantic',
  Melody = 'Melody'
}

// 2. Base Class: Using Access Modifiers (public)
// This satisfies the "Access Modifiers" and "Classes" requirement.
export class Media {
  constructor(
    public id: string,      // Shorthand to create and assign property
    public title: string,
    public coverUrl: string
  ) {}
}

// 3. Inheritance: Song "extends" Media
// This satisfies the "Inheritance" and "Interfaces" requirement.
export interface Song extends Media {
  artist: string;
  duration: string;
  genre: Genre; // Using the Enum defined above
  audioUrl: string;
}

// 4. Additional Interfaces for clean data structure
export interface Artist {
  id: string;
  name: string;
  bio: string;
  topTracks: Song[];
}