import { atom } from "nanostores";
import type { BookWrapper } from "../types";
import books from "../data/books.json";

export const booksLibrary = atom<BookWrapper[]>(books.library);

export const filterForGenre = (genre: string): void => {
  booksLibrary.set(books.library);
  const allBooks = booksLibrary.get();
  const booksSelected = allBooks.filter(({ book }) => book.genre === genre);

  booksLibrary.set(booksSelected);
};

export const removeFilters = (): void => booksLibrary.set(books.library);
