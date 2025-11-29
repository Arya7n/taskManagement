import { useDispatch, useSelector } from 'react-redux';
import { removeTodo, toggleTodo, updateTodoStatus } from '../../store/slice/todoSlice';
import CreateTask from '../../components/createTask/CreateTask';
import TaskColumn from '../../components/taskCoulmn/TaskColumn';
import './home.css';
import { DndContext } from '@dnd-kit/core';

const Home = () => {
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos.todos);

  const handleRemove = (id) => {
    dispatch(removeTodo(id));
  };

  const handleToggle = (id) => {
    dispatch(toggleTodo(id));
  };

  const handleStatusChange = (id, newStatus) => {
    dispatch(updateTodoStatus({ id, status: newStatus }));
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;
    const taskId = Number(active.id);
    const destStatus = over.id;
    const task = todos.find((t) => t.id === taskId);
    if (!task) return;
    if (destStatus && destStatus !== task.status) {
      dispatch(updateTodoStatus({ id: taskId, status: destStatus }));
    }
  };

  const getTodosByStatus = (status) => {
    return todos.filter((todo) => todo.status === status);
  };

  const statuses = [
    { name: 'To Do', icon: '⭕', color: '#e5e7eb' },
    { name: 'In Progress', icon: '🔄', color: '#ddd6fe' },
    { name: 'Done', icon: '✅', color: '#dbeafe' },
  ];

  return (
    <div className="home-container">
      <div className="home-content">
        <CreateTask />
        {/* <Filters /> */}

        <DndContext onDragEnd={handleDragEnd}>
          <div className="kanban-board">
            {statuses.map((status) => (
              <TaskColumn
                key={status.name}
                title={status.name}
                status={status.name}
                tasks={getTodosByStatus(status.name)}
                icon={status.icon}
                onToggle={handleToggle}
                onRemove={handleRemove}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        </DndContext>
        {/* <DebugPanel /> */}
      </div>
    </div>
  );
};

export default Home;