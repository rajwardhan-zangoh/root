import { Link, Navigate } from 'react-router-dom'
import { useAuthStore } from '../../stores'
import LoginForm from '../../features/auth/components/LoginForm'

const Login = () => {
  const token = useAuthStore((state) => state.token)

  if (token) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-12 text-slate-100">
      <div className="mx-auto flex max-w-4xl items-center gap-12 rounded-[2rem] border border-slate-800 bg-slate-900/90 p-10 shadow-2xl shadow-slate-950/40">
        <div className="flex-1 space-y-6">
          <div className="space-y-1">
            <p className="text-sm uppercase tracking-[0.32em] text-sky-400">Enterprise Hub</p>
            <h1 className="text-4xl font-semibold text-white">Welcome back.</h1>
            <p className="max-w-xl text-sm text-slate-400">Sign in to continue to your dashboard and access items, files, and analytics.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-950 p-8 shadow-xl shadow-slate-950/20">
            <LoginForm />
          </div>
          <p className="text-sm text-slate-400">
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold text-sky-400 hover:text-sky-300">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
