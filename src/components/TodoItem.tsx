import { useState } from 'react';
import { Todo } from '../types/todo';
import './TodoItem.css';

interface Props {
    todo: Todo;
    onDelete: (id: number) => void;
    onUpdate: (id: number, newTitle: string) => void;
    onToggle: (id: number) => void;
}

function TodoItem({ todo, onDelete, onUpdate, onToggle }: Props) {
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(todo.title);

    const handleSave = () => {
        if (editValue.trim() === '') {
            handleCancel();
            return;
        };
        onUpdate(todo.id, editValue.trim());
        setIsEditing(false);
    }

    const handleCancel = () => {
        setEditValue(todo.title);
        setIsEditing(false);
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleSave();
        if (e.key === 'Escape') handleCancel();
    }

    return (
        <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} />
            {isEditing ? (
                <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onBlur={handleSave}
                    autoFocus
                />
            ) : (
                <span
                    className='todo-title'
                    onDoubleClick={() => setIsEditing(true)}
                >{todo.title}</span>
            )}
            <button onClick={() => onDelete(todo.id)}>Delete</button>
        </div>
    );
}

export default TodoItem;