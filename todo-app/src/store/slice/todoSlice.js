import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  todos: [
    {
      id: 1,
      text: 'Task 1',
      description: 'This task involves the completion of the first task in our project within a...',
      status: 'Done',
      completed: true,
      methodology: 'Scrum',
      subtasks: { completed: 0, total: 5 },
      dueDate: 'Dec 03, 2025',
      priority: 'Medium',
      tags: ['scrum', 'project management', 'task 1'],
    },
  ],
  filter: {
    status: 'all',
    priority: 'all',
    methodology: 'all',
    search: '',
  },
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const { text, description, methodology } = action.payload;
      state.todos.push({
        id: Date.now(),
        text,
        description: description || 'No description',
        status: 'To Do',
        completed: false,
        methodology,
        subtasks: { completed: 0, total: 0 },
        dueDate: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
        priority: 'Medium',
        tags: [methodology.toLowerCase()],
      });
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
    },
    toggleTodo: (state, action) => {
      const todo = state.todos.find((todo) => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
        todo.status = todo.completed ? 'Done' : 'To Do';
      }
    },
    updateTodoStatus: (state, action) => {
      const { id, status } = action.payload;
      const todo = state.todos.find((todo) => todo.id === id);
      if (todo) {
        todo.status = status;
        if (status === 'Done') {
          todo.completed = true;
        }
      }
    },
    updateTodo: (state, action) => {
      const { id, text, description } = action.payload;
      const todo = state.todos.find((todo) => todo.id === id);
      if (todo) {
        if (text) todo.text = text;
        if (description) todo.description = description;
      }
    },
    setFilter: (state, action) => {
      state.filter = { ...state.filter, ...action.payload };
    },
  },
});

export const { addTodo, removeTodo, toggleTodo, updateTodoStatus, updateTodo, setFilter } = todoSlice.actions;
export default todoSlice.reducer;
