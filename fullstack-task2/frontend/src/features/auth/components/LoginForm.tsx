import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useLogin } from '../hooks/useAuth'
import Button from '../../../components/ui/Button'
import InputField from '../../../components/ui/InputField'

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type LoginFormData = z.infer<typeof loginSchema>

interface LoginFormProps {
  initialEmail?: string
}

const LoginForm = ({ initialEmail = '' }: LoginFormProps) => {
  const loginMutation = useLogin()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: initialEmail, password: '' },
  })

  const submitText = useMemo(() => (loginMutation.isPending ? 'Signing in…' : 'Sign In'), [loginMutation.isPending])

  return (
    <form
      onSubmit={handleSubmit((values) => {
        loginMutation.mutate(values)
      })}
      className="space-y-5"
    >
      <InputField label="Email Address" icon="email" type="email" placeholder="example@company.com" {...register('email')} error={errors.email?.message} />
      <InputField label="Password" icon="lock" type="password" placeholder="Enter your password" {...register('password')} error={errors.password?.message} />
      <div className="flex items-center justify-between text-sm text-slate-400">
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-sky-400 focus:ring-sky-400" />
          Remember for 30 days
        </label>
      </div>
      <Button type="submit" loading={loginMutation.isPending} className="w-full">{submitText}</Button>
      {loginMutation.isError ? (
        <p className="text-sm text-rose-400">Unable to sign in. Please check your credentials and try again.</p>
      ) : null}
    </form>
  )
}

export default LoginForm
