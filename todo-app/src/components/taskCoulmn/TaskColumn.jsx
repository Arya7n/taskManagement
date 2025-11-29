import './TaskColumn.css';
import TaskCard from '../TaskCard';
import { useDroppable } from '@dnd-kit/core';

  const TaskColumn = ({ title, status, tasks, onToggle, onRemove, icon, onStatusChange }) => {
  const { isOver, setNodeRef } = useDroppable({ id: status, data: { status } });
  return (
    <div ref={setNodeRef} className={`task-column ${isOver ? 'droppable-over' : ''}`}>
      <div className="column-header">
        <div className="header-title">
          <span className="column-icon">{icon}</span>
          <h3>{title}</h3>
          <span className="task-count">{tasks.length}</span>
        </div>
      </div>
      <div className="task-cards">
        {tasks.length === 0 ? (
          <div className="empty-column">No tasks in {status.toLowerCase()}</div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={onToggle}
              onRemove={onRemove}
              onStatusChange={onStatusChange}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskColumn;
