import './taskCoulmn/TaskColumn.css';
import { useState, useRef, useEffect } from 'react';
import { useDraggable } from '@dnd-kit/core';

const TaskCard = ({ task, onToggle, onRemove, onStatusChange }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: String(task.id),
    data: { type: 'task', taskId: task.id },
  });
  const cardRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (isDropdownOpen && cardRef.current && !cardRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [isDropdownOpen]);

  const statuses = ['To Do', 'In Progress', 'Done'];

  const handleStatusChange = (newStatus) => {
    onStatusChange(task.id, newStatus);
    setIsDropdownOpen(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'To Do':
        return '#e5e7eb';
      case 'In Progress':
        return '#ddd6fe';
      case 'Done':
        return '#d1fae5';
      default:
        return '#e5e7eb';
    }
  };

  const dragStyle = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        zIndex: 9999,
      }
    : undefined;

  return (
    <div
      ref={(el) => {
        setNodeRef(el);
        cardRef.current = el;
      }}
      style={dragStyle}
      className={`task-card ${task.completed ? 'completed' : ''} ${isDragging ? 'dragging' : ''}`}
    >
      <div className="card-header">
        <button
          className="drag-handle"
          title="Drag"
          {...attributes}
          {...listeners}
        >
          ☰
        </button>
        <h4>{task.text}</h4>
        <button className="menu-btn">⋮</button>
      </div>
      <p className="card-description">{task.description || 'No description'}</p>
      <div className="card-footer">
        <div className="card-meta">
          {/* <span className="checkbox-container">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task.id)}
              className="card-checkbox"
            />
          </span> */}
          <div className="status-dropdown-container">
            <button
              className="task-status"
              onClick={(e) => {
                e.stopPropagation();
                setIsDropdownOpen((v) => !v);
              }}
              style={{ backgroundColor: getStatusColor(task.status) }}
            >
              {task.status || 'To Do'}
              <span className="dropdown-arrow">▼</span>
            </button>
            {isDropdownOpen && (
              <div className="status-dropdown-menu">
                {statuses.map((status) => (
                  <button
                    key={status}
                    className={`dropdown-item ${status === task.status ? 'active' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleStatusChange(status);
                        }}
                    style={{
                      backgroundColor: status === task.status ? getStatusColor(status) : 'white',
                    }}
                  >
                    {status}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <button onClick={() => onRemove(task.id)} className="delete-icon">
          ✕
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
