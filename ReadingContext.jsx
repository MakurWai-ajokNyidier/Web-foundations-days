import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
} from "react";

const ReadingListContext = createContext();

const STORAGE_KEY = "readingList";

// Restore reading list from localStorage
const getInitialState = () => {
  try {
    const savedList = localStorage.getItem(STORAGE_KEY);
    return savedList? JSON.parse(savedList): [];
  } catch (error) {
    console.error("Error loading reading list:", error);
    return [];
  }
};

// Reducer
const readingListReducer = (state, action) => {
  switch (action.type) {
    case "ADD_BOOK": {
      const exists = state.some(
        (book) => book.id === action.payload.id
      );

      if (exists) return state;

      return [...state, action.payload];
    }

    case "REMOVE_BOOK":
      return state.filter(
        (book) => book.id!== action.payload
      );

    case "CLEAR_LIST":
      return [];

    default:
      return state;
  }
};

// Provider
export const ReadingListProvider = ({children}) => {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    [],
    getInitialState
  );

  // Persist reading list
  useEffect (() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(readingList)
    );
  }, [readingList]);

  const addBook = (book) => {
    dispatch ({
      type: "ADD_BOOK",
      payload: book,
    });
  };

  const removeBook = (bookId) => {
    dispatch ({
      type: "REMOVE_BOOK",
      payload: bookId,
    });
  };

  const clearList = () => {
    dispatch ({
      type: "CLEAR_LIST",
    });
  };

  return (
    <ReadingListContext.Provider
      value= {{
        readingList,
        addBook,
        removeBook,
        clearList,
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
};

// Custom hook
export const useReadingList = () => {
  const context = useContext(ReadingListContext);

  if (! context) {
    throw new Error (
      "useReadingList must be used within ReadingListProvider"
    );
  }

  return context;
};
