import React, { useEffect, useState } from 'react';
import { useTasks } from '../../features/task/hooks/useTasks';
import { 
  Check, 
  Trash2, 
  Plus, 
  Calendar, 
  Filter, 
  AlertTriangle,
  Loader,
  RefreshCw,
  FolderOpen,
  X
} from 'lucide-react';

export const TaskList: React.FC = () => {
  const { 
    tasks, 
    loading, 
    error, 
    filter, 
    getTasks, 
    addTask, 
    toggleComplete, 
    removeTask, 
    changeFilter,
    clearError 
  } = useTasks();

  // Create form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [formError, setFormError] = useState('');

  // Track deletion loads
  const [actioningId, setActioningId] = useState<number | null>(null);

  useEffect(() => {
    getTasks();
  }, [getTasks]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!title.trim()) {
      setFormError('Please enter a task title');
      return;
    }

    try {
      await addTask(
        title.trim(), 
        description.trim() ? description.trim() : undefined,
        dueDate ? new Date(dueDate).toISOString() : undefined
      );
      setTitle('');
      setDescription('');
      setDueDate('');
    } catch (err: any) {
      setFormError(err.message || 'Failed to create task');
    }
  };

  const handleToggle = async (task: any) => {
    setActioningId(task.id);
    try {
      await toggleComplete(task);
    } catch (err) {
      console.error(err);
    } finally {
      setActioningId(null);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    setActioningId(id);
    try {
      await removeTask(id);
    } catch (err) {
      console.error(err);
    } finally {
      setActioningId(null);
    }
  };

  return (
    <div className="task-list-page animate-fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', alignItems: 'start' }}>
      
      {/* Create Task Form */}
      <section className="glass-card" style={{ padding: '1.75rem', position: 'sticky', top: '20px' }}>
        <h2 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Plus size={20} color="var(--accent)" /> Create New Task
        </h2>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Task Title *</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="e.g. Design app database schema" 
              value={title} 
              onChange={e => setTitle(e.target.value)} 
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Description</label>
            <textarea 
              className="form-textarea" 
              placeholder="Provide a short description..." 
              rows={3} 
              value={description} 
              onChange={e => setDescription(e.target.value)} 
              style={{ resize: 'none' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Due Date</label>
            <div style={{ position: 'relative' }}>
              <input 
                type="date" 
                className="form-input" 
                value={dueDate} 
                onChange={e => setDueDate(e.target.value)} 
              />
            </div>
          </div>

          {formError && (
            <div style={{ color: 'var(--danger)', fontSize: '0.85rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <AlertTriangle size={16} /> {formError}
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
            Add Task
          </button>

        </form>
      </section>

      {/* Task Board Column */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Filters bar */}
        <div className="glass-card" style={{ padding: '0.75rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 600 }}>
            <Filter size={16} /> Filter Tasks
          </div>
          <div style={{ display: 'flex', gap: '0.35rem' }}>
            {(['all', 'active', 'completed'] as const).map(f => (
              <button 
                key={f} 
                onClick={() => changeFilter(f)} 
                className="btn" 
                style={{ 
                  padding: '0.4rem 0.9rem', 
                  fontSize: '0.8rem', 
                  borderRadius: '10px',
                  background: filter === f ? 'var(--accent-light)' : 'transparent',
                  color: filter === f ? 'var(--accent)' : 'var(--text-secondary)',
                  border: filter === f ? '1px solid transparent' : '1px solid var(--border-color)',
                  fontWeight: filter === f ? 700 : 500
                }}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Global Error Banner */}
        {error && (
          <div className="glass-card" style={{ padding: '1rem', background: 'var(--danger-light)', border: '1px solid rgba(239, 68, 68, 0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--danger)', fontSize: '0.9rem', fontWeight: 500 }}>
              <AlertTriangle size={18} /> {error}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button className="btn" onClick={() => getTasks()} style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', background: 'white', color: 'var(--danger)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                <RefreshCw size={12} /> Retry
              </button>
              <button onClick={clearError} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)' }}>
                <X size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Tasks View State */}
        {loading && tasks.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '200px', gap: '1rem' }}>
            <Loader className="animate-spin" size={32} color="var(--accent)" style={{ animation: 'spin 1.5s linear infinite' }} />
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Fetching orchestrations...</span>
          </div>
        ) : tasks.length === 0 ? (
          /* Empty state */
          <div className="glass-card" style={{ padding: '4rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '1rem' }}>
            <div style={{ background: 'var(--bg-primary)', color: 'var(--text-secondary)', padding: '1.25rem', borderRadius: '50%', border: '1px solid var(--border-color)' }}>
              <FolderOpen size={36} />
            </div>
            <h3 style={{ fontSize: '1.25rem' }}>No Tasks Found</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '300px' }}>
              {filter === 'all' 
                ? 'Your board is completely clear. Start by creating a task on the left panel!' 
                : `You do not have any ${filter} tasks right now.`}
            </p>
          </div>
        ) : (
          /* Tasks list container */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {tasks.map(task => {
              const isActioning = actioningId === task.id;
              
              return (
                <div 
                  key={task.id} 
                  className="glass-card" 
                  style={{ 
                    padding: '1.25rem', 
                    display: 'flex', 
                    gap: '1rem', 
                    alignItems: 'flex-start',
                    opacity: isActioning ? 0.6 : 1,
                    transition: 'all 0.3s ease',
                    borderLeft: task.completed ? '4px solid var(--success)' : '4px solid var(--accent)'
                  }}
                >
                  
                  {/* Completion circular button */}
                  <button 
                    onClick={() => handleToggle(task)}
                    disabled={isActioning}
                    style={{ 
                      width: '24px', 
                      height: '24px', 
                      borderRadius: '50%', 
                      border: task.completed ? '1px solid var(--success)' : '1.5px solid var(--text-secondary)',
                      background: task.completed ? 'var(--success)' : 'transparent',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      padding: 0,
                      marginTop: '0.2rem',
                      flexShrink: 0,
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {task.completed && <Check size={14} strokeWidth={3} />}
                  </button>

                  {/* Task details */}
                  <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <h3 
                      style={{ 
                        fontSize: '1.05rem', 
                        fontWeight: 600,
                        textDecoration: task.completed ? 'line-through' : 'none',
                        color: task.completed ? 'var(--text-secondary)' : 'var(--text-primary)',
                        transition: 'color 0.2s ease'
                      }}
                    >
                      {task.title}
                    </h3>
                    
                    {task.description && (
                      <p 
                        style={{ 
                          fontSize: '0.88rem', 
                          color: 'var(--text-secondary)',
                          textDecoration: task.completed ? 'line-through' : 'none',
                          lineHeight: 1.4
                        }}
                      >
                        {task.description}
                      </p>
                    )}

                    {task.due_date && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                        <Calendar size={12} /> 
                        <span>Due: {new Date(task.due_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                    )}
                  </div>

                  {/* Delete button */}
                  <button 
                    onClick={() => handleDelete(task.id)}
                    disabled={isActioning}
                    className="btn btn-danger" 
                    style={{ 
                      padding: '0.45rem', 
                      borderRadius: '8px', 
                      alignSelf: 'center',
                      flexShrink: 0
                    }}
                  >
                    <Trash2 size={16} />
                  </button>

                </div>
              );
            })}
          </div>
        )}

      </section>

    </div>
  );
};
