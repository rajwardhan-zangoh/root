import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Modal from '../../../components/ui/Modal'
import InputField from '../../../components/ui/InputField'
import Button from '../../../components/ui/Button'
import type { Item } from '../../../types'

const itemSchema = z.object({
  name: z.string().min(2, 'Name must be between 2 and 100 characters').max(100, 'Name must be between 2 and 100 characters'),
  description: z.string().max(500, 'Description cannot exceed 500 characters').optional(),
  category: z.string().min(1, 'Please select a category'),
})

type ItemFormData = z.infer<typeof itemSchema>

interface ItemModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (payload: ItemFormData) => void
  loading?: boolean
  itemToEdit?: Item | null
}

const categories = ['Tech', 'Office', 'Design', 'Other']

const ItemModal = ({ isOpen, onClose, onSave, loading, itemToEdit }: ItemModalProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ItemFormData>({
    resolver: zodResolver(itemSchema),
    defaultValues: { name: '', description: '', category: '' },
  })

  useEffect(() => {
    reset({
      name: itemToEdit?.name ?? '',
      description: itemToEdit?.description ?? '',
      category: itemToEdit?.category ?? '',
    })
  }, [itemToEdit, reset])

  return (
    <Modal
      title={itemToEdit ? 'Edit Item' : 'Create New Item'}
      isOpen={isOpen}
      onClose={onClose}
      footer={
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="button" loading={loading} onClick={handleSubmit(onSave)}>{itemToEdit ? 'Save Changes' : 'Create Item'}</Button>
        </div>
      }
    >
      <form className="space-y-5">
        <InputField label="Name" icon="label" type="text" {...register('name')} error={errors.name?.message} />
        <InputField label="Description" icon="description" type="text" {...register('description')} error={errors.description?.message} />
        <label className="block text-sm text-slate-200">
          <span className="mb-2 block font-medium text-slate-300">Category</span>
          <select
            className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
            {...register('category')}
          >
            <option value="">Select category</option>
            {categories.map((category) => (
              <option key={category} value={category} className="bg-slate-950 text-slate-100">
                {category}
              </option>
            ))}
          </select>
          {errors.category ? <p className="mt-2 text-xs text-rose-400">{errors.category.message}</p> : null}
        </label>
      </form>
    </Modal>
  )
}

export default ItemModal
