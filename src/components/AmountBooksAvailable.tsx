import books from "../data/books.json";

import { favouritesBooks } from "../context/LocalStorageContext";
import { useStore } from "@nanostores/preact";
const AmountBooksAvailable = () => {
  const $favouritesBooks = useStore(favouritesBooks);

  return (
    <div class="mt-20">
      <span class="text-2xl text-white font-semibold">
        {books.library.length - $favouritesBooks.length} Books available
      </span>
    </div>
  );
};

export default AmountBooksAvailable;
