import { map } from "nanostores";
import type { FavouriteBook } from "../types";

const getInitialFavourites = (): FavouriteBook[] => {
  if (typeof window === "undefined") return [];

  const localStorageData = window.localStorage.getItem("favBooks");
  if (!localStorageData) return [];

  try {
    return JSON.parse(localStorageData);
  } catch {
    return [];
  }
};

export const favouritesBooks = map<FavouriteBook[]>(getInitialFavourites());

export function handlerFavouritesBooks(book: FavouriteBook): void {
  const items = favouritesBooks.get();
  const isAdded = items?.some((favBook) => favBook.ISBN === book.ISBN);

  let newFavBooks: FavouriteBook[];

  if (isAdded) {
    newFavBooks = items.filter((favBook) => favBook.ISBN !== book.ISBN);
  } else {
    newFavBooks = [...items, book];
  }

  favouritesBooks.set(newFavBooks);

  if (typeof window !== "undefined") {
    localStorage.setItem("favBooks", JSON.stringify(newFavBooks));
  }
}

// Listen for storage changes from other tabs
if (typeof window !== "undefined") {
  window.addEventListener("storage", (event: StorageEvent) => {
    if (event.key === "favBooks" && event.newValue) {
      try {
        const parsedData = JSON.parse(event.newValue);
        favouritesBooks.set(parsedData);
      } catch {
        // Invalid JSON, ignore
      }
    }
  });
}
