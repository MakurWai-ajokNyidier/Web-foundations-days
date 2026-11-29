import { useReadingList } from "../context/ReadingListContext";
Inside your component, add:
const { readingList, addBook, removeBook } =
  useReadingList();

const isInReadingList = readingList.some(
  (book) => book.id === bookData.id
);
{isInReadingList ? (
  <button
    onClick={() => removeBook(bookData.id)}
  >
    Remove from Reading List
  </button>
) : (
  <button
    onClick={() => addBook(bookData)}
  >
    Add to Reading List
  </button>
)}