import { useSelector, useDispatch } from 'react-redux';
import { addTodo, toggleTodo, deleteTodo, editTodo, setFilter, clearCompleted, toggleAll } from './todoslice';
import { useState } from 'react';

export default function App() {
const [text, setText] = useState('');
const [editingId, setEditingId] = useState(null);
const [editingText, setEditingText] = useState('');
const dispatch = useDispatch();
const { items, filter } = useSelector(state => state.todoslice);


const handleAdd = (e) => {
e.preventDefault();
const trimmed = text.trim();
if (!trimmed) return;
dispatch(addTodo(trimmed));
setText('');
};

const handleEdit = (id, currentText) => {
setEditingId(id);
setEditingText(currentText);
};

const handleSaveEdit = (id) => {
if (editingText.trim()) {
dispatch(editTodo({ id, text: editingText.trim() }));
}
setEditingId(null);
setEditingText('');
};

const handleCancelEdit = () => {
setEditingId(null);
setEditingText('');
};


const filtered = items.filter(t => {
if (filter === 'active') return !t.completed;
if (filter === 'completed') return t.completed;
return true;
});

const activeCount = items.filter(i => !i.completed).length;
const completedCount = items.filter(i => i.completed).length;


return (
<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
<div className="max-w-2xl mx-auto px-4">
<div className="bg-white rounded-lg shadow-xl p-6">
<h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
✨ Todo App
</h1>

{/* Add Todo Form */}
<form onSubmit={handleAdd} className="mb-6">
<div className="flex gap-2">
<input
value={text}
onChange={e => setText(e.target.value)}
placeholder="What needs to be done?"
className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
aria-label="New todo"
/>
<button 
type="submit"
className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
>
Add
</button>
</div>
</form>

{/* Controls */}
{items.length > 0 && (
<div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
<div className="flex gap-2">
<button 
onClick={() => dispatch(setFilter('all'))} 
className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
filter === 'all' 
? 'bg-blue-500 text-white' 
: 'bg-gray-200 text-gray-700 hover:bg-gray-300'
}`}
>
All ({items.length})
</button>
<button 
onClick={() => dispatch(setFilter('active'))} 
className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
filter === 'active' 
? 'bg-blue-500 text-white' 
: 'bg-gray-200 text-gray-700 hover:bg-gray-300'
}`}
>
Active ({activeCount})
</button>
<button 
onClick={() => dispatch(setFilter('completed'))} 
className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
filter === 'completed' 
? 'bg-blue-500 text-white' 
: 'bg-gray-200 text-gray-700 hover:bg-gray-300'
}`}
>
Completed ({completedCount})
</button>
</div>

<div className="flex gap-2">
{items.length > 0 && (
<button 
onClick={() => dispatch(toggleAll())}
className="px-3 py-1 bg-green-500 text-white rounded-full text-sm font-medium hover:bg-green-600 transition-colors"
>
Toggle All
</button>
)}
{completedCount > 0 && (
<button 
onClick={() => dispatch(clearCompleted())}
className="px-3 py-1 bg-red-500 text-white rounded-full text-sm font-medium hover:bg-red-600 transition-colors"
>
Clear Completed
</button>
)}
</div>
</div>
)}

{/* Todo List */}
<ul className="space-y-2">
{filtered.length === 0 && (
<li className="text-center text-gray-500 py-8">
{items.length === 0 ? 'No todos yet. Add one above!' : 'No todos match the current filter.'}
</li>
)}
{filtered.map(todo => (
<li 
key={todo.id} 
className={`flex items-center gap-3 p-4 rounded-lg border transition-all ${
todo.completed 
? 'bg-gray-50 border-gray-200' 
: 'bg-white border-gray-300 hover:border-blue-300'
}`}
>
<input 
type="checkbox" 
checked={todo.completed} 
onChange={() => dispatch(toggleTodo(todo.id))}
className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
/>

{editingId === todo.id ? (
<div className="flex-1 flex gap-2">
<input
value={editingText}
onChange={e => setEditingText(e.target.value)}
className="flex-1 px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
onKeyDown={e => {
if (e.key === 'Enter') handleSaveEdit(todo.id);
if (e.key === 'Escape') handleCancelEdit();
}}
autoFocus
/>
<button 
onClick={() => handleSaveEdit(todo.id)}
className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600 transition-colors"
>
Save
</button>
<button 
onClick={handleCancelEdit}
className="px-3 py-1 bg-gray-500 text-white rounded text-sm hover:bg-gray-600 transition-colors"
>
Cancel
</button>
</div>
) : (
<>
<span 
className={`flex-1 ${
todo.completed 
? 'line-through text-gray-500' 
: 'text-gray-800'
}`}
>
{todo.text}
</span>
<div className="flex gap-2">
<button 
onClick={() => handleEdit(todo.id, todo.text)}
className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 transition-colors"
>
Edit
</button>
<button 
onClick={() => dispatch(deleteTodo(todo.id))}
className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600 transition-colors"
>
Delete
</button>
</div>
</>
)}
</li>
))}
</ul>

{/* Footer */}
{items.length > 0 && (
<footer className="mt-6 text-center text-gray-500 text-sm">
{activeCount} item{activeCount !== 1 ? 's' : ''} left
</footer>
)}
</div>
</div>
</div>
);
}