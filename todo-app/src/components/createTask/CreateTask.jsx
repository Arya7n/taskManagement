import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../../store/slice/todoSlice';
import './CreateTask.css';

const CreateTask = () => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [methodology, setMethodology] = useState('Scrum');

  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!title.trim() || loading) return;
    try {
      setLoading(true);
      // dispatch is synchronous here; we simulate a short delay for UX
      dispatch(addTodo({ text: title, description, methodology }));
      setTitle('');
      setDescription('');
      // small UX delay so the user sees the loading state
      await new Promise((res) => setTimeout(res, 450));
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleCreate();
    }
  };

  return (
    <div className="create-task-section">
      <h2>📝 Create AI-Powered Task</h2>
      <p className="section-subtitle">Enter a basic task title and let AI generate detailed specifications</p>

      <div className="form-grid">
        <div className="form-group">
          <label>Task Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="register and login api implementation using jwt token node js"
            className="form-input"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>Methodology</label>
          <select
            value={methodology}
            onChange={(e) => setMethodology(e.target.value)}
            className="form-select"
            disabled={loading}
          >
            <option value="Scrum">Scrum</option>
            <option value="Kanban">Kanban</option>
            <option value="Waterfall">Waterfall</option>
            <option value="Agile">Agile</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add more details about your task..."
          className="form-textarea"
          disabled={loading}
        />
      </div>

      <button onClick={handleCreate} className="generate-btn" disabled={loading || !title.trim()}>
        {loading ? (
          <>
            <span className="btn-spinner" aria-hidden="true"></span>
            Creating...
          </>
        ) : (
          '✨ Generate Task'
        )}
      </button>
    </div>
  );
};

export default CreateTask;
