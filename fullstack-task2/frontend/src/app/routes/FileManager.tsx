import { useState } from 'react'
import { useFiles } from '../../features/file/hooks/useFiles'
import { useUploadFile } from '../../features/file/hooks/useUploadFile'
import { useDownloadFile } from '../../features/file/hooks/useDownloadFile'
import { useDeleteFile } from '../../features/file/hooks/useDeleteFile'
import FileDropzone from '../../features/file/components/FileDropzone'
import UploadProgress from '../../features/file/components/UploadProgress'
import FileList from '../../features/file/components/FileList'
import DeleteConfirmDialog from '../../components/ui/DeleteConfirmDialog'
import type { FileRecord } from '../../types'

const FileManager = () => {
  const [uploadProgress, setUploadProgress] = useState<number>(0)
  const [uploadingFile, setUploadingFile] = useState<string>('')
  const [deleteTarget, setDeleteTarget] = useState<FileRecord | null>(null)

  const filesQuery = useFiles()
  const downloadMutation = useDownloadFile()
  const deleteMutation = useDeleteFile()
  const uploadMutation = useUploadFile(setUploadProgress)

  const handleFileSelect = (files: File[]) => {
    if (files.length === 0) return
    const file = files[0]
    const formData = new FormData()
    formData.append('file', file)
    setUploadingFile(file.name)
    uploadMutation.mutate(formData, {
      onSuccess: () => {
        setUploadingFile('')
        setUploadProgress(0)
      },
      onError: () => {
        setUploadingFile('')
        setUploadProgress(0)
      },
    })
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500">File storage</p>
            <h3 className="text-2xl font-semibold text-white">File manager</h3>
          </div>
          <p className="text-sm text-slate-400">Upload and manage documents, images, and assets from one secure place.</p>
        </div>
        <FileDropzone onFilesSelected={handleFileSelect} />
      </section>

      {uploadingFile ? <UploadProgress filename={uploadingFile} progress={uploadProgress} /> : null}

      <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Uploaded files</p>
            <h3 className="text-xl font-semibold text-white">Your files</h3>
          </div>
          <span className="rounded-2xl bg-slate-800 px-4 py-2 text-sm text-slate-400">{filesQuery.data?.length ?? 0} files</span>
        </div>
        {filesQuery.isPending ? (
          <p className="text-sm text-slate-400">Loading files…</p>
        ) : (
          <FileList
            files={filesQuery.data ?? []}
            onDownload={(id) => downloadMutation.mutate(id)}
            onDelete={(id) => {
              const file = filesQuery.data?.find((item) => item.id === id)
              if (file) setDeleteTarget(file)
            }}
          />
        )}
      </section>

      <DeleteConfirmDialog
        isOpen={Boolean(deleteTarget)}
        itemName={deleteTarget?.filename ?? ''}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteMutation.mutate(deleteTarget.id, {
              onSuccess: () => setDeleteTarget(null),
            })
          }
        }}
        loading={deleteMutation.isPending}
      />
    </div>
  )
}

export default FileManager
