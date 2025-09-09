import { createSlice, nanoid } from "@reduxjs/toolkit";

const todoslice = createSlice({
    name: "todoslice",
    initialState: {
        items: [],
        filter: 'all'
    },
    reducers: {
        addTodo: {
            reducer: (state, action) => {
                state.items.unshift(action.payload);
            },
            prepare: (text) => {
                return { 
                    payload: { 
                        id: nanoid(), 
                        text, 
                        completed: false,
                        createdAt: new Date().toISOString()
                    } 
                };
            }
        },
        toggleTodo: (state, action) => {
            const todo = state.items.find(t => t.id === action.payload);
            if (todo) todo.completed = !todo.completed;
        },
        deleteTodo: (state, action) => {
            state.items = state.items.filter(t => t.id !== action.payload);
        },
        setFilter: (state, action) => {
            state.filter = action.payload;
        },
        clearCompleted: (state) => {
            state.items = state.items.filter(t => !t.completed);
        },
        editTodo: (state, action) => {
            const { id, text } = action.payload;
            const todo = state.items.find(t => t.id === id);
            if (todo) todo.text = text;
        },
        toggleAll: (state) => {
            const allCompleted = state.items.every(t => t.completed);
            state.items.forEach(t => t.completed = !allCompleted);
        }
    }
});

export const { 
    addTodo, 
    toggleTodo, 
    deleteTodo, 
    editTodo,
    setFilter, 
    clearCompleted,
    toggleAll 
} = todoslice.actions;

export default todoslice.reducer;