import React, { useEffect, useState } from 'react';
import { useTasks } from '../../features/task/hooks/useTasks';
import { apiClient } from '../api/client';
import { HEALTH_ENDPOINT } from '../../utils/constants';
import { 
  CheckCircle, 
  ListTodo, 
  Activity, 
  ArrowRight, 
  Layers,
  Database,
  Server
} from 'lucide-react';

interface HealthResponse {
  status: string;
  services: {
    database: string;
  };
}

export const Home: React.FC<{ onViewTasks: () => void }> = ({ onViewTasks }) => {
  const { tasks, getTasks } = useTasks();
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [healthLoading, setHealthLoading] = useState(true);

  useEffect(() => {
    getTasks('all');
    
    // Check API Health
    apiClient.get<HealthResponse>(HEALTH_ENDPOINT)
      .then(res => {
        setHealth(res);
        setHealthLoading(false);
      })
      .catch(() => {
        setHealth(null);
        setHealthLoading(false);
      });
  }, [getTasks]);

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const active = total - completed;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="home-dashboard animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      
      {/* Hero Welcome banner */}
      <section className="glass-card" style={{ padding: '3rem 2rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '300px', height: '300px', background: 'var(--accent)', opacity: 0.1, borderRadius: '50%', filter: 'blur(50px)' }}></div>
        <div style={{ maxWidth: '700px', position: 'relative', zIndex: 2 }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--accent)', marginBottom: '0.5rem', display: 'block' }}>Task Orchestrator</span>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', lineHeight: 1.1 }}>
            Streamline your goals with <span className="gradient-text">TaskFlow</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            A lightweight, state-of-the-art task orchestrator leveraging a containerized architecture with a fast Python backend and premium glassmorphic interface.
          </p>
          <button className="btn btn-primary" onClick={onViewTasks}>
            Manage Your Tasks <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* Metrics Row */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ background: 'var(--accent-light)', color: 'var(--accent)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
            <ListTodo size={28} />
          </div>
          <div>
            <div style={{ fontSize: '1.75rem', fontWeight: 700 }}>{active}</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Active Tasks</div>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ background: 'var(--success-light)', color: 'var(--success)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
            <CheckCircle size={28} />
          </div>
          <div>
            <div style={{ fontSize: '1.75rem', fontWeight: 700 }}>{completed}</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Completed Tasks</div>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>Completion Rate</span>
            <span style={{ color: 'var(--success)', fontWeight: 700, fontSize: '1.1rem' }}>{percent}%</span>
          </div>
          <div style={{ width: '100%', height: '8px', background: 'var(--bg-primary)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${percent}%`, height: '100%', background: 'var(--success)', borderRadius: '4px', transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)' }}></div>
          </div>
        </div>

      </section>

      {/* Backend Integration & Status Widgets */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
        
        {/* API Health Widget */}
        <div className="glass-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={20} color="var(--accent)" /> System Infrastructure
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Server size={18} style={{ color: 'var(--text-secondary)' }} />
                <span>FastAPI Backend Server</span>
              </div>
              {healthLoading ? (
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Verifying...</span>
              ) : health ? (
                <span style={{ background: 'var(--success-light)', color: 'var(--success)', padding: '0.25rem 0.6rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 }}>ONLINE</span>
              ) : (
                <span style={{ background: 'var(--danger-light)', color: 'var(--danger)', padding: '0.25rem 0.6rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 }}>OFFLINE</span>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Database size={18} style={{ color: 'var(--text-secondary)' }} />
                <span>PostgreSQL DB Connection</span>
              </div>
              {healthLoading ? (
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Verifying...</span>
              ) : health?.services.database === 'healthy' ? (
                <span style={{ background: 'var(--success-light)', color: 'var(--success)', padding: '0.25rem 0.6rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 }}>CONNECTED</span>
              ) : (
                <span style={{ background: 'var(--danger-light)', color: 'var(--danger)', padding: '0.25rem 0.6rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 }}>DISCONNECTED</span>
              )}
            </div>

          </div>
        </div>

        {/* Tech Stack Widget */}
        <div className="glass-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Layers size={20} color="var(--accent)" /> Technical Highlights
          </h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {['FastAPI', 'Uvicorn', 'Pydantic v2', 'SQLAlchemy ORM', 'PostgreSQL', 'React', 'TypeScript', 'Redux Toolkit', 'Docker Compose', 'Vanilla CSS Variables'].map((tech) => (
              <li 
                key={tech} 
                style={{ 
                  background: 'var(--bg-primary)', 
                  border: '1px solid var(--border-color)', 
                  padding: '0.4rem 0.8rem', 
                  borderRadius: '20px', 
                  fontSize: '0.8rem', 
                  fontWeight: 500,
                  color: 'var(--text-secondary)'
                }}
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

      </section>

    </div>
  );
};
