import apiClient from '../../services/apiClient'
import type { FileRecord, UploadResponse } from '../../types'
import type { AxiosProgressEvent } from 'axios'

export const fetchFiles = async () => {
  const response = await apiClient.get<FileRecord[]>('/files')
  return response.data
}

export const uploadFile = async (formData: FormData, onUploadProgress: (progress: number) => void) => {
  const response = await apiClient.post<UploadResponse>('/files/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (event: AxiosProgressEvent) => {
      if (event.total) {
        onUploadProgress(Math.round((event.loaded * 100) / event.total))
      }
    },
  })
  return response.data
}

export const downloadFile = async (id: string) => {
  const response = await apiClient.get<{ url: string }>(`/files/${id}/download`)
  return response.data
}

export const deleteFile = async (id: string) => {
  const response = await apiClient.delete<{ success: boolean }>(`/files/${id}`)
  return response.data
}
