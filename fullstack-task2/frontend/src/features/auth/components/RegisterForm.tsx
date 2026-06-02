import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useRegister } from '../hooks/useAuth'
import Button from '../../../components/ui/Button'
import InputField from '../../../components/ui/InputField'

const registerSchema = z.object({
  full_name: z.string().min(2, 'Please enter your full name'),
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirm_password: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirm_password, {
  path: ['confirm_password'],
  message: 'Passwords must match',
})

type RegisterFormData = z.infer<typeof registerSchema>

const RegisterForm = () => {
  const registerMutation = useRegister()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({ resolver: zodResolver(registerSchema) })

  const submitText = useMemo(() => (registerMutation.isPending ? 'Creating account…' : 'Create Account'), [registerMutation.isPending])

  return (
    <form
      onSubmit={handleSubmit((values) => {
        registerMutation.mutate({ full_name: values.full_name, email: values.email, password: values.password })
      })}
      className="space-y-5"
    >
      <InputField label="Full Name" icon="person" type="text" placeholder="Jane Doe" {...register('full_name')} error={errors.full_name?.message} />
      <InputField label="Email Address" icon="email" type="email" placeholder="example@company.com" {...register('email')} error={errors.email?.message} />
      <InputField label="Password" icon="lock" type="password" placeholder="Create a password" {...register('password')} error={errors.password?.message} />
      <InputField label="Confirm Password" icon="lock" type="password" placeholder="Repeat your password" {...register('confirm_password')} error={errors.confirm_password?.message} />
      <Button type="submit" loading={registerMutation.isPending} className="w-full">{submitText}</Button>
      {registerMutation.isError ? (
        <p className="text-sm text-rose-400">Unable to create an account. Please check the form and try again.</p>
      ) : null}
    </form>
  )
}

export default RegisterForm
