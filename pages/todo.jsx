import React, { useState, useEffect } from 'react';
import TodoItem from '../components/TodoItem';
import './styles/todo.css';

const TodoApp = () => {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState('');

    useEffect(() => {
        const storedTodos = JSON.parse(localStorage.getItem('todos')) || [];
        setTodos(storedTodos);
    }, []);

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    const addTodo = () => {
        if (input) {
            setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
            setInput('');
        }
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const toggleComplete = (id) => {
        setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
    };

    const editTodo = (id, newText) => {
        setTodos(todos.map(todo => todo.id === id ? { ...todo, text: newText } : todo));
    };

    return (
        <div className="todo-app">
            <input 
                value={input} 
                onChange={(e) => setInput(e.target.value)} 
                placeholder="Add a new task..." 
            />
            <button onClick={addTodo}>Add</button>
            <ul>
                {todos.map(todo => (
                    <TodoItem 
                        key={todo.id} 
                        todo={todo} 
                        deleteTodo={deleteTodo} 
                        toggleComplete={toggleComplete} 
                        editTodo={editTodo} 
                    />
                ))}
            </ul>
        </div>
    );
};

export default TodoApp;
