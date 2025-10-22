// TypeScript types for the Books List application

export interface Author {
  name: string;
  otherBooks: string[];
}

export interface Book {
  title: string;
  pages: number;
  genre: string;
  cover: string;
  synopsis: string;
  year: number;
  ISBN: string;
  author: Author;
}

export interface BookWrapper {
  book: Book;
}

export interface BooksData {
  library: BookWrapper[];
}

export interface FavouriteBook {
  title: string;
  cover: string;
  ISBN: string;
  isFav: boolean;
}

export interface FavouriteBooksMap {
  [isbn: string]: FavouriteBook;
}
