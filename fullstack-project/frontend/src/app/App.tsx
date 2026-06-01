import React, { useState, useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import { Home } from './routes/Home';
import { TaskList } from './routes/TaskList';
import { Sun, Moon, CheckSquare, Home as HomeIcon, ListTodo } from 'lucide-react';

export const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<'home' | 'tasks'>('home');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    // Check local storage or system preference
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return systemDark ? 'dark' : 'light';
  });

  useEffect(() => {
    // Set html theme attribute
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="app-container">
      
      {/* Header Panel */}
      <header className="glass-card" style={{ padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', zIndex: 10 }}>
        
        {/* App Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer' }} onClick={() => setCurrentView('home')}>
          <div style={{ background: 'var(--accent-gradient)', color: 'white', padding: '0.45rem', borderRadius: '10px', display: 'flex' }}>
            <CheckSquare size={20} />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.03em' }}>
            TASK<span className="gradient-text">FLOW</span>
          </span>
        </div>

        {/* Navigation Tabs */}
        <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          
          <button 
            onClick={() => setCurrentView('home')}
            className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
            style={{ background: 'none', border: 'none', font: 'inherit', display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}
          >
            <HomeIcon size={16} /> Home
          </button>

          <button 
            onClick={() => setCurrentView('tasks')}
            className={`nav-link ${currentView === 'tasks' ? 'active' : ''}`}
            style={{ background: 'none', border: 'none', font: 'inherit', display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}
          >
            <ListTodo size={16} /> Tasks
          </button>

        </nav>

        {/* Theme and Actions Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button 
            onClick={toggleTheme}
            className="btn btn-secondary" 
            style={{ padding: '0.5rem', borderRadius: '50%', width: '40px', height: '40px' }}
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>

      </header>

      {/* Main Core View Area */}
      <main style={{ flexGrow: 1, marginBottom: '2rem' }}>
        {currentView === 'home' ? (
          <Home onViewTasks={() => setCurrentView('tasks')} />
        ) : (
          <TaskList />
        )}
      </main>

      {/* Footer Branding */}
      <footer className="glass-card" style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: 'auto' }}>
        <p>© 2026 TaskFlow. All operations active. Powered by FastAPI & React TypeScript.</p>
      </footer>

    </div>
  );
};

export const App: React.FC = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};
export default App;
