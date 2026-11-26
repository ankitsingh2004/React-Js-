import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../Features/todo/todoSlice'; // Ensure this path is correct

export const store = configureStore({
  reducer: {
    todos: todoReducer,
  },
});
