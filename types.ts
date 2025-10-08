
export enum AgeGroup {
  '0-2' = '0-2 Tahun',
  '3-5' = '3-5 Tahun',
  '6-8' = '6-8 Tahun',
  '9-12' = '9-12 Tahun',
}

export enum BookType {
  BoardBook = 'Board Book',
  PictureBook = 'Buku Bergambar',
  ActivityBook = 'Buku Aktivitas',
  ChapterBook = 'Buku Cerita',
}

export enum StoryTheme {
  Animals = 'Hewan',
  Friendship = 'Persahabatan',
  Adventure = 'Petualangan',
  Family = 'Keluarga',
  Fantasy = 'Fantasi',
}

export enum LearningObjective {
  Reading = 'Belajar Membaca',
  Emotions = 'Mengenal Emosi',
  Numbers = 'Belajar Angka',
  Science = 'Sains & Alam',
  Morals = 'Pesan Moral',
}

export interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  coverImage: string;
  description: string;
  ageGroup: AgeGroup;
  bookType: BookType;
  storyTheme: StoryTheme;
  learningObjective: LearningObjective;
}

export interface Filters {
  ageGroup: Set<AgeGroup>;
  bookType: Set<BookType>;
  storyTheme: Set<StoryTheme>;
  learningObjective: Set<LearningObjective>;
}
